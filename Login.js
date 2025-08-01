import React from 'react';
export default function Login() {
  return (
    <div className="card">
      <h2>Login</h2>
      <input type="text" placeholder="Enter your email" style={{padding:'8px',margin:'5px'}} />
      <input type="password" placeholder="Enter password" style={{padding:'8px',margin:'5px'}} />
      <button>Login</button>
    </div>
  );
}