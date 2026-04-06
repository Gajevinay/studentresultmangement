import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar      from './components/Navbar';
import HomePage    from './pages/HomePage';
import Login       from './pages/Login';
import Register    from './pages/Register';
import Dashboard   from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import { getSession } from './services/api';
import './index.css';

/* ── Protected route helpers ─────────────────────────────────────────────── */
const RequireAuth = ({ children, role }) => {
  const user = getSession();
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) {
    // Redirect to appropriate dashboard
    return <Navigate to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} replace />;
  }
  return children;
};

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ flex: 1, padding: '1.5rem 1rem' }}>
        <Routes>
          {/* Public */}
          <Route path="/"         element={<HomePage />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Student only */}
          <Route path="/dashboard" element={
            <RequireAuth role="STUDENT">
              <Dashboard />
            </RequireAuth>
          } />

          {/* Admin only */}
          <Route path="/admin" element={
            <RequireAuth role="ADMIN">
              <AdminDashboard />
            </RequireAuth>
          } />

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
