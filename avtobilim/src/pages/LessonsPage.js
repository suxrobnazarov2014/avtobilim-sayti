import React, { useState } from 'react';
import { categories, examQuestions } from '../data/questions';

const LessonsPage = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const getCategoryQuestions = (categoryName) => {
    return examQuestions.filter(q => q.category === categoryName);
  };

  if (selectedQuestion) {
    const q = selectedQuestion;
    return (
      <div className="container">
        <button className="btn" onClick={() => setSelectedQuestion(null)} style={{ marginBottom: '1rem' }}>
          ← Orqaga
        </button>
        
        <div className="quiz-container">
          <h3>{q.category} - {q.question}</h3>
          {q.image && <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{q.image}</div>}
          
          <div className="options">
            {q.options.map((option, index) => (
              <label 
                key={index}
                className={`option ${option.correct ? 'correct' : ''}`}
                style={{ cursor: 'default' }}
              >
                <input type="radio" disabled checked={option.correct} />
                <span>{option.text}</span>
                {option.correct && <span style={{ marginLeft: 'auto' }}>✅ To'g'ri</span>}
              </label>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (selectedCategory) {
    const questions = getCategoryQuestions(selectedCategory);
    return (
      <div className="container">
        <button className="btn" onClick={() => setSelectedCategory(null)} style={{ marginBottom: '1rem' }}>
          ← Orqaga
        </button>
        
        <h2>{selectedCategory}</h2>
        <div style={{ marginTop: '2rem' }}>
          {questions.map(q => (
            <div 
              key={q.id}
              className="card"
              onClick={() => setSelectedQuestion(q)}
              style={{ cursor: 'pointer' }}
            >
              <h4>{q.question}</h4>
              <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                Qiyinchiligi: <strong>{q.difficulty}</strong>
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e40af' }}>📚 Darslar va Mavzular</h2>
      
      <div className="grid">
        {categories.map(cat => {
          const qCount = getCategoryQuestions(cat.name).length;
          return (
            <div 
              key={cat.id}
              className="card"
              onClick={() => setSelectedCategory(cat.name)}
            >
              <div className="card-icon">{cat.icon}</div>
              <h3>{cat.name}</h3>
              <p>{cat.description}</p>
              <p style={{ color: '#1e40af', fontWeight: 'bold', marginTop: '1rem' }}>
                {qCount} ta savol
              </p>
              <button className="btn">O'rganing →</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LessonsPage;
