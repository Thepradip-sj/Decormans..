require('dotenv').config();
const path = require('path');
const express = require('express');
const contactRoutes = require('./src/routes/contact.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/contact', contactRoutes);

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
