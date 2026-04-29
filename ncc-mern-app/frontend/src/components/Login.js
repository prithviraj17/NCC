import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            // Using the original login endpoint
            const response = await fetch('/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (data.success) {
                window.location.href = '/admin'; // Redirect to admin page
            } else {
                setError(data.error || 'Login failed');
            }
        } catch (err) {
            setError('Network error. Please try again.');
            console.error('Login error:', err);
        }
    };

    // Handle Google OAuth login
    const handleGoogleLogin = () => {
        // Redirect to Google OAuth
        window.location.href = '/api/auth/google';
    };

    return (
        <div className="login-container">
            <div className="login-header">
                <h1>Admin Login</h1>
                <p>GCT NCC Management System</p>
            </div>

            {error && (
                <div className="error-message" style={{
                    backgroundColor: '#ffebee',
                    color: '#c62828',
                    padding: '0.8rem',
                    borderRadius: '5px',
                    marginBottom: '1rem',
                    display: 'block'
                }}>
                    {error}
                </div>
            )}

            <div style={{ marginBottom: '1rem' }}>
                <button
                    onClick={handleGoogleLogin}
                    className="btn"
                    style={{
                        width: '100%',
                        padding: '0.8rem',
                        backgroundColor: '#4285F4',
                        color: 'white',
                        border: 'none',
                        borderRadius: '5px',
                        fontSize: '1rem',
                        cursor: 'pointer',
                        transition: 'background 0.3s',
                        marginBottom: '1rem'
                    }}
                >
                    Sign in with Google
                </button>
                <p style={{ textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
                    Note: Only @gct.ac.in email addresses are allowed
                </p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        id="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '0.8rem',
                            border: '2px solid #ddd',
                            borderRadius: '5px',
                            fontSize: '1rem',
                            transition: 'border-color 0.3s'
                        }}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '0.8rem',
                            border: '2px solid #ddd',
                            borderRadius: '5px',
                            fontSize: '1rem',
                            transition: 'border-color 0.3s'
                        }}
                    />
                </div>

                <button type="submit" className="btn">
                    Login
                </button>
            </form>

            <div className="back-link" style={{ textAlign: 'center', marginTop: '1rem' }}>
                <a href="/" style={{ color: '#4682B4', textDecoration: 'none' }}>← Back to Main Site</a>
            </div>
        </div>
    );
};

export default Login;