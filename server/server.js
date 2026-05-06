'use strict';
const express = require('express');
const multer  = require('multer');
const path    = require('path');
const fs      = require('fs');
const crypto  = require('crypto');

const app  = express();
const PORT = 3001;

/* ============================================================
   CONFIG  — change ADMIN_PASSWORD before going live
   ============================================================ */
const ADMIN_PASSWORD = 'guadalupes2024';

/* ============================================================
   PATHS
   ============================================================ */
const ROOT_DIR    = path.join(__dirname, '..');          // guadalupes-website/
const UPLOADS_DIR = path.join(ROOT_DIR, 'uploads');
const PHOTOS_FILE = path.join(__dirname, 'photos.json');

if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });
if (!fs.existsSync(PHOTOS_FILE)) fs.writeFileSync(PHOTOS_FILE, '[]', 'utf8');

/* ============================================================
   SESSION STORE  (in-memory, 24-hour tokens)
   ============================================================ */
const sessions = new Map(); // token -> expiresAt

function makeToken() {
  return crypto.randomBytes(32).toString('hex');
}

function validToken(token) {
  if (!token || !sessions.has(token)) return false;
  if (Date.now() > sessions.get(token)) { sessions.delete(token); return false; }
  return true;
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token  = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!validToken(token)) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

/* ============================================================
   MULTER  (10 MB limit, images only)
   ============================================================ */
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename:    (_req, file, cb) => {
    const ext  = path.extname(file.originalname).toLowerCase();
    const name = crypto.randomBytes(16).toString('hex') + ext;
    cb(null, name);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) cb(null, true);
    else cb(new Error('Only image files are allowed (jpg, png, gif, webp).'));
  },
});

/* ============================================================
   HELPERS
   ============================================================ */
const readPhotos  = () => JSON.parse(fs.readFileSync(PHOTOS_FILE, 'utf8'));
const writePhotos = (p) => fs.writeFileSync(PHOTOS_FILE, JSON.stringify(p, null, 2), 'utf8');

/* ============================================================
   MIDDLEWARE
   ============================================================ */
app.use(express.json());
app.use(express.static(ROOT_DIR));           // serves index.html, css, js, admin/, etc.
app.use('/uploads', express.static(UPLOADS_DIR));

/* ============================================================
   PUBLIC API
   ============================================================ */

// GET /api/photos  — returns all photos (newest first)
app.get('/api/photos', (_req, res) => {
  res.json(readPhotos());
});

/* ============================================================
   ADMIN API  (protected)
   ============================================================ */

// POST /api/login
app.post('/api/login', (req, res) => {
  const { password } = req.body;
  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Incorrect password. Try again.' });
  }
  const token   = makeToken();
  const expires = Date.now() + 24 * 60 * 60 * 1000; // 24 hours
  sessions.set(token, expires);
  res.json({ token });
});

// POST /api/logout
app.post('/api/logout', requireAuth, (req, res) => {
  const token = (req.headers.authorization || '').slice(7);
  sessions.delete(token);
  res.json({ ok: true });
});

// POST /api/photos  — upload one or many photos
app.post('/api/photos', requireAuth, upload.array('photos', 20), (req, res) => {
  if (!req.files || req.files.length === 0) return res.status(400).json({ error: 'No files received.' });

  // captions[] is sent as an array matching req.files by index
  const rawCaptions = req.body.captions;
  const captions = Array.isArray(rawCaptions) ? rawCaptions : [rawCaptions || ''];

  const newPhotos = req.files.map((file, i) => ({
    id:         crypto.randomBytes(8).toString('hex'),
    filename:   file.filename,
    caption:    (captions[i] || '').trim().slice(0, 120),
    uploadedAt: new Date().toISOString(),
  }));

  const photos = readPhotos();
  newPhotos.forEach(p => photos.unshift(p));  // newest first
  writePhotos(photos);

  res.status(201).json(newPhotos);
});

// DELETE /api/photos/:id
app.delete('/api/photos/:id', requireAuth, (req, res) => {
  const photos = readPhotos();
  const idx    = photos.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Photo not found.' });

  const [deleted] = photos.splice(idx, 1);
  writePhotos(photos);

  const filePath = path.join(UPLOADS_DIR, deleted.filename);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

  res.json({ ok: true });
});

/* ============================================================
   START
   ============================================================ */
app.listen(PORT, () => {
  console.log('\n======================================');
  console.log("  🌮  Guadalupe's Server  🌮");
  console.log('======================================');
  console.log(`  Site:    http://localhost:${PORT}`);
  console.log(`  Admin:   http://localhost:${PORT}/admin`);
  console.log(`  Password: ${ADMIN_PASSWORD}`);
  console.log('======================================\n');
});
