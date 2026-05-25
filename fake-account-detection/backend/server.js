const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/detect-account', async (req, res) => {
  try {
    const mlResponse = await axios.post('http://localhost:8001/predict', req.body);
    res.json(mlResponse.data);
  } catch (error) {
    res.status(500).json({ error: 'Fake account detection failed' });
  }
});

app.listen(5000, () => {
  console.log('Fake Account Detection backend running on http://localhost:5000');
});
