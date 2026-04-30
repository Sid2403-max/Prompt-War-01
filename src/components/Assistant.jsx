import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const predefinedQuestions = [
  "How do I register to vote?",
  "What ID do I need on Election Day?",
  "How does the Electoral College work?",
  "What is a mail-in ballot?",
];

const mockResponses = {
  "How do I register to vote?": "Voter registration requirements depend on your local laws. Generally, you need to be a citizen of the country and meet the age requirement (usually 18). You can often register online, by mail, or in person at designated government offices like the DMV.",
  "What ID do I need on Election Day?": "Voter ID laws vary significantly by region. Some places require a government-issued photo ID (like a driver's license or passport), while others accept non-photo IDs (like a utility bill) or simply a signature match. Always check your local election board's website before heading to the polls.",
  "How does the Electoral College work?": "In systems like the US Presidential election, voters don't directly elect the president. Instead, they vote for a slate of 'electors' pledged to a candidate. A candidate needs a majority of these electoral votes to win the presidency, which is why winning certain states is crucial.",
  "What is a mail-in ballot?": "A mail-in ballot (or absentee ballot) allows you to vote without going to a polling place on Election Day. You request the ballot, fill it out at home, and return it by mail or at a secure drop box before a specified deadline."
};

const Assistant = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm your Election Assistant. Ask me anything about the voting process.", sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = { id: Date.now(), text, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const responseText = mockResponses[text] || "That's a great question! While I'm just a demo assistant right now, in a real scenario I would look up the specific election laws and procedures to give you a detailed answer. For now, try asking one of the suggested questions below.";
      
      setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'bot' }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <section id="assistant" className="container">
      <div className="section-header">
        <h2 className="section-title">AI Election <span className="text-gradient">Assistant</span></h2>
        <p className="section-subtitle">Got questions? Ask our interactive assistant to get clear, non-partisan answers about the election process.</p>
      </div>

      <div className="chat-window">
        <div className="chat-header">
          <div style={{ background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))', padding: '0.5rem', borderRadius: '50%' }}>
            <Bot size={24} color="white" />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Democracy Bot <Sparkles size={16} className="text-gradient" style={{ display: 'inline' }} /></h3>
            <span style={{ fontSize: '0.875rem', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '8px', height: '8px', background: 'var(--accent-green)', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 8px var(--accent-green)' }}></span>
              Online
            </span>
          </div>
        </div>

        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.sender}`} style={{ display: 'flex', gap: '1rem', flexDirection: msg.sender === 'user' ? 'row-reverse' : 'row' }}>
              <div style={{ flexShrink: 0, width: '32px', height: '32px', borderRadius: '50%', background: msg.sender === 'bot' ? 'rgba(255,255,255,0.1)' : 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {msg.sender === 'bot' ? <Bot size={18} /> : <User size={18} />}
              </div>
              <div style={{ background: msg.sender === 'bot' ? 'rgba(255,255,255,0.05)' : 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))', padding: '1rem', borderRadius: '12px', borderTopLeftRadius: msg.sender === 'bot' ? '4px' : '12px', borderTopRightRadius: msg.sender === 'user' ? '4px' : '12px', flex: 1, maxWidth: '80%' }}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message bot" style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flexShrink: 0, width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={18} />
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px', borderTopLeftRadius: '4px', display: 'flex', gap: '4px', alignItems: 'center' }}>
                <span className="animate-pulse" style={{ width: '6px', height: '6px', background: 'var(--text-muted)', borderRadius: '50%' }}></span>
                <span className="animate-pulse" style={{ width: '6px', height: '6px', background: 'var(--text-muted)', borderRadius: '50%', animationDelay: '0.2s' }}></span>
                <span className="animate-pulse" style={{ width: '6px', height: '6px', background: 'var(--text-muted)', borderRadius: '50%', animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div style={{ padding: '0 1.5rem 1rem 1.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {predefinedQuestions.map((q, idx) => (
              <button 
                key={idx} 
                onClick={() => handleSend(q)}
                style={{ fontSize: '0.875rem', padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '9999px', color: 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s ease' }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(0, 240, 255, 0.1)'; e.currentTarget.style.color = 'var(--text-main)'; e.currentTarget.style.borderColor = 'var(--accent-blue)'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
              >
                {q}
              </button>
            ))}
          </div>
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }} 
            className="chat-input-area" 
            style={{ padding: 0, border: 'none' }}
          >
            <input 
              type="text" 
              className="chat-input" 
              placeholder="Type your question..." 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0 1.5rem', borderRadius: '9999px' }} disabled={isTyping || !inputValue.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Assistant;
