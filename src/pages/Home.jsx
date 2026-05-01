import React from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, MessageSquare, Shield, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Welcome to ElectionAssist</h1>
        <p className="page-subtitle">Your comprehensive guide to the Indian Electoral System</p>
      </div>

      <div className="glass-card" style={{ marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(236, 72, 153, 0.1))' }}>
        <h2>Learn, Understand, Participate</h2>
        <p style={{ marginTop: '1rem', marginBottom: '1.5rem', color: 'var(--text-muted)' }}>
          Navigate the complexities of the world's largest democracy. Our interactive assistant helps you understand the electoral process, Model Code of Conduct, and your rights as a voter.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/process" className="btn-primary" style={{ textDecoration: 'none' }}>
            <PlayCircle size={20} /> Start Learning
          </Link>
          <Link to="/chat" className="btn-primary" style={{ background: 'rgba(255, 255, 255, 0.1)', textDecoration: 'none' }}>
            <MessageSquare size={20} /> Ask Assistant
          </Link>
        </div>
      </div>

      <h2 style={{ marginBottom: '1rem' }}>Features</h2>
      <div className="grid-cards">
        <div className="glass-card">
          <Shield size={32} color="var(--primary)" style={{ marginBottom: '1rem' }} />
          <h3>Model Code of Conduct</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Understand the rules and guidelines that govern the conduct of political parties and candidates during elections.
          </p>
        </div>
        
        <div className="glass-card">
          <Users size={32} color="var(--secondary)" style={{ marginBottom: '1rem' }} />
          <h3>Electoral Process</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            A step-by-step timeline of how elections are conducted in India, from announcement to results.
          </p>
        </div>
        
        <div className="glass-card">
          <MessageSquare size={32} color="var(--accent)" style={{ marginBottom: '1rem' }} />
          <h3>Interactive AI Chat</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Have questions? Ask our interactive assistant anything about the Indian election framework.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
