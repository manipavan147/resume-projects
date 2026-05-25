const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/analyze-resume', async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    if (!resumeText || !jobDescription) {
      return res.status(400).json({ error: 'Resume text and job description are required' });
    }

    const mlResponse = await axios.post('http://localhost:8000/analyze', {
      resumeText,
      jobDescription
    });

    res.json(mlResponse.data);
  } catch (error) {
    res.status(500).json({ error: 'Resume analysis failed' });
  }
});

app.listen(5000, () => {
  console.log('AI Resume Analyzer backend running on http://localhost:5000');
});
