import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, Sparkles, AlertCircle } from 'lucide-react';
import { authAPI, setSession } from '../services/api';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await authAPI.login(username, password);
      setSession(user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-center animate-slide-up" style={{ minHeight: '80vh' }}>
      <div className="glass-panel" style={{ padding: '3rem', width: '100%', maxWidth: '420px', position: 'relative', overflow: 'hidden' }}>

        {/* Glow effect */}
        <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '150px', height: '150px', background: 'var(--accent-primary)', filter: 'blur(80px)', zIndex: 0, opacity: 0.5 }}></div>

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--accent-primary)', display: 'inline-flex', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <GraduationCap size={32} color="white" />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Welcome Back</h1>
          <p className="text-muted">Enter your credentials to access your results</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FCA5A5', position: 'relative', zIndex: 1 }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ position: 'relative', zIndex: 1 }}>
          <div className="form-group">
            <label className="label">Username</label>
            <input
              id="login-username"
              type="text"
              className="input-field"
              placeholder="e.g. sidhivinayak"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-6">
            <label className="label">Password</label>
            <input
              id="login-password"
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button id="login-submit" type="submit" className="btn-primary w-full" style={{ padding: '0.875rem' }} disabled={loading}>
            {loading ? 'Signing in...' : <><span>Sign In</span> <Sparkles size={18} /></>}
          </button>
        </form>

        <p className="text-center mt-8 text-muted" style={{ position: 'relative', zIndex: 1, fontSize: '0.875rem' }}>
          Don't have an account? <Link to="/register" className="text-accent" style={{ fontWeight: 600 }}>Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
