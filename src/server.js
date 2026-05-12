// =========================
// BACKEND: Node.js + Express + MongoDB + JWT
// =========================

// File: backend/server.js

const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');
const cron = require('node-cron');

const app = express();
app.use(express.json());

// Logging setup
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

const accessLogStream = fs.createWriteStream(
  path.join(logDir, `access-${Date.now()}.log`),
  { flags: 'a' }
);
app.use(morgan('combined', { stream: accessLogStream }));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/topicsdb');

// =========================
// MODELS
// =========================

const UserSchema = new mongoose.Schema({
  username: String,
  password: String,
});

const TopicSchema = new mongoose.Schema({
  title: String,
  description: String,
  links: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Topic' }],
}, { timestamps: true });

const LogSchema = new mongoose.Schema({
  message: String,
  level: String,
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
const Topic = mongoose.model('Topic', TopicSchema);
const Log = mongoose.model('Log', LogSchema);

// =========================
// AUTH MIDDLEWARE
// =========================

const authMiddleware = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.sendStatus(401);

  try {
    const decoded = jwt.verify(token, 'SECRET_KEY');
    req.user = decoded;
    next();
  } catch {
    res.sendStatus(403);
  }
};

// =========================
// AUTH ROUTES
// =========================

app.post('/register', async (req, res) => {
app.listen(3001, () => console.log('Backend running on port 3001'));