import React, { useState } from 'react';
import { UserPlus, BookOpen, Flag, Award } from 'lucide-react';

const steps = [
  {
    id: 1,
    title: 'Voter Registration',
    icon: <UserPlus size={24} />,
    date: 'Months Before Election',
    description: 'The first step to participating in an election is ensuring you are registered to vote. Requirements vary by location, but generally require proof of identity, age, and residency.',
    actions: ['Check voter status', 'Update address if moved', 'Understand deadlines']
  },
  {
    id: 2,
    title: 'Candidate Research',
    icon: <BookOpen size={24} />,
    date: 'Weeks Before Election',
    description: 'A crucial phase where voters evaluate candidates, read up on proposed policies, and watch debates to make an informed decision.',
    actions: ['Review party platforms', 'Watch local/national debates', 'Understand ballot measures']
  },
  {
    id: 3,
    title: 'Election Day (Voting)',
    icon: <Flag size={24} />,
    date: 'The Big Day',
    description: 'Voters cast their ballots either in-person at polling stations or via mail-in ballots. It is the culmination of the democratic process.',
    actions: ['Bring required ID', 'Find your polling location', 'Cast your ballot']
  },
  {
    id: 4,
    title: 'Results & Certification',
    icon: <Award size={24} />,
    date: 'Days Following Election',
    description: 'Votes are counted, verified, and officially certified. While media outlets may project winners, official certification takes time.',
    actions: ['Follow official sources', 'Understand recount processes', 'Await official certification']
  }
];

const Timeline = () => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section id="timeline" className="container">
      <div className="section-header">
        <h2 className="section-title">The Election <span className="text-gradient">Timeline</span></h2>
        <p className="section-subtitle">A step-by-step guide to understanding how the democratic process unfolds from start to finish.</p>
      </div>

      <div className="timeline-container">
        {steps.map((step) => (
          <div 
            key={step.id} 
            className={`timeline-step ${activeStep === step.id ? 'active' : ''}`}
            onClick={() => setActiveStep(step.id)}
          >
            <div className="timeline-marker">
              {step.icon}
            </div>
            <div className="timeline-content glass-panel" style={{ opacity: activeStep === step.id ? 1 : 0.7 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h3 style={{ fontSize: '1.5rem', margin: 0, color: activeStep === step.id ? 'var(--accent-blue)' : 'var(--text-main)' }}>
                  {step.title}
                </h3>
                <span style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.875rem' }}>
                  {step.date}
                </span>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{step.description}</p>
              
              <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>Key Actions:</h4>
                <ul style={{ listStylePosition: 'inside', color: 'var(--text-muted)', padding: 0 }}>
                  {step.actions.map((action, i) => (
                    <li key={i} style={{ marginBottom: '0.25rem' }}>{action}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Timeline;
