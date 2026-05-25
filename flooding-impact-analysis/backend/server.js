const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/flood-impact', (req, res) => {
  const {
    floodDepth,
    affectedArea,
    cropValue,
    recoveryDays
  } = req.body;

  const depth = Number(floodDepth || 0);
  const area = Number(affectedArea || 0);
  const value = Number(cropValue || 0);
  const days = Number(recoveryDays || 0);

  let damagePercent = Math.min(100, Math.round((depth * 20) + (days * 0.5)));
  let estimatedLoss = Math.round(area * value * (damagePercent / 100));

  let riskLevel = 'Low';
  if (damagePercent >= 70) riskLevel = 'High';
  else if (damagePercent >= 40) riskLevel = 'Medium';

  res.json({
    damagePercent,
    estimatedLoss,
    riskLevel,
    suggestion: 'Improve drainage, use flood-resistant crops, maintain crop insurance, and monitor rainfall alerts.'
  });
});

app.listen(5000, () => {
  console.log('Flooding Impact backend running on http://localhost:5000');
});
