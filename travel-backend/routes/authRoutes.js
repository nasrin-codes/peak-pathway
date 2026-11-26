import express from 'express';
const router = express.Router();

router.post('/login', (req, res) => {
    const { password } = req.body;
    if (password === 'path123') {
        return res.json({ success: true, token: 'peak_admin_token' });
    }
    res.status(401).json({ success: false, message: 'Wrong password' });
});

router.post('/logout', (req, res) => {
    res.json({ success: true });
});

export default router;