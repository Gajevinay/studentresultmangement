import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, Plus, Trash2, Pencil, X, Check, Search,
  BookOpen, BarChart2, AlertCircle, Loader2, ChevronDown, ChevronUp,
} from 'lucide-react';
import { studentAPI, resultAPI, getSession } from '../services/api';

/* ─── helpers ─────────────────────────────────────────────────────────────── */
const gradeColor = (g) => {
  if (!g) return '#94A3B8';
  if (g === 'A+') return '#22C55E';
  if (g === 'A')  return '#86EFAC';
  if (g === 'B')  return '#60A5FA';
  if (g === 'C')  return '#EAB308';
  if (g === 'D')  return '#F97316';
  return '#EF4444';
};

const emptyStudent = { name: '', rollNumber: '', email: '', className: '', userId: '' };
const emptyResult  = { subject: '', score: '', maxScore: '100', remarks: '' };

/* ─── Component ────────────────────────────────────────────────────────────── */
const AdminDashboard = () => {
  const navigate = useNavigate();
  const user     = getSession();

  const [students,      setStudents]      = useState([]);
  const [allResults,    setAllResults]    = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState('');
  const [search,        setSearch]        = useState('');

  // Modals
  const [showAddStudent,  setShowAddStudent]  = useState(false);
  const [showAddResult,   setShowAddResult]   = useState(false);
  const [editingStudent,  setEditingStudent]  = useState(null); // Student object
  const [editingResult,   setEditingResult]   = useState(null); // Result object

  // Forms
  const [studentForm,  setStudentForm]  = useState(emptyStudent);
  const [resultForm,   setResultForm]   = useState(emptyResult);
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [saving,       setSaving]       = useState(false);
  const [formError,    setFormError]    = useState('');

  // Expanded student rows
  const [expanded, setExpanded] = useState({});

  /* ── Guard ─────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    if (user.role !== 'ADMIN') { navigate('/dashboard'); return; }
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    setError('');
    try {
      const [stu, res] = await Promise.all([studentAPI.getAll(), resultAPI.getAll()]);
      setStudents(stu);
      setAllResults(res);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  /* ── Student CRUD ──────────────────────────────────────────────────── */
  const saveStudent = async (e) => {
    e.preventDefault();
    setSaving(true); setFormError('');
    try {
      const payload = { ...studentForm };
      if (!payload.userId) delete payload.userId;
      if (editingStudent) {
        const updated = await studentAPI.update(editingStudent.id, payload);
        setStudents(s => s.map(x => x.id === updated.id ? updated : x));
      } else {
        const added = await studentAPI.add(payload);
        setStudents(s => [...s, added]);
      }
      closeStudentModal();
    } catch (e) {
      setFormError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteStudent = async (id) => {
    if (!confirm('Delete this student and all their results?')) return;
    try {
      await studentAPI.delete(id);
      setStudents(s => s.filter(x => x.id !== id));
      setAllResults(r => r.filter(x => {
        const stu = students.find(s => s.id === id);
        return !(stu && x.userId === stu.userId);
      }));
    } catch (e) { setError(e.message); }
  };

  const openEditStudent = (stu) => {
    setEditingStudent(stu);
    setStudentForm({ name: stu.name, rollNumber: stu.rollNumber, email: stu.email, className: stu.className || '', userId: stu.userId || '' });
    setShowAddStudent(true);
  };

  const closeStudentModal = () => {
    setShowAddStudent(false);
    setEditingStudent(null);
    setStudentForm(emptyStudent);
    setFormError('');
  };

  /* ── Result CRUD ───────────────────────────────────────────────────── */
  const saveResult = async (e) => {
    e.preventDefault();
    setSaving(true); setFormError('');
    try {
      const payload = {
        userId: Number(selectedStudentId),
        subject: resultForm.subject,
        score: Number(resultForm.score),
        maxScore: Number(resultForm.maxScore),
        remarks: resultForm.remarks,
      };
      if (editingResult) {
        const updated = await resultAPI.update(editingResult.id, payload);
        setAllResults(r => r.map(x => x.id === updated.id ? updated : x));
      } else {
        const added = await resultAPI.add(payload);
        setAllResults(r => [...r, added]);
      }
      closeResultModal();
    } catch (e) {
      setFormError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteResult = async (id) => {
    if (!confirm('Delete this result?')) return;
    try {
      await resultAPI.delete(id);
      setAllResults(r => r.filter(x => x.id !== id));
    } catch (e) { setError(e.message); }
  };

  const openEditResult = (res) => {
    setEditingResult(res);
    setSelectedStudentId(String(res.userId));
    setResultForm({ subject: res.subject, score: String(res.score), maxScore: String(res.maxScore), remarks: res.remarks || '' });
    setShowAddResult(true);
  };

  const closeResultModal = () => {
    setShowAddResult(false);
    setEditingResult(null);
    setResultForm(emptyResult);
    setSelectedStudentId('');
    setFormError('');
  };

  /* ── Helpers ───────────────────────────────────────────────────────── */
  const getStudentResults = (stu) => allResults.filter(r => r.userId === stu.userId);
  const filteredStudents  = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.rollNumber.toLowerCase().includes(search.toLowerCase()) ||
    (s.email || '').toLowerCase().includes(search.toLowerCase())
  );

  const totalStudents = students.length;
  const totalResults  = allResults.length;
  const avgOverall    = allResults.length
    ? Math.round(allResults.reduce((a, r) => a + (r.percentage ?? 0), 0) / allResults.length)
    : 0;

  if (loading) return (
    <div className="flex-center" style={{ minHeight: '70vh', flexDirection: 'column', gap: '1rem' }}>
      <Loader2 size={40} color="var(--accent-primary)" style={{ animation: 'spin 1s linear infinite' }} />
      <p className="text-muted">Loading data…</p>
    </div>
  );

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1rem 3rem' }}>

      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div className="animate-slide-up" style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', margin: '2rem 0 1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 800, marginBottom: '0.25rem' }}>Admin Dashboard</h1>
          <p className="text-muted" style={{ fontSize: '0.9rem' }}>Manage students and their academic results</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <button onClick={() => setShowAddStudent(true)} className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.6rem 1rem' }}>
            <Plus size={15} /> Add Student
          </button>
          <button onClick={() => setShowAddResult(true)} className="btn-primary" style={{ fontSize: '0.875rem', padding: '0.6rem 1rem' }}>
            <BookOpen size={15} /> Add Result
          </button>
        </div>
      </div>

      {error && (
        <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '0.875rem 1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FCA5A5' }}>
          <AlertCircle size={16} /> {error}
        </div>
      )}

      {/* ── Stats ──────────────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <StatCard icon={<Users size={22} color="#6366F1" />}    bg="rgba(99,102,241,0.1)"  label="Total Students" value={totalStudents} />
        <StatCard icon={<BookOpen size={22} color="#22C55E" />}  bg="rgba(34,197,94,0.1)"   label="Total Results"  value={totalResults} />
        <StatCard icon={<BarChart2 size={22} color="#EAB308" />} bg="rgba(234,179,8,0.1)"   label="Avg Overall %"  value={`${avgOverall}%`} />
      </div>

      {/* ── Search ─────────────────────────────────────────────────────── */}
      <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
        <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
        <input type="text" className="input-field" placeholder="Search by name, roll number or email…"
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: '2.5rem', width: '100%' }} />
      </div>

      {/* ── Students Table ─────────────────────────────────────────────── */}
      <div className="glass-panel animate-slide-up" style={{ overflow: 'hidden', marginBottom: '2rem' }}>
        <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--glass-border)', fontWeight: 700, fontSize: '0.9rem' }}>
          Students ({filteredStudents.length})
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)' }}>
              {['Roll No', 'Name', 'Email', 'Class', 'Results', 'Actions'].map(h => (
                <th key={h} style={{ padding: '0.75rem 1.25rem', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(stu => {
              const stuResults = getStudentResults(stu);
              const isOpen = expanded[stu.id];
              return [
                <tr key={stu.id} style={{ borderBottom: isOpen ? 'none' : '1px solid var(--glass-border)', transition: 'background 0.15s' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '1rem 1.25rem', fontWeight: 600, color: 'var(--accent-primary)' }}>{stu.rollNumber}</td>
                  <td style={{ padding: '1rem 1.25rem', fontWeight: 500 }}>{stu.name}</td>
                  <td style={{ padding: '1rem 1.25rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{stu.email}</td>
                  <td style={{ padding: '1rem 1.25rem', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{stu.className || '—'}</td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <button onClick={() => setExpanded(p => ({ ...p, [stu.id]: !p[stu.id] }))}
                      style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', fontWeight: 600 }}>
                      {stuResults.length} {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </td>
                  <td style={{ padding: '1rem 1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <IconBtn icon={<Pencil size={14} />} color="#60A5FA" title="Edit" onClick={() => openEditStudent(stu)} />
                      <IconBtn icon={<Trash2 size={14} />} color="#EF4444" title="Delete" onClick={() => deleteStudent(stu.id)} />
                    </div>
                  </td>
                </tr>,
                isOpen && (
                  <tr key={`${stu.id}-results`} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                    <td colSpan="6" style={{ padding: '0 1.25rem 1rem 2.5rem', background: 'rgba(0,0,0,0.15)' }}>
                      {stuResults.length === 0
                        ? <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', padding: '0.75rem 0' }}>No results yet.</p>
                        : (
                          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.5rem' }}>
                            <thead>
                              <tr>
                                {['Subject', 'Score', '%', 'Grade', 'Remarks', ''].map(h => (
                                  <th key={h} style={{ padding: '0.4rem 0.75rem', fontSize: '0.7rem', color: 'var(--text-secondary)', textAlign: 'left', fontWeight: 600 }}>{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {stuResults.map(r => (
                                <tr key={r.id}>
                                  <td style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}>{r.subject}</td>
                                  <td style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}>{r.score}/{r.maxScore}</td>
                                  <td style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}>{r.percentage ?? '—'}%</td>
                                  <td style={{ padding: '0.4rem 0.75rem' }}>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 700, padding: '0.15rem 0.5rem', borderRadius: '4px', background: `${gradeColor(r.grade)}22`, color: gradeColor(r.grade) }}>{r.grade ?? '—'}</span>
                                  </td>
                                  <td style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{r.remarks || '—'}</td>
                                  <td style={{ padding: '0.4rem 0.75rem' }}>
                                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                                      <IconBtn icon={<Pencil size={12} />} color="#60A5FA" title="Edit result" onClick={() => openEditResult(r)} />
                                      <IconBtn icon={<Trash2 size={12} />} color="#EF4444" title="Delete result" onClick={() => deleteResult(r.id)} />
                                    </div>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        )}
                    </td>
                  </tr>
                )
              ];
            })}
            {filteredStudents.length === 0 && (
              <tr><td colSpan="6" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                {students.length === 0 ? 'No students yet. Add one using the button above.' : 'No students match your search.'}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ────────────────────── MODALS ────────────────────────────────── */}
      {/* Add/Edit Student Modal */}
      {showAddStudent && (
        <Modal title={editingStudent ? 'Edit Student' : 'Add New Student'} onClose={closeStudentModal}>
          <form onSubmit={saveStudent}>
            {formError && <ErrBox msg={formError} />}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <FormField label="Full Name" required>
                <input type="text" className="input-field" placeholder="e.g. John Doe" required
                  value={studentForm.name} onChange={e => setStudentForm(f => ({ ...f, name: e.target.value }))} />
              </FormField>
              <FormField label="Roll Number" required>
                <input type="text" className="input-field" placeholder="e.g. CS2024001" required
                  value={studentForm.rollNumber} onChange={e => setStudentForm(f => ({ ...f, rollNumber: e.target.value }))} />
              </FormField>
              <FormField label="Email" required>
                <input type="email" className="input-field" placeholder="student@email.com" required
                  value={studentForm.email} onChange={e => setStudentForm(f => ({ ...f, email: e.target.value }))} />
              </FormField>
              <FormField label="Class / Batch">
                <input type="text" className="input-field" placeholder="e.g. 12th Science"
                  value={studentForm.className} onChange={e => setStudentForm(f => ({ ...f, className: e.target.value }))} />
              </FormField>
              <FormField label="Linked User ID (optional)">
                <input type="number" className="input-field" placeholder="Leave blank if none"
                  value={studentForm.userId} onChange={e => setStudentForm(f => ({ ...f, userId: e.target.value }))} />
              </FormField>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button type="button" className="btn-secondary" onClick={closeStudentModal}>Cancel</button>
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={15} />}
                {editingStudent ? 'Update' : 'Add Student'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Add/Edit Result Modal */}
      {showAddResult && (
        <Modal title={editingResult ? 'Edit Result' : 'Add New Result'} onClose={closeResultModal}>
          <form onSubmit={saveResult}>
            {formError && <ErrBox msg={formError} />}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <FormField label="Student" required style={{ gridColumn: '1 / -1' }}>
                <select className="input-field" required value={selectedStudentId}
                  onChange={e => setSelectedStudentId(e.target.value)} style={{ cursor: 'pointer' }}>
                  <option value="">— Select student —</option>
                  {students.map(s => (
                    <option key={s.id} value={s.userId ?? s.id}>
                      {s.name} ({s.rollNumber})
                    </option>
                  ))}
                </select>
              </FormField>
              <FormField label="Subject" required>
                <input type="text" className="input-field" placeholder="e.g. Mathematics" required
                  value={resultForm.subject} onChange={e => setResultForm(f => ({ ...f, subject: e.target.value }))} />
              </FormField>
              <FormField label="Max Score" required>
                <input type="number" className="input-field" min="1" required
                  value={resultForm.maxScore} onChange={e => setResultForm(f => ({ ...f, maxScore: e.target.value }))} />
              </FormField>
              <FormField label="Score Obtained" required>
                <input type="number" className="input-field" min="0" required
                  value={resultForm.score} onChange={e => setResultForm(f => ({ ...f, score: e.target.value }))} />
              </FormField>
              <FormField label="Remarks">
                <input type="text" className="input-field" placeholder="e.g. Excellent"
                  value={resultForm.remarks} onChange={e => setResultForm(f => ({ ...f, remarks: e.target.value }))} />
              </FormField>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
              <button type="button" className="btn-secondary" onClick={closeResultModal}>Cancel</button>
              <button type="submit" className="btn-primary" disabled={saving}>
                {saving ? <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} /> : <Check size={15} />}
                {editingResult ? 'Update' : 'Add Result'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

/* ─── Reusable sub-components ──────────────────────────────────────────────── */
const StatCard = ({ icon, bg, label, value }) => (
  <div className="glass-panel" style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
    <div style={{ background: bg, padding: '0.75rem', borderRadius: '10px', display: 'flex' }}>{icon}</div>
    <div>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '0.2rem' }}>{label}</p>
      <p style={{ fontSize: '1.5rem', fontWeight: 800 }}>{value}</p>
    </div>
  </div>
);

const Modal = ({ title, children, onClose }) => (
  <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
    <div className="glass-panel animate-slide-up" style={{ width: '100%', maxWidth: '560px', padding: '2rem', position: 'relative', maxHeight: '90vh', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2 style={{ fontWeight: 700, fontSize: '1.1rem' }}>{title}</h2>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', padding: '0.25rem' }}><X size={18} /></button>
      </div>
      {children}
    </div>
  </div>
);

const FormField = ({ label, required, children, style }) => (
  <div className="form-group" style={{ marginBottom: 0, ...style }}>
    <label className="label">{label}{required && <span style={{ color: '#EF4444' }}> *</span>}</label>
    {children}
  </div>
);

const IconBtn = ({ icon, color, title, onClick }) => (
  <button title={title} onClick={onClick}
    style={{ background: 'none', border: `1px solid ${color}33`, borderRadius: '6px', padding: '0.3rem', cursor: 'pointer', color, display: 'flex', alignItems: 'center', transition: 'all 0.15s' }}
    onMouseEnter={e => { e.currentTarget.style.background = `${color}22`; }}
    onMouseLeave={e => { e.currentTarget.style.background = 'none'; }}>
    {icon}
  </button>
);

const ErrBox = ({ msg }) => (
  <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', padding: '0.75rem 1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FCA5A5', fontSize: '0.875rem' }}>
    <AlertCircle size={15} /> {msg}
  </div>
);

export default AdminDashboard;
