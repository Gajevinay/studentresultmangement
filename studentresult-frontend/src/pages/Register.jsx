import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Sparkles, AlertCircle, CheckCircle } from 'lucide-react';
import { authAPI } from '../services/api';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('STUDENT');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      await authAPI.register(username, password, role);
      setSuccess('Account created! Redirecting to login...');
      setTimeout(() => navigate('/login'), 1500);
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
        <div style={{ position: 'absolute', top: '100px', left: '-50px', width: '150px', height: '150px', background: 'var(--accent-hover)', filter: 'blur(80px)', zIndex: 0, opacity: 0.5 }}></div>

        <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ background: 'var(--accent-hover)', display: 'inline-flex', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
            <UserPlus size={32} color="white" />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Join EduResult</h1>
          <p className="text-muted">Create an account to manage your performance</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FCA5A5', position: 'relative', zIndex: 1 }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        {success && (
          <div style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#86EFAC', position: 'relative', zIndex: 1 }}>
            <CheckCircle size={16} /> {success}
          </div>
        )}

        <form onSubmit={handleRegister} style={{ position: 'relative', zIndex: 1 }}>
          <div className="form-group">
            <label className="label">Username</label>
            <input
              id="reg-username"
              type="text"
              className="input-field"
              placeholder="e.g. sidhivinayak"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="label">Password</label>
            <input
              id="reg-password"
              type="password"
              className="input-field"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group mb-6">
            <label className="label">Role</label>
            <select
              id="reg-role"
              className="input-field"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ cursor: 'pointer' }}
            >
              <option value="STUDENT">Student</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>

          <button id="reg-submit" type="submit" className="btn-primary w-full" style={{ padding: '0.875rem' }} disabled={loading}>
            {loading ? 'Creating account...' : <><span>Sign Up</span> <Sparkles size={18} /></>}
          </button>
        </form>

        <p className="text-center mt-8 text-muted" style={{ position: 'relative', zIndex: 1, fontSize: '0.875rem' }}>
          Already have an account? <Link to="/login" className="text-accent" style={{ fontWeight: 600 }}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
