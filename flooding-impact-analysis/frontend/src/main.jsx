import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import './style.css';

function App() {
  const [floodDepth, set_floodDepth] = useState('');
  const [affectedArea, set_affectedArea] = useState('');
  const [cropValue, set_cropValue] = useState('');
  const [recoveryDays, set_recoveryDays] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/flood-impact', { floodDepth, affectedArea, cropValue, recoveryDays });
      setResult(response.data);
    } catch (error) {
      setResult({ error: 'Backend not running or request failed' });
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Flooding Impact Analysis</h1>
        <p className="subtitle">Estimate agriculture crop damage and economic loss caused by flooding.</p>

        <form onSubmit={handleSubmit}>

        <label>Flood Depth in meters</label>
        <input
          type="number"
          value={floodDepth}
          onChange={(e) => set_floodDepth(e.target.value)}
          placeholder="Enter flood depth in meters"
        />


        <label>Affected Area in acres</label>
        <input
          type="number"
          value={affectedArea}
          onChange={(e) => set_affectedArea(e.target.value)}
          placeholder="Enter affected area in acres"
        />


        <label>Crop Value per acre</label>
        <input
          type="number"
          value={cropValue}
          onChange={(e) => set_cropValue(e.target.value)}
          placeholder="Enter crop value per acre"
        />


        <label>Recovery Days</label>
        <input
          type="number"
          value={recoveryDays}
          onChange={(e) => set_recoveryDays(e.target.value)}
          placeholder="Enter recovery days"
        />

          <button type="submit">{loading ? 'Processing...' : 'Analyze'}</button>
        </form>

        {result && (
          <div className="result">
            <h2>Result</h2>
            {result.error ? <p>{result.error}</p> : <>
              <p><b>Damage Percent:</b> {result.damagePercent}</p>
<p><b>Estimated Loss:</b> {result.estimatedLoss}</p>
<p><b>Risk Level:</b> {result.riskLevel}</p>
<p><b>Suggestion:</b> {result.suggestion}</p>
            </>}
          </div>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
