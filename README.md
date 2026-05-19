# BankSlot 🏦

> Skip the queue. Book your bank visit in seconds.

A clean, mobile-first bank appointment booking web app for Bengaluru. No backend required — runs entirely in the browser.

## Features

- 10 major banks (HDFC, ICICI, Axis, SBI, Kotak, IndusInd, Yes Bank, Canara, PNB, Bank of Baroda)
- 5 Bengaluru branches per bank with addresses and distances
- 6 service types to choose from
- 7-day slot picker with 30-min time slots
- Booking confirmation with unique ID
- Print / download confirmation
- Mobile responsive
- Zero dependencies (vanilla HTML/CSS/JS)

## Project Structure

```
bankslot/
├── index.html       # Main HTML
├── css/
│   └── style.css    # All styles
├── js/
│   └── app.js       # App logic
└── README.md
```

## Deploy on GitHub Pages

1. Fork or clone this repo
2. Go to **Settings → Pages**
3. Set source to `main` branch, root folder
4. Your app will be live at `https://<your-username>.github.io/bankslot/`

## Deploy on Netlify / Vercel

Just drag and drop the `bankslot/` folder into [netlify.com/drop](https://netlify.com/drop) — done in 10 seconds.

## Local Development

No build step needed. Just open `index.html` in your browser:

```bash
# Using Python
python3 -m http.server 3000

# Using Node
npx serve .
```

Then open `http://localhost:3000`

## Customization

- **Add real branches**: Edit the `BRANCHES` array in `js/app.js`
- **Add banks**: Edit the `BANKS` array in `js/app.js`
- **Change colors**: Edit CSS variables in `css/style.css` under `:root`
- **Add backend**: Hook `confirmBooking()` in `app.js` to a POST API

## Tech Stack

- Vanilla HTML5, CSS3, JavaScript (ES6+)
- [Tabler Icons](https://tabler-icons.io/) (webfont CDN)
- [DM Sans + DM Mono](https://fonts.google.com/) (Google Fonts CDN)

---

Built with ❤️ for faster banking in Bengaluru.
