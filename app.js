/* Masar — the walk. Geolocation, proximity, a simulated live layer, self-rebuilding route,
   and an anonymous local record of which monuments get reached. No backend, no keys. */
(function () {
  "use strict";
  var M = window.MASAR, PL = M.places, U = M.ui;
  var lang = "en";
  try { lang = localStorage.getItem(M.langKey) || "en"; } catch (e) {}

  var S = {
    lang: lang,
    pos: null,            // [lat, lng] the walk is working from
    posReal: false,       // true when that position came from the device
    acc: null,
    mode: "idle",         // idle | locating | real | demo | denied | far
    demo: false,          // stand-in visitor walking the route
    auto: false,
    route: [],
    banner: null,
    heat: M.sim.baseTemp,
    live: {},             // id -> {crowd, closed, surge}
    tick: 0,
    visited: {},          // id -> true, this session
    demoMoved: false,     // the stand-in visitor has actually walked
    stats: null,
    timers: [],
    built: false
  };

  /* ---------- text ---------- */
  function t(k) { var d = U[S.lang] || U.en; return d[k] != null ? d[k] : (U.en[k] != null ? U.en[k] : k); }
  function L(o) { return o ? (o[S.lang] || o.en) : ""; }
  function fmt(s, o) {
    return String(s).replace(/\{(\w+)\}/g, function (m, k) { return o[k] != null ? o[k] : m; });
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function el(id) { return document.getElementById(id); }
  function num(n) { return S.lang === "ar" ? String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }) : String(n); }
  function distTxt(m) {
    if (m < 1000) return num(Math.round(m)) + " " + t("m");
    return num((m / 1000).toFixed(1)) + " " + t("km");
  }

  /* ---------- geometry ---------- */
  var R = 6371000, RAD = Math.PI / 180;
  function haversine(a, b) {
    var dLat = (b[0] - a[0]) * RAD, dLon = (b[1] - a[1]) * RAD;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
  }
  function bearing(a, b) {
    var y = Math.sin((b[1] - a[1]) * RAD) * Math.cos(b[0] * RAD);
    var x = Math.cos(a[0] * RAD) * Math.sin(b[0] * RAD) -
      Math.sin(a[0] * RAD) * Math.cos(b[0] * RAD) * Math.cos((b[1] - a[1]) * RAD);
    return (Math.atan2(y, x) / RAD + 360) % 360;
  }
  function moveToward(from, to, metres) {
    var d = haversine(from, to);
    if (d <= metres || d < 1) return [to[0], to[1]];
    var f = metres / d, br = bearing(from, to) * RAD, lat1 = from[0] * RAD, lon1 = from[1] * RAD;
    var lat2 = Math.asin(Math.sin(lat1) * Math.cos(f) + Math.cos(lat1) * Math.sin(f) * Math.cos(br));
    var lon2 = lon1 + Math.atan2(Math.sin(br) * Math.sin(f) * Math.cos(lat1), Math.cos(f) - Math.sin(lat1) * Math.sin(lat2));
    return [lat2 / RAD, lon2 / RAD];
  }
  function byId(id) { for (var i = 0; i < PL.length; i++) if (PL[i].id === id) return PL[i]; return null; }
  function nearestPlace(pos) {
    var best = null, bd = Infinity;
    PL.forEach(function (p) { var d = haversine(pos, p.ll); if (d < bd) { bd = d; best = p; } });
    return { place: best, m: bd };
  }
  function placesWithin(pos, r) {
    return PL.map(function (p) { return { p: p, m: haversine(pos, p.ll) }; })
      .filter(function (x) { return x.m <= r; })
      .sort(function (a, b) { return a.m - b.m; });
  }

  /* ---------- simulated live layer (honest: generated here, never real) ---------- */
  function liveOf(p) {
    if (!S.live[p.id]) S.live[p.id] = { crowd: 20 + Math.round(Math.random() * 45), closed: false };
    return S.live[p.id];
  }
  function statusOf(p) {
    var l = liveOf(p);
    if (l.closed) return "closed";
    if (l.crowd >= 82) return "packed";
    if (l.crowd >= 55) return "busy";
    return "quiet";
  }
  function blocked(p) { var s = statusOf(p); return s === "closed" || s === "packed"; }
  function simTick() {
    S.tick++;
    PL.forEach(function (p) {
      var l = liveOf(p);
      l.crowd = Math.max(4, Math.min(99, l.crowd + Math.round((Math.random() - 0.42) * 26)));
      l.closed = Math.random() < 0.05;
    });
    S.heat = Math.max(29, Math.min(41, S.heat + (Math.random() - 0.45) * 1.4));
    // one guaranteed surge so the reroute is visible in a short demo
    if (S.route.length > 1 && S.tick % M.sim.surgeEvery === 2) {
      var nxt = surgeTarget();
      liveOf(nxt).crowd = 96;
      liveOf(nxt).closed = false;
    }
    if (S.route.length) rebuild("live");
    updateStatus(); updateRadar(); updateList(); updateRoute(); updateDock();
  }

  /* ---------- the route builds itself ---------- */
  function acceptable(p) { return !blocked(p); }
  function hopLimit() { return S.heat >= M.sim.heatLimit ? 200 : 420; }
  function buildRoute(from) {
    var stops = [], used = {}, cur = from;
    for (var i = 0; i < 4; i++) {
      var best = null, bd = Infinity;
      PL.forEach(function (p) {
        if (used[p.id] || !acceptable(p)) return;
        var d = haversine(cur, p.ll);
        if (d > hopLimit()) return;
        var score = d + (S.visited[p.id] ? 240 : 0);
        if (score < bd) { bd = score; best = p; }
      });
      if (!best) break;
      used[best.id] = 1;
      stops.push({ p: best, from: cur, m: haversine(cur, best.ll) });
      cur = best.ll;
    }
    return stops;
  }
  function rebuild(cause) {
    if (!S.pos) return;
    var prev = S.route.map(function (s) { return s.p.id; });
    var next = buildRoute(S.pos);
    S.route = next;
    var ids = next.map(function (s) { return s.p.id; });
    if (cause === "live" || cause === "surge") {
      var dropped = prev.length ? prev[0] : null;
      if (dropped && ids.indexOf(dropped) === -1) {
        var dp = byId(dropped);
        if (dp && statusOf(dp) === "closed") S.banner = fmt(t("rerouteClosed"), { name: esc(L(dp.n)) });
        else if (dp && statusOf(dp) === "packed") S.banner = fmt(t("rerouteCrowd"), { name: esc(L(dp.n)) });
        else if (S.heat >= M.sim.heatLimit) S.banner = fmt(t("rerouteHeat"), { t: num(Math.round(S.heat)), m: num(Math.round(hopLimit())) });
        else S.banner = t("rerouteGone");
      } else if (S.heat >= M.sim.heatLimit && cause === "live") {
        S.banner = fmt(t("rerouteHeat"), { t: num(Math.round(S.heat)), m: num(Math.round(hopLimit())) });
      }
      if (!next.length) S.banner = t("rerouteNothing");
    }
  }

  /* ---------- anonymous local record ---------- */
  function loadStats() {
    try { S.stats = JSON.parse(localStorage.getItem(M.statsKey) || "null"); } catch (e) { S.stats = null; }
    if (!S.stats || !S.stats.v) S.stats = { v: {}, day: new Date().toISOString().slice(0, 10) };
    return S.stats;
  }
  function saveStats() { try { localStorage.setItem(M.statsKey, JSON.stringify(S.stats)); } catch (e) {} }
  function recordVisit(p) {
    if (S.visited[p.id]) return;
    S.visited[p.id] = true;
    S.stats.v[p.id] = (S.stats.v[p.id] || 0) + 1;
    saveStats();
  }
  function checkReached() {
    if (!S.pos) return;
    if (!S.posReal && !S.demoMoved) return;   // a stand-in position has not "reached" anything yet
    PL.forEach(function (p) {
      if (!S.visited[p.id] && haversine(S.pos, p.ll) <= M.visitRadius) recordVisit(p);
    });
  }

  /* ---------- render: shell ---------- */
  function build() {
    var app = el("app");
    app.innerHTML =
      '<section class="sec" style="padding-block-start:22px">' +
        '<span class="kick">' + esc(t("heroKick")) + '</span>' +
        '<h1 class="t">' + esc(t("heroTitle")) + '</h1>' +
        '<p class="lede">' + esc(t("heroLede")) + '</p>' +
      '</section>' +
      '<section class="sec"><div class="card card--night status" id="st"></div></section>' +
      '<section class="sec"><div class="card card--night" id="radarCard"></div></section>' +
      '<section class="sec"><span class="kick">' + esc(t("nearbyKick")) + '</span>' +
        '<h2 class="t" style="font-size:clamp(24px,6vw,32px)">' + esc(t("nearbyTitle")) + '</h2>' +
        '<div class="list" id="list"></div></section>' +
      '<section class="sec"><div class="card card--night route" id="route"></div></section>' +
      '<section class="sec"><div class="card" id="dash"></div></section>' +
      '<section class="sec"><div class="card card--night" id="liveCard"></div></section>';
    S.built = true;
    updateStatus(); updateRadar(); updateList(); updateRoute(); updateDash(); updateLive(); updateDock();
  }

  function modeButtons() {
    var b = [];
    b.push('<button class="mode__b' + (S.mode === "real" ? " is-on" : "") + '" data-act="geo" type="button">' + esc(t("btnGeo")) + '</button>');
    b.push('<button class="mode__b' + (S.demo ? " is-on" : "") + '" data-act="demo" type="button">' + esc(t("btnDemo")) + '</button>');
    if (S.demo) {
      b.push('<button class="mode__b" data-act="advance" type="button">' + esc(t("btnAdvance")) + '</button>');
      b.push('<button class="mode__b' + (S.auto ? " is-on" : "") + '" data-act="auto" type="button">' + esc(S.auto ? t("btnAutoOn") : t("btnAuto")) + '</button>');
    }
    return b.join("");
  }

  function updateStatus() {
    var box = el("st"); if (!box) return;
    var near = S.pos ? nearestPlace(S.pos) : null;
    var within = S.pos ? placesWithin(S.pos, M.radius) : [];
    var where, sub, cls = "";
    if (S.mode === "locating") { where = t("locating"); sub = ""; }
    else if (!S.pos) { where = t("whereUnknown"); sub = ""; }
    else if (S.demo) { where = t("whereDemo"); sub = S.mode === "far" ? fmt(t("subFar"), { km: num((near.m / 1000).toFixed(0)) }) : (S.mode === "denied" ? t("subDenied") : t("subDemo")); }
    else { where = t("whereReal"); sub = fmt(t("subReal"), { acc: num(S.acc == null ? 30 : Math.round(S.acc)) }); }

    var big = within.length
      ? '<div class="big"><b>' + num(within.length) + '</b><span>' + esc(fmt(t("countNear"), { r: num(M.radius) })) + '<br>' + esc(t("countNearSub")) + '</span></div>'
      : '<div class="big"><b>' + (S.pos ? "0" : "—") + '</b><span>' + esc(fmt(t("countNone"), { r: num(M.radius) })) +
        (S.pos && near ? '<br>' + esc(fmt(t("countNoneSub"), { name: L(near.place.n), m: Math.round(near.m) })) : '') + '</span></div>';

    box.innerHTML =
      '<div class="status__top"><div style="min-width:0">' +
        '<div class="status__where">' + esc(where) + '</div>' +
        '<div class="status__name">' + esc(S.demo ? L(near.place.n) : (S.pos ? L(near.place.n) : "—")) + '</div>' +
        (sub ? '<p class="status__sub">' + esc(sub) + '</p>' : '') +
      '</div></div>' + big +
      '<div class="mode">' + modeButtons() + '</div>';
  }

  function updateRadar() {
    var card = el("radarCard"); if (!card) return;
    if (!S.pos) { card.innerHTML = '<p class="note note--night">' + esc(t("subDenied")) + '</p>'; return; }
    var within = placesWithin(S.pos, M.radius);
    var R2 = 88, cx = 100, cy = 100;
    var dots = within.map(function (x, i) {
      var br = bearing(S.pos, x.p.ll) * RAD, r = Math.min(1, x.m / M.radius) * (R2 - 12);
      var px = cx + Math.sin(br) * r, py = cy - Math.cos(br) * r;
      return '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4.2" fill="#D9B85C"></circle>' +
        '<text x="' + px.toFixed(1) + '" y="' + (py - 8).toFixed(1) + '" font-size="8" fill="#F2EADA" text-anchor="middle" opacity=".85">' + (i + 1) + '</text>';
    }).join("");
    card.innerHTML =
      '<div class="radar">' +
        '<svg class="radar__svg" viewBox="0 0 200 200" role="img" aria-label="' + esc(t("nearbyTitle")) + '">' +
          '<circle cx="100" cy="100" r="88" fill="none" stroke="rgba(242,234,218,.16)"></circle>' +
          '<circle cx="100" cy="100" r="44" fill="none" stroke="rgba(242,234,218,.10)"></circle>' +
          '<line x1="100" y1="6" x2="100" y2="194" stroke="rgba(242,234,218,.08)"></line>' +
          '<line x1="6" y1="100" x2="194" y2="100" stroke="rgba(242,234,218,.08)"></line>' +
          dots +
          '<circle cx="100" cy="100" r="5" fill="#F2EADA"></circle>' +
          '<text x="100" y="16" font-size="9" fill="#D9B85C" text-anchor="middle">' + esc(t("north")) + '</text>' +
        '</svg>' +
        '<div class="radar__lg">' +
          '<div class="radar__row"><i class="radar__dot" style="background:#F2EADA"></i><span>' + esc(t("legendYou")) + '</span></div>' +
          '<div class="radar__row"><i class="radar__dot"></i><span>' + esc(t("legendPlace")) + '</span></div>' +
          '<div class="radar__row"><span class="tag" style="color:rgba(242,234,218,.7);border-color:rgba(242,234,218,.3)">' + esc(fmt(t("legendRing"), { r: num(M.radius) })) + '</span></div>' +
          '<div class="radar__row"><span class="note note--night">' + esc(fmt(t("countNear"), { r: num(M.radius) })) + '</span></div>' +
        '</div>' +
      '</div>';
  }

  function chipFor(p) {
    var st = statusOf(p), out = [];
    if (st === "closed") out.push('<span class="tag tag--bad">' + esc(t("closed")) + ' <span class="sim">' + esc(t("liveSim")) + '</span></span>');
    else {
      out.push('<span class="tag tag--ok">' + esc(t("open")) + '</span>');
      var lbl = st === "packed" ? t("packed") : (st === "busy" ? t("busy") : t("quiet"));
      var cl = st === "packed" ? "tag--bad" : (st === "busy" ? "tag--warn" : "tag--ok");
      out.push('<span class="tag ' + cl + '">' + esc(lbl) + ' <span class="sim">' + esc(t("liveSim")) + '</span></span>');
    }
    if (S.heat >= M.sim.heatLimit) out.push('<span class="tag tag--warn">' + esc(t("hot")) + ' ' + num(Math.round(S.heat)) + '° <span class="sim">' + esc(t("liveSim")) + '</span></span>');
    if (S.visited[p.id]) out.push('<span class="tag tag--seen">' + esc(t("visited")) + '</span>');
    if (p.ticket) {
      out.push('<span class="tag">' + esc(p.ticket.egp === 0 ? t("ticketFree") : fmt(t("ticket"), { egp: num(p.ticket.egp) })) + '</span>');
    }
    return out.join("");
  }

  function updateList() {
    var box = el("list"); if (!box) return;
    if (!S.pos) { box.innerHTML = '<div class="empty">' + esc(t("subDenied")) + '</div>'; return; }
    var within = placesWithin(S.pos, M.radius);
    if (!within.length) {
      var n = nearestPlace(S.pos);
      box.innerHTML = '<div class="empty">' + esc(fmt(t("countNone"), { r: num(M.radius) })) + '. ' +
        esc(fmt(t("countNoneSub"), { name: L(n.place.n), m: Math.round(n.m) })) + '</div>';
      return;
    }
    box.innerHTML = within.map(function (x, i) {
      var p = x.p;
      return '<article class="pl pl--in">' +
        '<div class="pl__h"><h3>' + esc(L(p.n)) + '</h3>' +
          '<span class="pl__d">' + esc(distTxt(x.m)) + '</span></div>' +
        '<div class="pl__cat">' + esc(t("cat_" + p.cat)) + '</div>' +
        '<p class="pl__s">' + esc(L(p.s)) + '</p>' +
        '<div class="pl__f">' + chipFor(p) + '</div>' +
      '</article>';
    }).join("");
  }

  function updateRoute() {
    var card = el("route"); if (!card) return;
    var stops = S.route;
    var total = stops.reduce(function (n, s) { return n + s.m; }, 0);
    var mins = Math.max(1, Math.round(total / (M.speedKmh * 1000 / 60)));
    var banner = S.banner
      ? '<div class="banner" role="status" aria-live="polite"><span>' + S.banner + '</span>' +
        '<button class="banner__x" data-act="dismiss" type="button" aria-label="dismiss">×</button></div>' : '';
    var list = stops.length ? stops.map(function (s, i) {
      var d = haversine(S.pos, s.p.ll);
      return '<li class="stop' + (i === 0 ? ' stop--now' : '') + '">' +
        '<span class="stop__n">' + num(i + 1) + '</span>' +
        '<span class="stop__b"><b>' + esc(L(s.p.n)) + '</b>' +
        '<span>' + esc(distTxt(d)) + ' · ' + esc(t("cat_" + s.p.cat)) +
        (i === 0 ? ' · ' + esc(t("stopNow")) : '') + '</span></span></li>';
    }).join("") : '<li class="stop"><span class="stop__b"><span>' + esc(t("routeEmpty")) + '</span></span></li>';
    card.innerHTML =
      '<div class="route__h"><div><span class="kick">' + esc(t("routeKick")) + '</span>' +
        '<h3>' + esc(t("routeTitle")) + '</h3></div>' +
        '<span class="route__m">' + esc(fmt(t("routeMeta"), { n: num(stops.length), m: num(Math.round(total)), min: num(mins) })) + '</span></div>' +
      banner +
      '<ol class="stops">' + list + '</ol>' +
      '<p class="note note--night" style="margin-block-start:12px">' + esc(t("liveNote")) + '</p>';
  }

  function updateDash() {
    var card = el("dash"); if (!card) return;
    var v = S.stats.v, total = 0, zero = 0;
    PL.forEach(function (p) { total += v[p.id] || 0; if (!v[p.id]) zero++; });
    var max = 1; PL.forEach(function (p) { if ((v[p.id] || 0) > max) max = v[p.id]; });
    var rows = PL.slice().sort(function (a, b) {
      var d = (v[b.id] || 0) - (v[a.id] || 0);
      return d !== 0 ? d : L(a.n).localeCompare(L(b.n));
    }).map(function (p) {
      var n = v[p.id] || 0;
      var w = n ? Math.max(6, Math.round(n / max * 100)) : 0;
      return '<div class="drow' + (n ? '' : ' drow--zero') + '">' +
        '<div class="drow__n"><i class="dot"></i><span>' + esc(L(p.n)) + '</span></div>' +
        '<div class="drow__v">' + (n ? esc(fmt(t("dashTimes"), { n: num(n) })) : esc(t("dashZero"))) + '</div>' +
        '<div class="drow__bar"><i style="width:' + w + '%"></i></div></div>';
    }).join("");
    card.innerHTML =
      '<div class="dhead"><div><span class="kick">' + esc(t("dashKick")) + '</span>' +
        '<h3 style="font-size:clamp(22px,5.4vw,28px);margin-block-start:8px">' + esc(t("dashTitle")) + '</h3></div>' +
        '<div class="drow__v" style="text-align:end">' + esc(fmt(t("dashVisits"), { n: num(total) })) + '<br>' +
        esc(fmt(t("dashNever"), { n: num(zero) })) + '</div></div>' +
      '<p class="note" style="margin-block-start:8px">' + esc(fmt(t("dashLede"), { v: num(M.visitRadius) })) + '</p>' +
      '<div class="dash">' + rows + '</div>' +
      '<button class="btn btn--line" data-act="reset" type="button" style="margin-block-start:14px">' + esc(t("dashReset")) + '</button>';
  }

  function updateLive() {
    var card = el("liveCard"); if (!card) return;
    var hot = S.heat >= M.sim.heatLimit;
    card.innerHTML =
      '<span class="kick">' + esc(t("liveKick")) + '</span>' +
      '<h3 style="font-size:22px;color:var(--sand);margin-block-start:8px">' + esc(t("liveTitle")) +
        ' <span class="sim" style="border-color:rgba(217,184,92,.5);color:var(--gold-lt)">' + esc(t("liveSim")) + '</span></h3>' +
      '<div class="pl__f" style="margin-block-start:10px">' +
        '<span class="tag ' + (hot ? 'tag--bad' : 'tag--ok') + '" style="border-color:rgba(242,234,218,.3);color:' + (hot ? '#E9A08F' : '#9FD4B4') + '">' +
          esc(t("temp")) + ' ' + num(Math.round(S.heat)) + '° <span class="sim">' + esc(t("liveSim")) + '</span></span>' +
      '</div>' +
      '<p class="note note--night" style="margin-block-start:10px">' + esc(t("liveNote")) + '</p>' +
      '<button class="btn btn--ghost" data-act="surge" type="button" style="margin-block-start:12px">' + esc(t("btnChange")) + '</button>';
  }

  function updateDock() {
    var dock = el("dock"), k = el("dockK"), tx = el("dockT"), b = el("dockB");
    if (!dock) return;
    if (!S.pos || !S.route.length) { dock.hidden = true; return; }
    var s = S.route[0], d = haversine(S.pos, s.p.ll);
    dock.hidden = false;
    k.textContent = t("dockNext");
    tx.textContent = L(s.p.n) + " · " + distTxt(d);
    b.textContent = S.demo ? t("dockAdvance") : t("dockNear");
    b.setAttribute("data-act", S.demo ? "advance" : "geo");
  }

  function surgeTarget() {
    if (!S.pos) return PL[0];
    if (S.route[0] && haversine(S.pos, S.route[0].p.ll) > 50) return S.route[0].p;
    if (S.route[1]) return S.route[1].p;
    return nearestPlace(S.pos).place;
  }
  function refresh() {
    updateStatus(); updateRadar(); updateList(); updateRoute(); updateDash(); updateLive(); updateDock();
  }
  function startDemo(mode) {
    S.demo = true; S.posReal = false; S.acc = null;
    S.mode = mode || "demo";
    S.pos = [M.demoStart[0], M.demoStart[1]];
    rebuild("init"); checkReached(); refresh();
  }
  function stopTimers() { S.timers.forEach(clearInterval); S.timers = []; }
  function startTimers() {
    stopTimers();
    S.timers.push(setInterval(simTick, M.sim.tickMs));
  }
  function watch() {
    if (!navigator.geolocation || !navigator.geolocation.watchPosition) return;
    try {
      navigator.geolocation.watchPosition(function (pos) {
        if (S.demo) return;
        var ll = [pos.coords.latitude, pos.coords.longitude];
        if (haversine(ll, M.demoStart) > 25000) return;
        S.pos = ll; S.acc = pos.coords.accuracy; S.mode = "real";
        checkReached(); rebuild("moved"); refresh();
      }, function () {}, { enableHighAccuracy: true, maximumAge: 30000 });
    } catch (e) {}
  }
  function useGeo() {
    if (!navigator.geolocation) { startDemo("denied"); return; }
    S.mode = "locating"; updateStatus();
    navigator.geolocation.getCurrentPosition(function (pos) {
      var ll = [pos.coords.latitude, pos.coords.longitude];
      var d = haversine(ll, M.demoStart);
      if (d > 25000) { startDemo("far"); return; }
      S.demo = false; S.posReal = true; S.pos = ll; S.acc = pos.coords.accuracy;
      S.mode = "real"; S.banner = null;
      checkReached(); rebuild("moved"); refresh(); watch();
    }, function () { startDemo("denied"); },
    { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 });
  }
  function advance() {
    if (!S.pos) return;
    var target = null;
    for (var i = 0; i < S.route.length; i++) {
      if (haversine(S.pos, S.route[i].p.ll) > 45) { target = S.route[i].p; break; }
    }
    if (!target) {
      var best = null, bd = Infinity;
      PL.forEach(function (p) {
        if (S.visited[p.id]) return;
        var d = haversine(S.pos, p.ll);
        if (d > 45 && d < bd) { bd = d; best = p; }
      });
      target = best;
    }
    if (!target) return;
    S.pos = moveToward(S.pos, target.ll, 60);
    S.demoMoved = true;
    checkReached(); rebuild("moved"); refresh();
  }
  function toggleAuto() {
    S.auto = !S.auto;
    if (S.auto) {
      advance();
      S.timers.push(setInterval(function () { if (S.demo) advance(); }, 4200));
    } else { stopTimers(); startTimers(); }
    updateStatus();
  }
  function applyLang(l) {
    S.lang = l === "ar" ? "ar" : "en";
    try { localStorage.setItem(M.langKey, S.lang); } catch (e) {}
    var html = document.documentElement;
    html.lang = S.lang; html.dir = S.lang === "ar" ? "rtl" : "ltr";
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (n) {
      var k = n.getAttribute("data-i18n"); n.textContent = t(k);
    });
    Array.prototype.forEach.call(document.querySelectorAll(".lang__o"), function (o) {
      o.classList.toggle("is-on", o.getAttribute("data-lang") === S.lang);
    });
    var lb = el("locBtn"); if (lb) lb.textContent = t("locate");
    build();
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[data-act]") : null;
    if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "geo") useGeo();
    else if (act === "demo") startDemo("demo");
    else if (act === "advance") advance();
    else if (act === "auto") toggleAuto();
    else if (act === "surge") { var p = surgeTarget(); liveOf(p).crowd = 97; liveOf(p).closed = false; rebuild("surge"); refresh(); }
    else if (act === "reset") { S.stats = { v: {}, day: new Date().toISOString().slice(0, 10) }; saveStats(); S.visited = {}; updateDash(); }
    else if (act === "dismiss") { S.banner = null; updateRoute(); }
    else if (act === "lang") applyLang(S.lang === "en" ? "ar" : "en");
  });
  document.addEventListener("DOMContentLoaded", function () {
    var lb = el("langBtn");
    if (lb) { lb.setAttribute("data-act", "lang"); }
    loadStats();
    startDemo("demo");
    startTimers();
    applyLang(S.lang);
    var foot = el("dockB"); if (foot) foot.addEventListener("click", function () {});
  });
})();
