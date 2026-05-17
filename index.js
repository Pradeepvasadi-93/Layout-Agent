const express = require('express');
const cors = require('cors');
require('dotenv').config();
const chatRoute = require('./src/routes/chat.js');


const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.use('/api/chat', chatRoute);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
