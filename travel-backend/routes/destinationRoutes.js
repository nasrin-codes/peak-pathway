// routes/destinationRoutes.js - FIXED for ESM + 2+2 images + cross-PC persistence
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();
const DB_PATH = path.join(__dirname, '..', 'db.json');

function ensureDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ destinations: [], bookings: [], bucketlist: [], users: [] }, null, 2));
  }
}
function readDB() {
  ensureDB();
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    return { destinations: [], bookings: [], bucketlist: [], users: [] };
  }
}
function writeDB(data) {
  ensureDB();
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// GET all destinations - works on any PC
router.get('/', (req, res) => {
  const db = readDB();
  res.json(db.destinations || []);
});

// POST new destination - supports 2 dest + 2 hotel images
router.post('/', (req, res) => {
  try {
    const db = readDB();
    const dest = req.body;

    if (!dest.id) dest.id = 'dest-' + Date.now();
    if (!dest.title) return res.status(400).json({ error: 'Title required' });

    // Ensure structure for 2+2 images
    // If frontend sends imageList with 3 images, keep it
    // Ensure stay has image and image1 for 2 hotel images
    if (!dest.imageList) {
      const main = dest.image || '';
      const second = dest.image2 || dest.stay?.image1 || main;
      const hotel = dest.stay?.image || dest.hotel?.image || main;
      dest.imageList = [main, second, hotel].filter(Boolean);
    }

    const idx = db.destinations.findIndex(d => String(d.id) === String(dest.id));
    if (idx >= 0) {
      db.destinations[idx] = dest; // Update
    } else {
      db.destinations.unshift(dest); // Add new at top
    }

    writeDB(db);
    console.log(`Saved destination: ${dest.title} - Now ${db.destinations.length} total - Images: ${dest.imageList?.length || 1} + Hotel: ${dest.stay?.image ? '2' : '0'}`);
    res.json(dest);
  } catch (err) {
    console.error('Save error:', err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.delete('/:id', (req, res) => {
  const db = readDB();
  db.destinations = db.destinations.filter(d => String(d.id) !== String(req.params.id));
  writeDB(db);
  res.json({ ok: true });
});

export default router;