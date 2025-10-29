const express = require('express');
const router = express.Router();
const { Configuration, OpenAIApi } = require('openai');
require('dotenv').config();

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

router.get('/', (req, res) => {
  res.render('chatbot');
});

router.post('/', async (req, res) => {
  const { message } = req.body;
  try {
    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: message }],
    });
    const reply = completion.data.choices[0].message.content;
    res.render('chatbot', { userMessage: message, botReply: reply });
  } catch (error) {
    console.error(error);
    res.render('chatbot', { userMessage: message, botReply: "Terjadi kesalahan pada AI." });
  }
});

module.exports = router;