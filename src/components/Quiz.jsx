import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';

const quizQuestions = [
  {
    id: 1,
    question: "What is typically the first step in participating in an election?",
    options: [
      "Watching a debate",
      "Registering to vote",
      "Donating to a campaign",
      "Finding your polling place"
    ],
    correctAnswer: 1
  },
  {
    id: 2,
    question: "Which of the following is true about mail-in ballots?",
    options: [
      "They are only for people living overseas",
      "They are less secure than in-person voting",
      "They allow you to vote without going to a polling place on Election Day",
      "They are counted before Election Day begins"
    ],
    correctAnswer: 2
  },
  {
    id: 3,
    question: "Why do some states require ID to vote?",
    options: [
      "To verify the voter's identity",
      "To check political party affiliation",
      "To ensure the voter paid their taxes",
      "To see if the voter owns property"
    ],
    correctAnswer: 0
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleOptionClick = (index) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setShowResults(false);
  };

  return (
    <section className="container">
      <div className="section-header">
        <h2 className="section-title">Knowledge <span className="text-gradient-green">Check</span></h2>
        <p className="section-subtitle">Test what you've learned about the election process with this quick quiz.</p>
      </div>

      <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', overflow: 'hidden' }}>
        {!showResults ? (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Question {currentQuestion + 1} of {quizQuestions.length}</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                {quizQuestions.map((_, idx) => (
                  <div 
                    key={idx} 
                    style={{ 
                      width: '30px', 
                      height: '4px', 
                      background: idx === currentQuestion ? 'var(--accent-blue)' : idx < currentQuestion ? 'rgba(0, 240, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)', 
                      borderRadius: '2px',
                      transition: 'all 0.3s ease'
                    }} 
                  />
                ))}
              </div>
            </div>

            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>{quizQuestions[currentQuestion].question}</h3>

            <div className="quiz-options">
              {quizQuestions[currentQuestion].options.map((option, idx) => {
                let className = "quiz-option";
                if (isAnswered) {
                  if (idx === quizQuestions[currentQuestion].correctAnswer) {
                    className += " correct";
                  } else if (idx === selectedOption) {
                    className += " wrong";
                  }
                } else if (idx === selectedOption) {
                  className += " selected";
                }

                return (
                  <div 
                    key={idx} 
                    className={className}
                    onClick={() => handleOptionClick(idx)}
                  >
                    <span>{option}</span>
                    {isAnswered && idx === quizQuestions[currentQuestion].correctAnswer && <CheckCircle2 size={20} color="var(--accent-green)" />}
                    {isAnswered && idx === selectedOption && idx !== quizQuestions[currentQuestion].correctAnswer && <XCircle size={20} color="#ef4444" />}
                  </div>
                );
              })}
            </div>

            {isAnswered && (
              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end', animation: 'fadeIn 0.3s ease' }}>
                <button className="btn btn-primary" onClick={handleNext}>
                  {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'See Results'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem 0' }} className="animate-fade-in">
            <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(0, 240, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem auto', border: '2px solid var(--accent-blue)' }}>
              <span style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--accent-blue)' }}>{score}/{quizQuestions.length}</span>
            </div>
            <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
              {score === quizQuestions.length ? 'Perfect Score!' : score > 0 ? 'Good Job!' : 'Keep Learning!'}
            </h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
              You've got a great understanding of the election process.
            </p>
            <button className="btn btn-secondary" onClick={resetQuiz}>
              <RotateCcw size={18} /> Retake Quiz
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Quiz;
