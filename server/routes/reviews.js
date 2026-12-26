import express from 'express';
import { getDbState, saveDbState } from '../db.js';

const router = express.Router();

// GET /api/tools/:id/reviews
router.get('/:id/reviews', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDbState();
    const reviews = (db.reviews || []).filter(r => r.tool_id === id);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// POST /api/tools/:id/reviews
router.post('/:id/reviews', (req, res) => {
  try {
    const { id } = req.params;
    const { user_name, rating, title, comment } = req.body;

    if (!user_name || !rating || !comment) {
      return res.status(400).json({ error: 'Name, rating, and comment are required' });
    }

    const db = getDbState();
    const newRev = {
      id: 'rev-' + Date.now().toString(36),
      tool_id: id,
      user_name,
      rating: parseInt(rating, 10),
      title: title || 'User Review',
      comment,
      created_at: new Date().toISOString()
    };

    db.reviews.unshift(newRev);

    // Recalculate average rating for tool
    const tool = db.tools.find(t => t.id === id);
    if (tool) {
      const toolRevs = db.reviews.filter(r => r.tool_id === id);
      const avg = toolRevs.reduce((acc, r) => acc + r.rating, 0) / toolRevs.length;
      tool.rating = Math.round(avg * 10) / 10;
      tool.reviews_count = toolRevs.length;
    }

    saveDbState();
    res.status(201).json(newRev);
  } catch (err) {
    res.status(500).json({ error: 'Failed to post review' });
  }
});

export default router;
