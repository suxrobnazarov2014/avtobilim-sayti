import React from 'react';
import { examStats } from '../data/questions';

const HomePage = ({ onNavigate }) => {
  return (
    <div>
      <section className="hero">
        <h1>🚗 AvtoBilim.uz</h1>
        <p>Imtihon topshirish endi oson va qiziqarli!</p>
        <p>O'zbekistondagi eng ilg'or haydovchilik nazariyasi platformasi</p>
      </section>

      <div className="container">
        <div className="stats">
          <div className="stat-card">
            <div className="stat-number">{examStats.totalUsers}+</div>
            <div className="stat-label">Faol Foydalanuvchi</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{examStats.totalQuestions}+</div>
            <div className="stat-label">Yangilangan Savollar</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{examStats.successRate}%</div>
            <div className="stat-label">Muvaffaqiyatli Natija</div>
          </div>
        </div>

        <h2 style={{ textAlign: 'center', margin: '3rem 0 2rem 0', fontSize: '1.8rem', color: '#1e40af' }}>
          Imtihon Rejimlarini Tanlang
        </h2>

        <div className="grid">
          <div className="card" onClick={() => onNavigate('/exam')}>
            <div className="card-icon">📋</div>
            <h3>Real Imtihon Rejimi</h3>
            <p>Davlat imtihonining to'liq analogi. Vaqt chegarasi, 20 ta savol va xatolar ustida ishlash.</p>
            <button className="btn">Boshlash →</button>
          </div>

          <div className="card" onClick={() => onNavigate('/marathon')}>
            <div className="card-icon">🏃</div>
            <h3>Marafon</h3>
            <p>24/7 To'xtovsiz bilim sinovi. Qachon xato qilguningizcha davom eting.</p>
            <button className="btn">Boshlash →</button>
          </div>

          <div className="card" onClick={() => onNavigate('/random')}>
            <div className="card-icon">🎲</div>
            <h3>Tasodifiy Mashqlar</h3>
            <p>50, 100 yoki 200 ta tasodifiy savolni yechib, o'zingizni tekshirib ko'ring.</p>
            <button className="btn">Boshlash →</button>
          </div>

          <div className="card" onClick={() => onNavigate('/lessons')}>
            <div className="card-icon">📚</div>
            <h3>Darslar</h3>
            <p>Yo'l belgilari, chorrahalar va qoidalarni bosqichma-bosqich o'rganing.</p>
            <button className="btn">O'rganing →</button>
          </div>

          <div className="card" onClick={() => onNavigate('/bilets')}>
            <div className="card-icon">🎫</div>
            <h3>Biletlar</h3>
            <p>60+ standart biletlar to'plami. Har bir biletni mukammal darajaga yetkazing.</p>
            <button className="btn">Biletni Tanlang →</button>
          </div>

          <div className="card" onClick={() => onNavigate('/mistakes')}>
            <div className="card-icon">❌</div>
            <h3>Xatolarim</h3>
            <p>Faqat siz qiynalgan savollar. Bilimingizdagi bo'shliqlarni to'ldiring.</p>
            <button className="btn">Qayta O'rganish →</button>
          </div>

          <div className="card" onClick={() => onNavigate('/stats')}>
            <div className="card-icon">📊</div>
            <h3>Statistikam</h3>
            <p>Sizning imtihon natijalaringiz va muvaffaqiyat nisbatini ko'ring.</p>
            <button className="btn">Ko'rish →</button>
          </div>
        </div>

        <section style={{ marginTop: '4rem', padding: '2rem', backgroundColor: 'white', borderRadius: '12px', textAlign: 'center' }}>
          <h2>Nima Uchun AvtoBilim.uz?</h2>
          <div className="grid" style={{ marginTop: '2rem' }}>
            <div>
              <h4 style={{ color: '#1e40af', marginBottom: '1rem' }}>✅ To'liq Va Yangilangan</h4>
              <p>Barcha savollar davlat imtihoniga mos keladi va doimiy yangilanadi.</p>
            </div>
            <div>
              <h4 style={{ color: '#1e40af', marginBottom: '1rem' }}>⚡ Tezkor Va Qulaylik</h4>
              <p>Istalgan vaqtda, istalgan joydan imtihonni topshiring.</p>
            </div>
            <div>
              <h4 style={{ color: '#1e40af', marginBottom: '1rem' }}>🎯 Natijali O'qish</h4>
              <p>Xatolaringizni tahlil qilib, ularni to'g'irlashga yordam beramiz.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
