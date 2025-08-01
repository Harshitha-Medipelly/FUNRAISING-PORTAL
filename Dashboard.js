import React from 'react';
export default function Dashboard({ user }) {
  return (
    <div className="card">
      <h2>Intern Dashboard</h2>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Referral Code:</strong> {user.referral}</p>
      <p><strong>Total Donations Raised:</strong> ₹{user.donations}</p>
      <h3>🎁 Rewards</h3>
      <ul>
        <li>🏅 Bronze Badge - 500+</li>
        <li>🥈 Silver Badge - 1000+</li>
        <li>🥇 Gold Badge - 1500+</li>
      </ul>
    </div>
  );
}