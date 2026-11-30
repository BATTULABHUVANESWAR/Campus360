
import React, { useState } from 'react';
import { LockKeyhole, Mail, LogIn, UserPlus } from 'lucide-react';
import './Login.css';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

function Login({ onLogin, onRegister }) {
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Login failed');
      }

      localStorage.setItem('college360-token', data.token);
      onLogin(data.user);

    } catch (err) {
      setError(
        err instanceof TypeError
          ? 'Cannot connect to Campus 360 server. Please try again.'
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-logo">360</div>

        <h1>Campus 360</h1>

        <p className="login-subtitle">
          Your Campus Solutions Platform
        </p>

        {error && (
          <div className="login-error">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <label>
            <Mail size={16} /> Email Address
          </label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>
            <LockKeyhole size={16} /> Password
          </label>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            <LogIn size={17} />
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-register">
          <span>Don't have an account?</span>

          <button type="button" onClick={onRegister}>
            <UserPlus size={15} /> Register
          </button>
        </div>

        <p className="login-footer">
          Identify. Connect. Resolve.
        </p>

      </div>
    </div>
  );
}

export default Login;
