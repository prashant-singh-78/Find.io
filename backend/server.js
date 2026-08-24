import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'SkillForge API Engine',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    database: 'In-Memory / SQLite Engine Ready (Mongoose Schemas Enabled)',
  });
});

// Auth Routes
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required' });
  }
  res.json({
    message: 'Login successful',
    token: 'jwt_mock_token_skillforge_2026',
    user: {
      id: 'usr_1001',
      name: 'Alex Rivera',
      email: email,
      role: 'Student & Developer',
    },
  });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'All fields required' });
  }
  res.json({
    message: 'User registered successfully',
    token: 'jwt_mock_token_skillforge_2026',
    user: { id: `usr_${Date.now()}`, name, email, role: 'Student' },
  });
});

// Courses API
app.get('/api/courses', (req, res) => {
  res.json({ success: true, count: 8, data: [] });
});

// Internships API
app.get('/api/internships', (req, res) => {
  res.json({ success: true, count: 6, data: [] });
});

// Free APIs Hub API
app.get('/api/apis', (req, res) => {
  res.json({ success: true, count: 6, data: [] });
});

// Coding API
app.post('/api/coding/run', (req, res) => {
  const { code, language, problemId } = req.body;
  // Simulate safe sandbox execution
  setTimeout(() => {
    res.json({
      success: true,
      status: 'Accepted',
      runtime: '34 ms',
      memory: '14.2 MB',
      passedCases: 3,
      totalCases: 3,
      output: 'All test cases passed cleanly!',
    });
  }, 400);
});

// AI Provider Proxy API Endpoint
app.post('/api/ai/generate', (req, res) => {
  const { provider, prompt, model } = req.body;
  res.json({
    provider: provider || 'local',
    model: model || 'gemini-1.5-flash',
    response: `AI Analysis & Feedback for: "${prompt.substring(0, 40)}..."\n\nKey Recommendations:\n1. Quantify achievements with percentage metrics.\n2. Add domain-specific technical keywords (React, FastAPI, Docker).\n3. Keep sentence structure concise and active.`,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 SkillForge REST API backend running on http://localhost:${PORT}`);
});
