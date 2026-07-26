import React, { useState } from 'react';
import './LoginBox.css';

export default function LoginBox() {
  // 1. Setup local state for form inputs and error tracking
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // 2. Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    setErrorMessage(''); // Reset errors

    // Simple validation
    if (!email || !password) {
      setErrorMessage('Please fill in all fields.');
      return;
    }

    // Mock API call payload
    const loginPayload = { email, password };
    console.log('Form Submitted successfully:', loginPayload);
    alert(`Logging in with: ${email}`);
    
    // Clear inputs after submission
    setEmail('');
    setPassword('');
  };

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p className="subtitle">Please enter your details to sign in</p>

        {/* Conditional rendering for errors */}
        {errorMessage && <div className="error-alert">{errorMessage}</div>}

        <div className="input-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        <button type="submit" className="login-button">
          Sign In
        </button>
      </form>
    </div>
  );
}
