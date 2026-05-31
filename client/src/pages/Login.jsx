import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: 'demo@jobtrackr.io', password: 'demo123' });
  const [error, setError] = useState('');
  const { login, register, demoLogin, loading } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const res = isRegister
      ? await register(form.name, form.email, form.password)
      : await login(form.email, form.password);
    if (res.success) navigate('/dashboard');
    else setError(res.message);
  };

  const handleDemo = () => {
    demoLogin();
    navigate('/dashboard');
  };

  return (
    <div className="login-page">
      <div className="login-bg-orb orb1" />
      <div className="login-bg-orb orb2" />

      <div className="login-container">
        <div className="login-logo">
          <span className="logo-text">JOB</span>
          <span className="logo-accent">TRACKR</span>
        </div>
        <p className="login-tagline">Application Control Center</p>

        <div className="login-card">
          {/* Demo banner */}
          <div className="demo-banner">
            <div className="demo-banner-title">⚡ DEMO CREDENTIALS</div>
            <div className="demo-row"><span>Email:</span> demo@jobtrackr.io</div>
            <div className="demo-row"><span>Pass:</span> demo123</div>
          </div>

          <div className="tab-switcher">
            <button
              className={`tab-btn ${!isRegister ? 'active' : ''}`}
              onClick={() => setIsRegister(false)}
            >LOGIN</button>
            <button
              className={`tab-btn ${isRegister ? 'active' : ''}`}
              onClick={() => setIsRegister(true)}
            >REGISTER</button>
          </div>

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <div className="field-group">
                <label className="field-label">Full Name</label>
                <input
                  className="neon-input"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </div>
            )}
            <div className="field-group">
              <label className="field-label">Email Address</label>
              <input
                className="neon-input"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="demo@jobtrackr.io"
                required
              />
            </div>
            <div className="field-group">
              <label className="field-label">Password</label>
              <input
                className="neon-input"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
            </div>

            {error && <div className="error-msg">⚠ {error}</div>}

            <button className="neon-btn primary" type="submit" disabled={loading}>
              {loading ? '[ CONNECTING... ]' : isRegister ? '[ CREATE ACCOUNT ]' : '[ INITIALIZE SESSION ]'}
            </button>
          </form>

          <button className="neon-btn demo" onClick={handleDemo}>
            ⚡ QUICK DEMO ACCESS
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
