import React, { useEffect, useState } from 'react';
import './index.css';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/user')
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  return (
    <div className="container">
      <h1>🌐 Fundraising Intern Portal</h1>
      <Login />
      {user && <Dashboard user={user} />}
      <Leaderboard />
    </div>
  );
}
export default App;