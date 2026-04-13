import React, { useState, useEffect } from 'react';

const MistakesPage = ({ onNavigate }) => {
  const [mistakes, setMistakes] = useState([]);

  useEffect(() => {
    // Saqlangan xatolarni localStorage dan olish
    const savedMistakes = localStorage.getItem('mistakes');
    if (savedMistakes) {
      setMistakes(JSON.parse(savedMistakes));
    }
  }, []);

  if (mistakes.length === 0) {
    return (
      <div className="container">
        <div className="quiz-container" style={{ textAlign: 'center' }}>
          <h2>❌ Xatolarim</h2>
          <p style={{ fontSize: '1.1rem', marginTop: '2rem' }}>
            Hali xatolar yo'q! 🎉
          </p>
          <p style={{ color: '#64748b', marginTop: '1rem' }}>
            Imtihonlarni topshiryotganda xatolaringiz shu yerda ko'rinadi.
          </p>
          <button 
            className="btn" 
            onClick={() => onNavigate('/')}
            style={{ marginTop: '2rem' }}
          >
            Imtihonni Topshirish →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '2rem', color: '#1e40af' }}>❌ Xatolarim ({mistakes.length})</h2>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button 
          className="btn btn-secondary"
          onClick={() => {
            localStorage.removeItem('mistakes');
            setMistakes([]);
          }}
        >
          Barchasini O'chirish
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {mistakes.map((mistake, index) => (
          <div key={index} className="card">
            <h4>{mistake.question}</h4>
            <div style={{ marginTop: '1rem' }}>
              <p style={{ color: '#dc2626', marginBottom: '0.5rem' }}>
                ❌ Sizning javobingiz: <strong>{mistake.yourAnswer}</strong>
              </p>
              <p style={{ color: '#16a34a' }}>
                ✅ To'g'ri javob: <strong>{mistake.correctAnswer}</strong>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MistakesPage;
