import express from 'express';
import cors from 'cors';
import { initDb } from './db.js';
import toolsRouter from './routes/tools.js';
import reviewsRouter from './routes/reviews.js';
import favoritesRouter from './routes/favorites.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/tools', toolsRouter);
app.use('/api/tools', reviewsRouter);
app.use('/api/favorites', favoritesRouter);

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Initialize Database & Start Server
async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
  }
}

start();
