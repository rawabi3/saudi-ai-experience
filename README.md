# Saudi AI Experience

A bilingual (Arabic / English) travel website that helps visitors discover Saudi Arabia and plan a trip that matches their interests.

## Features

- **AI Trip Planner** — answer a few questions (interest, number of days, budget, who you travel with) and get a day-by-day itinerary.
- **Destinations** — explore AlUla, Riyadh and other regions with cards and short descriptions.
- **Events** — see what's happening in Saudi Arabia, with filters by category.
- **Travel mood & map** — pick your travel mood and explore places on a map.
- **Gallery** and a small **chat assistant** for quick questions.
- Content is loaded from JSON files, so destinations and events are easy to update.

## Built with

HTML · CSS · JavaScript (no framework) · JSON data · Google Fonts (Cairo, Playfair Display)

## Project structure

| File | Content |
|---|---|
| `index.html` | Page layout and sections |
| `style.css` | Styling and responsive design |
| `script.js` | Planner logic, data loading, events filter, chat |
| `destinations.json`, `alula.json`, `riyadh.json`, `events.json`, `gallery.json` | Site content |

## Run locally

The pages load JSON with `fetch`, so open them through a local server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---
Made by [Rawabi Al-Atwi](https://github.com/rawabi3)
