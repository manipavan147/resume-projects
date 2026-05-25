import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import axios from 'axios';
import './style.css';

function App() {
  const [username, set_username] = useState('');
  const [followers, set_followers] = useState('');
  const [following, set_following] = useState('');
  const [posts, set_posts] = useState('');
  const [profilePic, set_profilePic] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/detect-account', { username, followers, following, posts, profilePic });
      setResult(response.data);
    } catch (error) {
      setResult({ error: 'Backend not running or request failed' });
    }
    setLoading(false);
  };

  return (
    <div className="page">
      <div className="card">
        <h1>Fake Account Detection System</h1>
        <p className="subtitle">Detect whether a social media account is real or suspicious using account behavior signals.</p>

        <form onSubmit={handleSubmit}>

        <label>Username</label>
        <input
          type="text"
          value={username}
          onChange={(e) => set_username(e.target.value)}
          placeholder="Enter username"
        />


        <label>Followers</label>
        <input
          type="number"
          value={followers}
          onChange={(e) => set_followers(e.target.value)}
          placeholder="Enter followers"
        />


        <label>Following</label>
        <input
          type="number"
          value={following}
          onChange={(e) => set_following(e.target.value)}
          placeholder="Enter following"
        />


        <label>Posts</label>
        <input
          type="number"
          value={posts}
          onChange={(e) => set_posts(e.target.value)}
          placeholder="Enter posts"
        />


        <label>Profile Pic yes/no</label>
        <input
          type="text"
          value={profilePic}
          onChange={(e) => set_profilePic(e.target.value)}
          placeholder="Enter profile pic yes/no"
        />

          <button type="submit">{loading ? 'Processing...' : 'Analyze'}</button>
        </form>

        {result && (
          <div className="result">
            <h2>Result</h2>
            {result.error ? <p>{result.error}</p> : <>
              <p><b>Risk Score:</b> {result.riskScore}</p>
<p><b>Prediction:</b> {result.prediction}</p>
<p><b>Reason:</b> {result.reason}</p>
            </>}
          </div>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
