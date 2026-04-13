import React, { useState } from 'react';
import QuizComponent from '../components/QuizComponent';
import { examQuestions } from '../data/questions';

const MarathonPage = ({ onNavigate }) => {
  const [started, setStarted] = useState(false);

  const startMarathon = () => {
    setStarted(true);
  };

  if (!started) {
    return (
      <div className="container">
        <div className="quiz-container">
          <h2>🏃 Marafon Rejimi</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1rem' }}>
            Marafon rejimida siz to'xtovsiz bilim sinovi o'tkazasiz. Xato qilguningizcha davom eting!
          </p>
          <ul style={{ marginLeft: '2rem', marginTop: '1rem', lineHeight: '2' }}>
            <li>⏱️ Vaqt chegarasi: <strong>Yo'q</strong></li>
            <li>📝 Savollar soni: <strong>Cheksiz</strong></li>
            <li>❌ Tugash: <strong>Birinchi xato hangam</strong></li>
            <li>🎲 Savollar: <strong>Tasodifiy tanlangan</strong></li>
          </ul>
          
          <button 
            className="btn" 
            onClick={startMarathon}
            style={{ marginTop: '2rem', padding: '1rem 2rem', fontSize: '1.1rem' }}
          >
            Marafonda Ishtirok Etish →
          </button>
        </div>
      </div>
    );
  }

  const allQuestions = [...examQuestions].sort(() => Math.random() - 0.5);

  return (
    <div className="container">
      <QuizComponent 
        questions={allQuestions}
        title="Marafon Rejimi"
        onFinish={(results) => {
          onNavigate('/');
        }}
      />
    </div>
  );
};

export default MarathonPage;
