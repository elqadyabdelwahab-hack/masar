# Masar — a heritage walk in historic Cairo

A walking guide for the old city. Stand somewhere in historic Cairo and it tells you what is
within a hundred metres, gives each monument its story, and rebuilds your route whenever a place
fills up, shuts, or the heat makes the next leg too much. It also keeps an anonymous, local count
of which monuments nobody reaches.

Static site: one HTML file, one stylesheet, two scripts. No build step, no backend, no API keys,
no paid services. English and Arabic, right-to-left included.

## What is real and what is simulated

Real: the monuments, their coordinates (OpenStreetMap, ODbL), the distances, the stories, and the
ticket prices that could be verified against the Ministry of Tourism and Antiquities listing
(egymonuments.com, checked 22 December 2026).

Simulated, and labelled "sim" wherever it appears: how crowded a place is, whether it is open, the
temperature, and in demo mode the visitor's position. There is no public feed for those, so they
are generated in the browser. They are never presented as today's conditions.

## Privacy

Visit counts live in `localStorage` in your browser. Place ids and counts only: no account, no
server, no location history, nothing transmitted. Clearing site data erases them.

Built for the Benha University Smart Tourism & Cultural Heritage Hackathon 2027.
