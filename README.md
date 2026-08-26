# The Daily Wire Desk — Dynamic News Website

A dynamic news website that retrieves and displays the latest news articles from a public News API, rendered live in the browser with no page reloads.

## Description

This project fetches live headlines from [NewsAPI.org](https://newsapi.org) using the JavaScript Fetch API and renders them dynamically — a scrolling wire ticker, a featured lead story, and a grid of headline cards, each with an image, category, description, source, and publication date. Switching between news desks (General, Business, Tech, Sports, Health, Culture) re-fetches and re-renders the content instantly.

## Tools / Technologies

HTML5, CSS3, JavaScript, Fetch API, REST API, Public News API (NewsAPI.org)

## Project Structure

```
news-website/
├── css/
│   └── style.css
├── js/
│   ├── config.js     # Your API key goes here
│   └── script.js      # Fetch logic + dynamic rendering
├── index.html
└── README.md
```

## Setup

1. **Get a free API key.**
   Register at [newsapi.org/register](https://newsapi.org/register). It takes a minute and the free "Developer" tier is enough for this project.

2. **Add the key.**
   Open `js/config.js` and paste your key in:
   ```js
   const NEWS_API_KEY = 'your-actual-key-here';
   ```

3. **Run it.**
   No backend or build step required — but since this makes API calls, don't open `index.html` directly with `file://`. Serve it locally instead:
   ```bash
   cd news-app
   php -S localhost:8000
   ```
   or, with Python:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Note on NewsAPI's free tier

The free "Developer" plan is meant for local development and testing — it works from `localhost` but blocks requests from a live, publicly deployed domain (i.e. it won't work once pushed to GitHub Pages or a production URL).

## Screenshot:

<img width="1901" height="866" alt="news-website" src="https://github.com/user-attachments/assets/f501ccbb-86be-4c17-9ff8-965e18006330" />

