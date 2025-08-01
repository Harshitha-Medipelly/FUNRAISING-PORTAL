import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());

// Dummy user data
const user = {
  name: "Harshitha",
  referral: "harshitha2025",
  donations: 1200
};

// Dummy leaderboard data
const leaderboard = [
  { name: "Harshitha", donations: 1600 },
  { name: "Shradha", donations: 1050 },
  { name: "Aarav", donations: 800 },
  { name: "Meera", donations: 700 }
];

// Routes
app.get('/', (req, res) => res.send('Backend is running! Use /api/user or /api/leaderboard'));
app.get('/api/user', (req, res) => res.json(user));
app.get('/api/leaderboard', (req, res) => res.json(leaderboard));

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
