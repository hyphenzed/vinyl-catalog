// Simple Express server to proxy Discogs API requests
// This avoids CORS issues when calling Discogs from the browser

const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all origins
app.use(cors());
app.use(express.json());

// Serve static files (the frontend HTML)
app.use(express.static('public'));

// Proxy endpoint for Discogs search
app.get('/api/search', async (req, res) => {
  try {
    const { q, token, per_page = 20 } = req.query;
    
    if (!q || !token) {
      return res.status(400).json({ error: 'Missing query or token' });
    }

    const url = `https://api.discogs.com/database/search?q=${encodeURIComponent(q)}&type=release&format=vinyl&per_page=${per_page}&token=${token}`;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'VinylCatalog/1.0'
      }
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Discogs API error' });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Proxy endpoint for Discogs marketplace pricing
app.get('/api/pricing/:releaseId', async (req, res) => {
  try {
    const { releaseId } = req.params;
    const { token } = req.query;
    
    if (!token) {
      return res.status(400).json({ error: 'Missing token' });
    }

    const url = `https://api.discogs.com/marketplace/stats/${releaseId}?token=${token}`;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'VinylCatalog/1.0'
      }
    });

    if (!response.ok) {
      return res.json({ lowest_price: null });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Pricing error:', error);
    res.json({ lowest_price: null });
  }
});

app.listen(PORT, () => {
  console.log(`Vinyl Catalog backend running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} in your browser`);
});
