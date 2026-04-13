import React, { useState } from 'react';
import QuizComponent from '../components/QuizComponent';
import { examQuestions } from '../data/questions';

const RandomPage = ({ onNavigate }) => {
  const [started, setStarted] = useState(false);
  const [questionCount, setQuestionCount] = useState(50);
  const [quizQuestions, setQuizQuestions] = useState([]);

  const startQuiz = (count) => {
    setQuestionCount(count);
    const shuffled = [...examQuestions]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(count, examQuestions.length));
    setQuizQuestions(shuffled);
    setStarted(true);
  };

  if (!started) {
    return (
      <div className="container">
        <div className="quiz-container">
          <h2>🎲 Tasodifiy Mashqlar</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginTop: '1rem' }}>
            Siz qancha savolni yechmoqchisiz?
          </p>
          
          <div className="grid" style={{ marginTop: '2rem', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
            <button 
              className="btn"
              onClick={() => startQuiz(50)}
              style={{ padding: '2rem 1rem', fontSize: '1.1rem' }}
            >
              📝 50 Savol
            </button>
            <button 
              className="btn"
              onClick={() => startQuiz(100)}
              style={{ padding: '2rem 1rem', fontSize: '1.1rem' }}
            >
              📚 100 Savol
            </button>
            <button 
              className="btn"
              onClick={() => startQuiz(200)}
              style={{ padding: '2rem 1rem', fontSize: '1.1rem' }}
            >
              🎓 200 Savol
            </button>
            <button 
              className="btn"
              onClick={() => startQuiz(examQuestions.length)}
              style={{ padding: '2rem 1rem', fontSize: '1.1rem' }}
            >
              ∞ Barchasi ({examQuestions.length})
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <QuizComponent 
        questions={quizQuestions}
        title={`${questionCount} ta Tasodifiy Savol`}
        onFinish={(results) => {
          onNavigate('/');
        }}
      />
    </div>
  );
};

export default RandomPage;
