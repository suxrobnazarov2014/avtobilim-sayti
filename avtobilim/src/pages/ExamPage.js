import React, { useState } from 'react';
import QuizComponent from '../components/QuizComponent';
import { examQuestions } from '../data/questions';

const ExamPage = ({ onNavigate }) => {
  const [started, setStarted] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);

  const startExam = () => {
    // Real imtihon: 20 ta tasodifiy savol
    const shuffled = [...examQuestions]
      .sort(() => Math.random() - 0.5)
      .slice(0, 20);
    setQuizQuestions(shuffled);
    setStarted(true);
  };

  if (!started) {
    return (
      <div className="container">
        <div className="quiz-container">
          <h2>📋 Real Imtihon Rejimi</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1rem' }}>
            Bu rejimda siz haqiqiy davlat imtihoniga o'xshash imtihon topshirasiz. 
            Shartlar:
          </p>
          <ul style={{ marginLeft: '2rem', marginTop: '1rem', lineHeight: '2' }}>
            <li>⏱️ Vaqt chegarasi: <strong>20 daqiqa</strong></li>
            <li>📝 Savollar soni: <strong>20 ta</strong></li>
            <li>✅ O'tish bali: <strong>80%</strong></li>
            <li>🎲 Savollar: <strong>Tasodifiy tanlangan</strong></li>
          </ul>
          
          <button 
            className="btn" 
            onClick={startExam}
            style={{ marginTop: '2rem', padding: '1rem 2rem', fontSize: '1.1rem' }}
          >
            Imtihonni Boshlash →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <QuizComponent 
        questions={quizQuestions}
        title="Real Imtihon Rejimi"
        timeLimit={1200} // 20 daqiqa
        onFinish={(results) => {
          onNavigate('/');
        }}
      />
    </div>
  );
};

export default ExamPage;
