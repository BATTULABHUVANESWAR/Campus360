
import React, { useState } from 'react';
import { UserPlus } from 'lucide-react';
import './Register.css';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

function Register({ onBackToLogin }) {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'Student'
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage('');
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setMessage('Account created successfully! Please login.');

      setForm({
        username: '',
        email: '',
        password: '',
        role: 'Student'
      });

      setTimeout(() => {
        onBackToLogin();
      }, 1500);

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
    <div className="register-page">
      <div className="register-card">

        <div className="register-logo">360</div>

        <h1>Create Account</h1>

        <p className="register-subtitle">
          Join your campus community
        </p>

        {message && (
          <div className="register-success">{message}</div>
        )}

        {error && (
          <div className="register-error">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <label>Username</label>
          <input
            name="username"
            type="text"
            placeholder="Enter username"
            value={form.username}
            onChange={handleChange}
            required
            minLength={3}
          />

          <label>Email Address</label>
          <input
            name="email"
            type="email"
            placeholder="Enter email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            placeholder="Minimum 8 characters"
            value={form.password}
            onChange={handleChange}
            required
            minLength={8}
          />

          <label>Select Role</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="Student">Student</option>
            <option value="Faculty">Faculty</option>
            <option value="Maintenance">Maintenance</option>
          </select>

          <button type="submit" disabled={loading}>
            <UserPlus size={17} />
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <p className="register-login">
          Already have an account?{' '}
          <button type="button" onClick={onBackToLogin}>
            Login
          </button>
        </p>

        <p className="register-footer">
          Identify. Connect. Resolve.
        </p>

      </div>
    </div>
  );
}

export default Register;
