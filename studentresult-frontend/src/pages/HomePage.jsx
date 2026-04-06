import { Link } from 'react-router-dom';
import { GraduationCap, BarChart2, Users, ShieldCheck, ArrowRight, CheckCircle } from 'lucide-react';
import { getSession } from '../services/api';

const features = [
  { icon: <GraduationCap size={24} color="#6366F1" />, title: 'Student Portal', desc: 'Log in to view your subject-wise marks, percentage, grade, and performance charts instantly.' },
  { icon: <ShieldCheck   size={24} color="#EAB308" />, title: 'Admin Control', desc: 'Admins can add students, enter marks, update results, and delete records with ease.' },
  { icon: <BarChart2     size={24} color="#22C55E" />, title: 'Visual Analytics', desc: 'Interactive bar and radar charts give students a clear picture of their academic performance.' },
  { icon: <Users         size={24} color="#EC4899" />, title: 'Multi-User System', desc: 'Separate, secure logins for students and administrators with role-based dashboards.' },
];

const stats = [
  { value: 'A+', label: 'Grade System' },
  { value: '∞',  label: 'Subjects Supported' },
  { value: 'PDF', label: 'Export Results' },
  { value: '24/7', label: 'Always Available' },
];

const HomePage = () => {
  const user = getSession();

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="animate-slide-up" style={{ textAlign: 'center', padding: '5rem 1rem 4rem' }}>
        {/* Badge */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '999px', padding: '0.35rem 1rem', fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 600, marginBottom: '1.5rem', letterSpacing: '0.04em' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-primary)', display: 'inline-block' }} />
          Student Result Management System
        </div>

        <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, lineHeight: 1.15, marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
          Track Academic Results{' '}
          <span style={{ background: 'linear-gradient(135deg, #6366F1, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Effortlessly
          </span>
        </h1>

        <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', maxWidth: '560px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
          A modern platform for students to view their grades and for admins to manage
          marks, calculate percentages, and generate reports — all in one place.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          {user ? (
            <Link to={user.role === 'ADMIN' ? '/admin' : '/dashboard'} className="btn-primary" style={{ padding: '0.875rem 2rem', fontSize: '1rem' }}>
              Go to Dashboard <ArrowRight size={18} />
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn-primary" style={{ padding: '0.875rem 2rem', fontSize: '1rem' }}>
                Student Login <ArrowRight size={18} />
              </Link>
              <Link to="/register" className="btn-secondary" style={{ padding: '0.875rem 2rem', fontSize: '1rem' }}>
                Create Account
              </Link>
            </>
          )}
        </div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────────────────── */}
      <section className="glass-panel" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1px', marginBottom: '4rem', overflow: 'hidden' }}>
        {stats.map((s) => (
          <div key={s.label} style={{ padding: '1.75rem 1rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent-primary)', marginBottom: '0.25rem' }}>{s.value}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section style={{ marginBottom: '4rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>Everything you need</h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Built for real academic workflows</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {features.map((f) => (
            <div key={f.title} className="glass-panel" style={{ padding: '2rem 1.5rem', transition: 'transform 0.2s, box-shadow 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.4)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = ''; }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', display: 'inline-flex', padding: '0.75rem', borderRadius: '10px', marginBottom: '1rem' }}>
                {f.icon}
              </div>
              <h3 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ────────────────────────────────────────────────── */}
      <section className="glass-panel" style={{ padding: '3rem 2rem', marginBottom: '4rem' }}>
        <h2 style={{ textAlign: 'center', fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem' }}>How it works</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
          {[
            { step: '01', title: 'Admin adds student', desc: 'Register a student with roll number, name, and email.' },
            { step: '02', title: 'Marks are entered',   desc: 'Admin enters subject-wise scores for each student.' },
            { step: '03', title: 'Grades are computed', desc: 'Percentage and grade (A+ to F) are auto-calculated.' },
            { step: '04', title: 'Student views results', desc: 'Students log in to see results, charts, and export PDF.' },
          ].map(item => (
            <div key={item.step} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--accent-primary)', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)', borderRadius: '6px', padding: '0.25rem 0.5rem', whiteSpace: 'nowrap' }}>{item.step}</div>
              <div>
                <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{item.title}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────────────── */}
      <section style={{ textAlign: 'center', padding: '2rem 1rem 5rem' }}>
        <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(236,72,153,0.15))', border: '1px solid rgba(99,102,241,0.2)', borderRadius: '20px', padding: '3rem 2rem' }}>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>Ready to get started?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Create an account or sign in to access your results.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn-primary" style={{ padding: '0.875rem 2rem' }}>
              Get Started Free <ArrowRight size={16} />
            </Link>
            <Link to="/login" className="btn-secondary" style={{ padding: '0.875rem 2rem' }}>
              Sign In
            </Link>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
            {['No setup required', 'Auto grade calculation', 'PDF export'].map(t => (
              <span key={t} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                <CheckCircle size={14} color="#22C55E" /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
