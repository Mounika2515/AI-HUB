import express from 'express';
import { getDbState, saveDbState } from '../db.js';

const router = express.Router();

// GET /api/favorites
router.get('/', (req, res) => {
  try {
    const db = getDbState();
    const favs = db.favorites || [];
    res.json(favs.map(f => f.tool_id));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

// POST /api/favorites/toggle
router.post('/toggle', (req, res) => {
  try {
    const { tool_id } = req.body;
    if (!tool_id) return res.status(400).json({ error: 'tool_id is required' });

    const db = getDbState();
    const index = db.favorites.findIndex(f => f.tool_id === tool_id);

    if (index !== -1) {
      db.favorites.splice(index, 1);
      saveDbState();
      res.json({ favorited: false, tool_id });
    } else {
      db.favorites.push({
        id: 'fav-' + Date.now().toString(36),
        tool_id,
        created_at: new Date().toISOString()
      });
      saveDbState();
      res.json({ favorited: true, tool_id });
    }
  } catch (err) {
    res.status(500).json({ error: 'Failed to toggle favorite' });
  }
});

export default router;
