import { useState, useEffect } from 'react';
import { Brain, Sparkles, AlertCircle, ArrowUpCircle } from 'lucide-react';

const AiInsights = () => {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState(null);

  const generateInsights = () => {
    setLoading(true);
    // Simulate AI Generation API Call
    setTimeout(() => {
      setInsight({
        summary: "Sidhivinayak, you are performing exceptionally well in logic-based subjects like Mathematics and Computer Science. Your ability to grasp complex technical concepts is apparent.",
        strengths: ["Problem-solving skills in Math", "Strong analytical thinking", "High consistency across science subjects"],
        improvements: ["Focus more heavily on theoretical concepts in Chemistry", "Consider practicing time management during exams to improve baseline scores"],
        score: 92
      });
      setLoading(false);
    }, 2000);
  };

  useEffect(() => {
    // Auto-generate on mount for demo
    generateInsights();
  }, []);

  return (
    <div className="animate-slide-up" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{ display: 'inline-flex', background: 'rgba(236, 72, 153, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1rem' }}>
          <Brain size={40} color="#F472B6" />
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>AI Performance Analysis</h1>
        <p className="text-muted" style={{ fontSize: '1.2rem' }}>Personalized intelligence based on your recent results</p>
      </div>

      {loading ? (
        <div className="glass-panel flex-center" style={{ padding: '4rem', flexDirection: 'column', gap: '1.5rem', border: '1px solid rgba(236, 72, 153, 0.3)' }}>
          <div style={{ 
            width: '60px', height: '60px', 
            borderRadius: '50%', 
            border: '4px solid rgba(236, 72, 153, 0.2)',
            borderTopColor: '#F472B6',
            animation: 'spin 1s linear infinite'
          }}></div>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          <p style={{ color: '#F472B6', fontWeight: 500, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={20} />
            Analyzing your academic records...
          </p>
        </div>
      ) : insight ? (
        <div className="animate-slide-up" style={{ display: 'grid', gap: '1.5rem' }}>
          
          <div className="glass-panel" style={{ padding: '2rem', border: '1px solid rgba(236, 72, 153, 0.2)', background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.7) 0%, rgba(236, 72, 153, 0.05) 100%)' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#F472B6' }}>
              <Sparkles size={24} /> AI Executive Summary
            </h2>
            <p style={{ fontSize: '1.1rem', lineHeight: 1.6, color: 'var(--text-primary)' }}>
              {insight.summary}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="glass-panel" style={{ padding: '1.5rem', border: '1px solid rgba(34, 197, 94, 0.2)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4ADE80' }}>
                <ArrowUpCircle size={20} /> Key Strengths
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
                {insight.strengths.map((str, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <div style={{ marginTop: '0.25rem', width: '6px', height: '6px', borderRadius: '50%', background: '#4ADE80' }}></div>
                    <span style={{ color: 'var(--text-secondary)' }}>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-panel" style={{ padding: '1.5rem', border: '1px solid rgba(234, 179, 8, 0.2)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#FBBF24' }}>
                <AlertCircle size={20} /> Areas for Improvement
              </h3>
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.75rem' }}>
                {insight.improvements.map((imp, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                    <div style={{ marginTop: '0.25rem', width: '6px', height: '6px', borderRadius: '50%', background: '#FBBF24' }}></div>
                    <span style={{ color: 'var(--text-secondary)' }}>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <button className="btn-secondary" onClick={generateInsights} style={{ justifySelf: 'center', marginTop: '1rem' }}>
            Regenerate Insights
          </button>
        </div>
      ) : null}
    </div>
  );
};

export default AiInsights;
