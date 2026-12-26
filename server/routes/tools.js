import express from 'express';
import { getDbState, saveDbState } from '../db.js';

const router = express.Router();

// GET /api/tools - list tools with optional query filters (search, category, pricing, sort)
router.get('/', (req, res) => {
  try {
    const { search, category, pricing, sort } = req.query;
    const db = getDbState();
    let tools = [...(db.tools || [])];

    if (search) {
      const term = search.toLowerCase();
      tools = tools.filter(t => 
        t.name.toLowerCase().includes(term) ||
        t.tagline.toLowerCase().includes(term) ||
        t.description.toLowerCase().includes(term) ||
        (t.tags && t.tags.some(tag => tag.toLowerCase().includes(term)))
      );
    }

    if (category && category !== 'All') {
      const catTerm = category.toLowerCase();
      tools = tools.filter(t => t.category.toLowerCase().includes(catTerm));
    }

    if (pricing && pricing !== 'All') {
      tools = tools.filter(t => t.pricing === pricing);
    }

    if (sort === 'rating') {
      tools.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'upvotes') {
      tools.sort((a, b) => b.upvotes - a.upvotes);
    } else if (sort === 'views') {
      tools.sort((a, b) => b.views - a.views);
    } else if (sort === 'newest') {
      tools.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else {
      tools.sort((a, b) => (b.featured || 0) - (a.featured || 0) || b.rating - a.rating);
    }

    res.json(tools);
  } catch (err) {
    console.error('Error fetching tools:', err);
    res.status(500).json({ error: 'Failed to fetch tools' });
  }
});

// GET /api/tools/:id - single tool detail
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDbState();
    const toolIndex = db.tools.findIndex(t => t.id === id);

    if (toolIndex === -1) {
      return res.status(404).json({ error: 'Tool not found' });
    }

    // Increment views
    db.tools[toolIndex].views = (db.tools[toolIndex].views || 0) + 1;
    saveDbState();

    res.json(db.tools[toolIndex]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tool' });
  }
});

// POST /api/tools - submit new tool
router.post('/', (req, res) => {
  try {
    const { name, tagline, description, category, pricing, url, image, features, tags } = req.body;
    
    if (!name || !tagline || !url) {
      return res.status(400).json({ error: 'Name, tagline, and website URL are required.' });
    }

    const db = getDbState();
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString(36);
    const defaultImg = image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80';
    const featArr = Array.isArray(features) ? features : (features ? features.split(',').map(s => s.trim()) : ['AI-Powered Workflow']);
    const tagArr = Array.isArray(tags) ? tags : (tags ? tags.split(',').map(s => s.trim()) : ['New']);

    const newTool = {
      id,
      name,
      tagline,
      description: description || tagline,
      category: category || 'Productivity',
      pricing: pricing || 'Freemium',
      url,
      image: defaultImg,
      rating: 5.0,
      reviews_count: 0,
      views: 1,
      upvotes: 1,
      featured: 0,
      ai_summary: `${name} is an AI tool designed for ${category || 'Productivity'}. Key feature: ${tagline}.`,
      alternatives: [],
      features: featArr,
      tags: tagArr,
      created_at: new Date().toISOString()
    };

    db.tools.unshift(newTool);
    saveDbState();

    res.status(201).json(newTool);
  } catch (err) {
    res.status(500).json({ error: 'Failed to submit tool' });
  }
});

// POST /api/tools/:id/upvote
router.post('/:id/upvote', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDbState();
    const tool = db.tools.find(t => t.id === id);

    if (!tool) return res.status(404).json({ error: 'Tool not found' });

    tool.upvotes = (tool.upvotes || 0) + 1;
    saveDbState();

    res.json({ id: tool.id, upvotes: tool.upvotes });
  } catch (err) {
    res.status(500).json({ error: 'Failed to upvote' });
  }
});

// POST /api/tools/:id/ai-summary
router.post('/:id/ai-summary', (req, res) => {
  try {
    const { id } = req.params;
    const db = getDbState();
    const tool = db.tools.find(t => t.id === id);

    if (!tool) return res.status(404).json({ error: 'Tool not found' });

    const summary = `${tool.name} is a premier ${tool.category} AI tool. It solves ${tool.tagline.toLowerCase()} with high speed and precision. Highlights include ${tool.pricing} accessibility, average rating of ${tool.rating}/5.0 stars, and workflow acceleration.`;

    tool.ai_summary = summary;
    saveDbState();

    res.json({ ai_summary: summary });
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate AI summary' });
  }
});

export default router;
