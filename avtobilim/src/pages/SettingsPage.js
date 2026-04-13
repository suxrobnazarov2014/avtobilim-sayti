import React, { useState } from 'react';

const SettingsPage = ({ onNavigate }) => {
  const [settings, setSettings] = useState({
    soundEnabled: localStorage.getItem('soundEnabled') !== 'false',
    darkMode: localStorage.getItem('darkMode') === 'true',
    timeLimit: localStorage.getItem('timeLimit') || '20'
  });

  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    localStorage.setItem(key, value);
  };

  const clearAllData = () => {
    if (window.confirm('Siz haqiqatdan ham barcha ma\'lumotlarni o\'chirib tashlamoqchisiz?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e40af' }}>⚙️ Sozlamalar</h2>
      
      <div className="quiz-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h3 style={{ marginBottom: '2rem' }}>🔧 Umumiy Sozlamalar</h3>

        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
          <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '1rem' }}>
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(e) => handleSettingChange('soundEnabled', e.target.checked)}
              style={{ marginRight: '1rem', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '1rem' }}>🔊 Ovozni Yoqish</span>
          </label>

          <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(e) => handleSettingChange('darkMode', e.target.checked)}
              style={{ marginRight: '1rem', width: '18px', height: '18px', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '1rem' }}>🌙 Qorong'i Rejim</span>
          </label>
        </div>

        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            ⏱️ Real Imtihon Vaqti (daqiqa)
          </label>
          <select
            value={settings.timeLimit}
            onChange={(e) => handleSettingChange('timeLimit', e.target.value)}
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '6px',
              border: '2px solid #e2e8f0',
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            <option value="15">15 daqiqa</option>
            <option value="20">20 daqiqa</option>
            <option value="30">30 daqiqa</option>
            <option value="45">45 daqiqa</option>
            <option value="60">60 daqiqa</option>
          </select>
        </div>

        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
          <h4 style={{ marginBottom: '1rem', color: '#1e40af' }}>📱 Platforma Haqida</h4>
          <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>Versiya: 1.0.0</p>
          <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>Yaratilgan: 2025 yil</p>
          <p style={{ color: '#64748b' }}>© 2025 AvtoBilim.uz</p>
        </div>

        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#fef2f2', borderRadius: '8px' }}>
          <h4 style={{ marginBottom: '1rem', color: '#dc2626' }}>⚠️ Xavfsizlik</h4>
          <button
            className="btn"
            onClick={clearAllData}
            style={{
              backgroundColor: '#dc2626',
              width: '100%',
              padding: '0.75rem'
            }}
          >
            Barcha Ma\'lumotlarni O\'chirish
          </button>
          <p style={{ color: '#64748b', marginTop: '1rem', fontSize: '0.9rem' }}>
            Bu amal qaytarilmaydi. Barcha statistika va xatolar o\'chilib ketadi.
          </p>
        </div>

        <div style={{ marginBottom: '2rem', padding: '1.5rem', backgroundColor: '#f8fafc', borderRadius: '8px' }}>
          <h4 style={{ marginBottom: '1rem', color: '#1e40af' }}>❓ Ijobiy Fikrlar</h4>
          <p style={{ color: '#64748b', marginBottom: '1rem' }}>
            Agar sizda sayt o'z-o'zini yaxshi qayta taomiga da ijobiy fikr yoki takliflar bo'lsa, iltimos ularni bizga yuboring.
          </p>
          <button 
            className="btn"
            onClick={() => alert('Feedback xizmati tez orada mavjud bo\'ladi!')}
          >
            Fikrni Jo\'natish ✉️
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
