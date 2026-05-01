import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot } from 'lucide-react';
import { mockChatHistory } from '../data/mockData';

const Chat = () => {
  const [messages, setMessages] = useState(mockChatHistory);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let response = "That's an interesting question about the Indian Electoral System. The Election Commission of India ensures free and fair elections.";
      
      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('model code') || lowerInput.includes('mcc')) {
        response = "The Model Code of Conduct (MCC) is a set of guidelines issued by the Election Commission of India for conduct of political parties and candidates during elections mainly with respect to speeches, polling day, polling booths, portfolios, election manifestos, processions and general conduct.";
      } else if (lowerInput.includes('evm') || lowerInput.includes('voting machine')) {
        response = "Electronic Voting Machines (EVMs) are used in Indian General and State Elections. They have replaced paper ballots. An EVM consists of two units: a Control Unit and a Balloting Unit.";
      } else if (lowerInput.includes('voter id') || lowerInput.includes('register')) {
        response = "To vote in India, you must be a citizen of India, 18 years or older, and registered as a voter. You can register online through the National Voters' Services Portal (NVSP) by filling Form 6.";
      }

      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="animate-fade-in" style={{ height: '100%' }}>
      <div className="page-header" style={{ marginBottom: '1rem' }}>
        <h1 className="page-title">Interactive Assistant</h1>
        <p className="page-subtitle">Ask anything about the Indian election process</p>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.role}`} style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ marginTop: '0.2rem' }}>
                {msg.role === 'assistant' ? <Bot size={20} color="var(--primary)" /> : <User size={20} color="white" />}
              </div>
              <div style={{ flex: 1, lineHeight: '1.5' }}>
                {msg.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message assistant" style={{ display: 'flex', gap: '1rem', opacity: 0.7 }}>
               <div style={{ marginTop: '0.2rem' }}><Bot size={20} color="var(--primary)" /></div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                 <span className="dot" style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%', animation: 'pulse-glow 1.5s infinite' }}></span>
                 <span className="dot" style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%', animation: 'pulse-glow 1.5s infinite 0.2s' }}></span>
                 <span className="dot" style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%', animation: 'pulse-glow 1.5s infinite 0.4s' }}></span>
               </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="chat-input-container">
          <input 
            type="text" 
            className="chat-input"
            placeholder="Ask about EVMs, Model Code of Conduct, Voter ID..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button 
            className="chat-send-btn" 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
