import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from 'recharts';
import { BookOpen, Trophy, TrendingUp, Download, Search, AlertCircle, Loader2 } from 'lucide-react';
import { resultAPI, studentAPI, getSession } from '../services/api';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/* ── Grade badge colours ─────────────────────────────────────────────────── */
const gradeColor = (g) => {
  if (!g) return '#94A3B8';
  if (g === 'A+') return '#22C55E';
  if (g === 'A')  return '#86EFAC';
  if (g === 'B')  return '#60A5FA';
  if (g === 'C')  return '#EAB308';
  if (g === 'D')  return '#F97316';
  return '#EF4444';
};
const pctColor = (p) => p >= 80 ? '#22C55E' : p >= 60 ? '#EAB308' : '#EF4444';

const Dashboard = () => {
  const navigate   = useNavigate();
  const printRef   = useRef();
  const user       = getSession();

  const [results,  setResults]  = useState([]);
  const [student,  setStudent]  = useState(null);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState('');
  const [search,   setSearch]   = useState('');
  const [exporting, setExporting] = useState(false);

  /* ── Redirect if not logged in or not a STUDENT ─────────────────────── */
  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    if (user.role === 'ADMIN') { navigate('/admin'); return; }
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    setError('');
    try {
      const [res, stu] = await Promise.allSettled([
        resultAPI.getByUser(user.userId),
        studentAPI.getByUserId(user.userId),
      ]);
      if (res.status === 'fulfilled')    setResults(res.value);
      if (stu.status === 'fulfilled')    setStudent(stu.value);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  /* ── Stats ───────────────────────────────────────────────────────────── */
  const totalMarks   = results.reduce((a, r) => a + r.score, 0);
  const maxPossible  = results.reduce((a, r) => a + r.maxScore, 0);
  const overallPct   = maxPossible > 0 ? Math.round((totalMarks / maxPossible) * 100) : 0;
  const overallGrade = overallPct >= 90 ? 'A+' : overallPct >= 80 ? 'A' : overallPct >= 70 ? 'B' : overallPct >= 60 ? 'C' : overallPct >= 50 ? 'D' : results.length ? 'F' : '—';
  const topSubject   = results.length ? [...results].sort((a, b) => (b.score / b.maxScore) - (a.score / a.maxScore))[0] : null;

  const filtered = results.filter(r => r.subject.toLowerCase().includes(search.toLowerCase()));

  /* ── PDF Export ──────────────────────────────────────────────────────── */
  const exportPDF = async () => {
    setExporting(true);
    try {
      const canvas  = await html2canvas(printRef.current, { backgroundColor: '#0F172A', scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf     = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
      const pdfW    = pdf.internal.pageSize.getWidth();
      const pdfH    = (canvas.height * pdfW) / canvas.width;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfW, pdfH);
      pdf.save(`${user.username}_results.pdf`);
    } finally {
      setExporting(false);
    }
  };

  if (loading) return (
    <div className="flex-center" style={{ minHeight: '70vh', flexDirection: 'column', gap: '1rem' }}>
      <Loader2 size={40} color="var(--accent-primary)" style={{ animation: 'spin 1s linear infinite' }} />
      <p className="text-muted">Loading your results…</p>
    </div>
  );

  return (
    <div ref={printRef} style={{ maxWidth: '1050px', margin: '0 auto', padding: '0 1rem' }}>

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="animate-slide-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 800, marginBottom: '0.25rem' }}>My Results</h1>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>
            {student ? `${student.name} · Roll No: ${student.rollNumber} · ${student.className || ''}` : `Welcome, ${user.username}`}
          </p>
        </div>
        <button onClick={exportPDF} disabled={exporting || !results.length} className="btn-primary" style={{ fontSize: '0.875rem', padding: '0.6rem 1.25rem' }}>
          {exporting ? <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> : <Download size={15} />}
          Export PDF
        </button>
      </div>

      {error && (
        <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '0.875rem 1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FCA5A5' }}>
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {/* ── Stat Cards ─────────────────────────────────────────────────── */}
      <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <StatCard icon={<BookOpen size={24} color="#6366F1" />}  bg="rgba(99,102,241,0.1)"  label="Subjects"       value={results.length} />
        <StatCard icon={<TrendingUp size={24} color="#22C55E" />} bg="rgba(34,197,94,0.1)"  label="Overall %"      value={`${overallPct}%`} />
        <StatCard icon={<Trophy size={24} color="#EAB308" />}    bg="rgba(234,179,8,0.1)"   label="Overall Grade"  value={overallGrade} />
        <StatCard icon={<TrendingUp size={24} color="#EC4899" />} bg="rgba(236,72,153,0.1)" label="Total Marks"    value={`${totalMarks}/${maxPossible}`} />
      </div>

      {/* ── Charts ─────────────────────────────────────────────────────── */}
      {results.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          {/* Bar Chart */}
          <div className="glass-panel animate-slide-up" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.95rem' }}>Marks by Subject</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={results} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <YAxis tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <Tooltip contentStyle={{ background: '#1E293B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                <Bar dataKey="score" fill="#6366F1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Chart */}
          <div className="glass-panel animate-slide-up" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontWeight: 600, marginBottom: '1rem', fontSize: '0.95rem' }}>Performance Radar</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={results.map(r => ({ subject: r.subject, score: Math.round((r.score / r.maxScore) * 100) }))}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94A3B8', fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94A3B8', fontSize: 9 }} />
                <Radar dataKey="score" stroke="#6366F1" fill="#6366F1" fillOpacity={0.35} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* ── Search ─────────────────────────────────────────────────────── */}
      <div style={{ position: 'relative', marginBottom: '1rem' }}>
        <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
        <input
          type="text"
          className="input-field"
          placeholder="Search subject…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: '2.5rem', width: '100%' }}
        />
      </div>

      {/* ── Results Table ──────────────────────────────────────────────── */}
      <div className="glass-panel animate-slide-up" style={{ overflow: 'hidden', marginBottom: '2rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.03)' }}>
              {['Subject', 'Score', 'Percentage', 'Grade', 'Remarks'].map(h => (
                <th key={h} style={{ padding: '0.875rem 1.25rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <td style={{ padding: '1rem 1.25rem', fontWeight: 500 }}>{r.subject}</td>
                <td style={{ padding: '1rem 1.25rem' }}>{r.score} / {r.maxScore}</td>
                <td style={{ padding: '1rem 1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <div style={{ width: '80px', height: '5px', background: 'rgba(255,255,255,0.08)', borderRadius: '99px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${r.percentage || 0}%`, background: pctColor(r.percentage || 0), borderRadius: '99px' }} />
                    </div>
                    <span style={{ fontSize: '0.875rem', color: pctColor(r.percentage || 0), fontWeight: 600 }}>{r.percentage ?? '—'}%</span>
                  </div>
                </td>
                <td style={{ padding: '1rem 1.25rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '6px', background: `${gradeColor(r.grade)}22`, color: gradeColor(r.grade) }}>
                    {r.grade ?? '—'}
                  </span>
                </td>
                <td style={{ padding: '1rem 1.25rem', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{r.remarks || '—'}</td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="5" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                {results.length === 0 ? 'No results found. Ask your admin to enter your marks.' : 'No subjects match your search.'}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StatCard = ({ icon, bg, label, value }) => (
  <div className="glass-panel" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
    <div style={{ background: bg, padding: '0.75rem', borderRadius: '10px', display: 'flex' }}>{icon}</div>
    <div>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '0.2rem' }}>{label}</p>
      <p style={{ fontSize: '1.5rem', fontWeight: 800 }}>{value}</p>
    </div>
  </div>
);

export default Dashboard;
