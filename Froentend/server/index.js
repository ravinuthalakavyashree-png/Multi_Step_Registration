const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const DB = path.join(__dirname, 'registrations.json');

function readDB() {
  try {
    if (fs.existsSync(DB)) return JSON.parse(fs.readFileSync(DB, 'utf8') || '[]');
  } catch (e) {
    console.error('readDB error', e);
  }
  return [];
}

function writeDB(data) {
  try {
    fs.writeFileSync(DB, JSON.stringify(data, null, 2));
  } catch (e) {
    console.error('writeDB error', e);
  }
}

app.post('/api/registrations', (req, res) => {
  const payload = req.body || {};
  const db = readDB();
  const entry = { id: Date.now(), createdAt: new Date().toISOString(), ...payload };
  db.push(entry);
  writeDB(db);
  res.json({ success: true, message: 'Registration saved', data: { id: entry.id } });
});

app.get('/api/registrations', (req, res) => {
  const db = readDB();
  res.json({ success: true, data: db });
});

const port = process.env.PORT || 8000;
app.listen(port, () => console.log(`Backend listening on port ${port}`));
