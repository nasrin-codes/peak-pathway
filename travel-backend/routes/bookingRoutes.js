import express from 'express';
import fs from 'fs';
const router = express.Router();

router.get('/', (req, res) => {
    try { res.json(JSON.parse(fs.readFileSync('./bookings.json', 'utf8'))); }
    catch { res.json([]); }
});

router.post('/', (req, res) => {
    let bookings = [];
    try { bookings = JSON.parse(fs.readFileSync('./bookings.json', 'utf8')); } catch { }
    bookings.unshift(req.body);
    fs.writeFileSync('./bookings.json', JSON.stringify(bookings, null, 2));
    res.json({ success: true });
});

export default router;