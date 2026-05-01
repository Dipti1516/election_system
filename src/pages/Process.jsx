import React from 'react';
import { electionProcess } from '../data/mockData';

const Process = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">The Electoral Process</h1>
        <p className="page-subtitle">A step-by-step timeline of how elections are conducted in India</p>
      </div>

      <div className="timeline">
        {electionProcess.map((step, index) => (
          <div key={step.id} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
            <div className="timeline-content">
              <div className="timeline-date">{step.date}</div>
              <h3>{step.title}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Process;
