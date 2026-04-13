import React from 'react';
import { tickets, examQuestions } from '../data/questions';
import QuizComponent from '../components/QuizComponent';

const BiletsPage = ({ onNavigate }) => {
  const [selectedTicket, setSelectedTicket] = React.useState(null);
  const [startQuiz, setStartQuiz] = React.useState(false);

  if (startQuiz && selectedTicket) {
    const ticketQuestions = examQuestions.filter(q => 
      selectedTicket.questions.includes(q.id)
    );
    return (
      <div className="container">
        <QuizComponent 
          questions={ticketQuestions}
          title={selectedTicket.name}
          timeLimit={600} // 10 daqiqa
          onFinish={() => {
            setSelectedTicket(null);
            setStartQuiz(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e40af' }}>🎫 Standart Biletlar</h2>
      
      <p style={{ textAlign: 'center', marginBottom: '2rem', color: '#64748b' }}>
        60+ standart biletdan birini tanlang va topshirib ko'ring
      </p>

      <div className="grid">
        {tickets.map(ticket => (
          <div key={ticket.id} className="card">
            <h3>{ticket.name}</h3>
            <p>Savollar soni: <strong>{ticket.questions.length}</strong></p>
            <p style={{ color: '#64748b' }}>
              O'tish bali: <strong>{ticket.passingScore}%</strong>
            </p>
            <button 
              className="btn"
              onClick={() => {
                setSelectedTicket(ticket);
                setStartQuiz(true);
              }}
              style={{ marginTop: '1rem' }}
            >
              Biletni Topshirish →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BiletsPage;
