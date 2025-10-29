const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/chat', (req, res) => {
  res.render('chat', { title: 'Chatbot' });
});

router.post('/api/chat', async (req, res) => {
  const userMsg = req.body.message;
  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({ error: 'OPENAI_API_KEY not configured. Tambahkan di .env' });
  }
  try {
    const response = await axios.post('https://api.openai.com/v1/chat/completions', {
      model: "gpt-4o-mini",
      messages: [{ role: 'user', content: userMsg }],
      max_tokens: 500
    }, {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    });
    const aiText = response.data.choices?.[0]?.message?.content || 'Tidak ada respon';
    res.json({ reply: aiText });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'AI service error', details: err.response?.data || err.message });
  }
});

module.exports = router;