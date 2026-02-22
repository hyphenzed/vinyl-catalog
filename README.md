# Vinyl Catalog - Backend + Frontend

A full-featured vinyl record catalog app with automatic Discogs search, live suggestions, pricing, and custom lists.

## Features

✅ **Live Search** - Type to see instant suggestions from Discogs
✅ **Automatic Pricing** - Fetches current marketplace prices
✅ **My Collection** - Track what you own with total value
✅ **Wantlist** - Records you're seeking with buy links
✅ **Custom Lists** - Create unlimited custom lists (e.g., "Jazz Collection", "To Sell")
✅ **Sorting** - Sort by album, artist, year, or value
✅ **Export CSV** - Backup your data anytime
✅ **Persistent Storage** - All data saved in browser localStorage

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Get Discogs Token

1. Go to https://www.discogs.com/settings/developers
2. Click "Generate new token"
3. Copy the token (you'll paste it in the app later)

### 3. Run Locally

```bash
npm start
```

Open http://localhost:3000 in your browser

### 4. Enter Your Token

Click ⚙ Setup and paste your Discogs token

## Deploy to Production

### Option A: Render (Free)

1. Create account at https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repo (or upload these files)
4. Settings:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Click "Create Web Service"
6. Your app will be live at `https://your-app.onrender.com`

### Option B: Railway (Free)

1. Create account at https://railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Select your repo
4. Railway auto-detects Node.js and deploys
5. Your app will be live at `https://your-app.up.railway.app`

### Option C: Heroku

1. Install Heroku CLI
2. Run:
```bash
heroku create your-vinyl-catalog
git push heroku main
```

## File Structure

```
vinyl-app/
├── server.js          # Express backend (proxies Discogs API)
├── package.json       # Dependencies
├── public/
│   └── index.html     # Frontend application
└── README.md          # This file
```

## How It Works

**Backend** (`server.js`):
- Proxies requests to Discogs API (bypasses CORS)
- Two endpoints:
  - `/api/search` - Search vinyl releases
  - `/api/pricing/:id` - Get marketplace pricing

**Frontend** (`public/index.html`):
- Single-page app with live search
- Calls backend API instead of Discogs directly
- Stores all data in localStorage (browser)
- No database needed

## Usage

1. **Search**: Type in search bar to see live suggestions
2. **Add to Lists**: Click any result to add to Collection, Wantlist, or custom lists
3. **Create Custom Lists**: Click "+ New List" to organize records however you want
4. **View Prices**: Current marketplace prices shown automatically
5. **Export**: Click "Export CSV" on any list to download your data

## Troubleshooting

**"Search failed"**: Make sure you entered your Discogs token in Setup

**No suggestions**: Check console (F12) for errors. Verify backend is running.

**Prices show N/A**: Some releases don't have marketplace data on Discogs

## Support

For issues, check:
- Backend is running (`npm start` shows "running on port 3000")
- Discogs token is valid (generate new one if needed)
- Browser console for error messages
