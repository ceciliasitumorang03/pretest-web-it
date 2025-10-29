const express = require('express');
const app = express();
const mainRoute = require('./routes/main');
const path = require('path');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', mainRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);

const chatbotRoute = require('./routes/chatbot');
app.use('/chatbot', chatbotRoute);
});