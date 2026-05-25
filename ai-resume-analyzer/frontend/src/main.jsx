import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import './style.css';

function App() {
  const [resumeText, set_resumeText] = useState('');
  const [jobDescription, set_jobDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/analyze-resume', { resumeText, jobDescription });
      setResult(response.data);
    } catch (error) {
      setResult({ error: 'Backend not running or request failed' });
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="card">
        <h1>AI Resume Analyzer</h1>
        <p className="subtitle">Analyze resume text against a job description and get ATS score, missing skills, and improvement suggestions.</p>

        <form onSubmit={handleSubmit}>

        <label>Resume Text</label>
        <input
          type="text"
          value={resumeText}
          onChange={(e) => set_resumeText(e.target.value)}
          placeholder="Enter resume text"
        />


        <label>Job Description</label>
        <input
          type="text"
          value={jobDescription}
          onChange={(e) => set_jobDescription(e.target.value)}
          placeholder="Enter job description"
        />

          <button type="submit">{loading ? 'Processing...' : 'Analyze'}</button>
        </form>

        {result && (
          <div className="result">
            <h2>Result</h2>
            {result.error ? <p>{result.error}</p> : <>
              <p><b>ATS Score:</b> {result.atsScore}</p>
<p><b>Matched Skills:</b> {result.matchedSkills}</p>
<p><b>Missing Skills:</b> {result.missingSkills}</p>
<p><b>Suggestions:</b> {result.suggestions}</p>
            </>}
          </div>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
