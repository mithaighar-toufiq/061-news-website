# #061 News Website — Intermediate

A complete news-site front end ("The TOUSI Times") built on **embedded sample articles**. Every story is fictional sample text written for this demo — the page labels it in the top bar, a banner, each thumbnail, and at the end of every article. It is not real news.

## Features
- 12 embedded sample articles across Technology, Science, Business, Sports, Culture, and Local — each with headline, lede, byline, date, sample read count, and a three-paragraph body
- Category navigation (sticky) plus a Bookmarks tab
- Live search across titles, ledes, and categories; sorting by newest / oldest / most read / title
- Full article view with reading-time estimate and back navigation
- Bookmarks from cards, article view, or sidebar; persisted in `localStorage` with a sidebar list
- "Most read" trending sidebar ranked by sample views
- CSS/SVG-generated category thumbnails — no external images
- Dark mode toggle persisted across visits; demo newsletter signup with email validation, stored only locally (nothing is sent)
- Empty states for no search results and no bookmarks; responsive layout for phones

## How to run
Open `index.html` in any modern browser. Works from `file://`, no internet needed.

## Tech
Single self-contained HTML file: inline CSS (CSS variables for theming), vanilla JavaScript, embedded article dataset, `localStorage`. No CDN, no news API, no network calls.

## Honest limits
- All content is fictional sample text; dates are relative to today and read counts are invented, purely to demonstrate the layout and interactions.
- No CMS, accounts, comments, or real newsletter delivery — bookmarks, theme, and the demo signup live only in this browser.
- Article bodies are short (three paragraphs) compared with real journalism.

Built by MITHAIGHAR TOUFIQ
