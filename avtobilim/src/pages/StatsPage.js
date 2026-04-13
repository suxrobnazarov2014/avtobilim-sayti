import React, { useState, useEffect } from 'react';

const StatsPage = ({ onNavigate }) => {
  const [userStats, setUserStats] = useState({
    totalExams: 0,
    passedExams: 0,
    averageScore: 0,
    bestScore: 0,
    totalTime: 0,
    correctAnswers: 0,
    totalQuestions: 0
  });

  useEffect(() => {
    // localStorage dan statistikani olish
    const savedStats = localStorage.getItem('userStats');
    if (savedStats) {
      setUserStats(JSON.parse(savedStats));
    }
  }, []);

  const successRate = userStats.totalExams > 0 
    ? Math.round((userStats.passedExams / userStats.totalExams) * 100) 
    : 0;

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e40af' }}>📊 Mening Statistikam</h2>
      
      <div className="stats">
        <div className="stat-card">
          <div className="stat-number">{userStats.totalExams}</div>
          <div className="stat-label">Jami Imtihonlar</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{userStats.passedExams}</div>
          <div className="stat-label">O'tkazilgan</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{successRate}%</div>
          <div className="stat-label">Muvaffaqiyat Nisbati</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{userStats.averageScore || 0}%</div>
          <div className="stat-label">O'rtacha Bali</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{userStats.bestScore || 0}%</div>
          <div className="stat-label">Eng Yuqori Bali</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{userStats.correctAnswers}</div>
          <div className="stat-label">To'g'ri Javoblar</div>
        </div>
      </div>

      <div style={{ marginTop: '2rem', padding: '2rem', backgroundColor: 'white', borderRadius: '12px' }}>
        <h3 style={{ color: '#1e40af', marginBottom: '1rem' }}>📈 Batafsil Ma'lumot</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <div>
            <h4 style={{ color: '#64748b', marginBottom: '0.5rem' }}>Jami Savollar Javob Berilgan</h4>
            <p style={{ fontSize: '1.8rem', color: '#1e40af', fontWeight: 'bold' }}>
              {userStats.totalQuestions}
            </p>
          </div>
          <div>
            <h4 style={{ color: '#64748b', marginBottom: '0.5rem' }}>To'g'ri Javoblar Foizi</h4>
            <p style={{ fontSize: '1.8rem', color: '#16a34a', fontWeight: 'bold' }}>
              {userStats.totalQuestions > 0 
                ? Math.round((userStats.correctAnswers / userStats.totalQuestions) * 100)
                : 0}%
            </p>
          </div>
          <div>
            <h4 style={{ color: '#64748b', marginBottom: '0.5rem' }}>Jami Imtihon Vaqti</h4>
            <p style={{ fontSize: '1.8rem', color: '#0891b2', fontWeight: 'bold' }}>
              {Math.floor(userStats.totalTime / 60)} m
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
