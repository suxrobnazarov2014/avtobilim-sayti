import React, { useState, useEffect } from 'react';

const QuizComponent = ({ 
  questions, 
  title, 
  timeLimit = null, 
  onFinish 
}) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [time, setTime] = useState(timeLimit);
  const [results, setResults] = useState(null);

  // Timer
  useEffect(() => {
    if (!timeLimit || showResults) return;
    
    if (time === 0) {
      handleFinish();
      return;
    }

    const timer = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(timer);
  }, [time, timeLimit, showResults]);

  const handleAnswer = (questionId, optionIndex) => {
    setAnswers({
      ...answers,
      [questionId]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleFinish = () => {
    const totalQuestions = questions.length;
    let correctAnswers = 0;

    questions.forEach((q, index) => {
      if (answers[q.id] !== undefined) {
        if (q.options[answers[q.id]].correct) {
          correctAnswers++;
        }
      }
    });

    const score = Math.round((correctAnswers / totalQuestions) * 100);
    const passed = score >= 80;

    setResults({
      score,
      correctAnswers,
      totalQuestions,
      passed,
      answers
    });
    setShowResults(true);
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours}:${minutes < 10 ? '0' : ''}${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (showResults) {
    return (
      <div className="results">
        <h2>{title}</h2>
        <div className="results-status" style={{ color: results.passed ? '#16a34a' : '#dc2626' }}>
          {results.passed ? '✅ Muvaffaqiyatli!' : '❌ Muvaffaqiyat nomuvaffaqli'}
        </div>
        <div className="results-score">{results.score}%</div>
        
        <div className="results-details">
          <div className="result-item">
            <h4>To'g'ri Javoblar</h4>
            <div className="value">{results.correctAnswers}/{results.totalQuestions}</div>
          </div>
          <div className="result-item">
            <h4>Foydalanilgan Vaqt</h4>
            <div className="value">{timeLimit ? formatTime(timeLimit - time) : 'Cheksiz'}</div>
          </div>
          <div className="result-item">
            <h4>Natija</h4>
            <div className="value" style={{ color: results.score >= 80 ? '#16a34a' : '#dc2626' }}>
              {results.score >= 80 ? 'O\'tdi' : 'O\'tmadi'}
            </div>
          </div>
        </div>

        <div className="button-group">
          <button 
            className="btn"
            onClick={() => {
              setCurrentQuestion(0);
              setAnswers({});
              setShowResults(false);
              setTime(timeLimit);
            }}
          >
            Qayta Imtihon
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => onFinish(results)}
          >
            Bosh sahifaga
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];
  const selectedAnswerIndex = answers[question.id];

  return (
    <div className="quiz-container">
      <div className="question-counter">
        <span>Savol {currentQuestion + 1}/{questions.length}</span>
        {timeLimit && (
          <div className={`timer ${time < 300 ? 'warning' : 'safe'}`}>
            ⏱️ {formatTime(time)}
          </div>
        )}
      </div>

      <div className="question">
        <h3>{question.question}</h3>
        {question.image && <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{question.image}</div>}
        
        <div className="options">
          {question.options.map((option, index) => (
            <label 
              key={index}
              className={`option ${selectedAnswerIndex === index ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={index}
                checked={selectedAnswerIndex === index}
                onChange={() => handleAnswer(question.id, index)}
              />
              {option.text}
            </label>
          ))}
        </div>
      </div>

      <div className="button-group">
        <button 
          className="btn btn-small"
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          ← Orqaga
        </button>
        <span style={{ alignSelf: 'center' }}>
          {currentQuestion + 1}/{questions.length}
        </span>
        {currentQuestion < questions.length - 1 ? (
          <button 
            className="btn btn-small"
            onClick={handleNext}
          >
            Oldinga →
          </button>
        ) : (
          <button 
            className="btn btn-small"
            onClick={handleFinish}
          >
            Imtihon Tugatish
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizComponent;
