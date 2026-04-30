import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
      <div className="animate-fade-in" style={{ display: 'inline-block', marginBottom: '1.5rem' }}>
        <div className="glass-panel" style={{ padding: '0.5rem 1rem', borderRadius: '9999px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={18} className="logo-icon" />
          <span style={{ fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.05em' }}>YOUR GUIDE TO DEMOCRACY</span>
        </div>
      </div>
      
      <h1 className="section-title animate-fade-in" style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '1.5rem', animationDelay: '0.1s' }}>
        Navigate the <br />
        <span className="text-gradient">Election Process</span>
      </h1>
      
      <p className="section-subtitle animate-fade-in" style={{ fontSize: '1.25rem', marginBottom: '3rem', animationDelay: '0.2s' }}>
        Democracy can be complex. Our interactive assistant simplifies the timeline, answers your questions, and prepares you to make your voice heard.
      </p>
      
      <div className="animate-fade-in" style={{ animationDelay: '0.3s', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button className="btn btn-primary" onClick={() => document.getElementById('timeline').scrollIntoView({ behavior: 'smooth' })}>
          Explore Timeline <ArrowRight size={18} />
        </button>
        <button className="btn btn-secondary" onClick={() => document.getElementById('assistant').scrollIntoView({ behavior: 'smooth' })}>
          Ask Assistant
        </button>
      </div>
    </section>
  );
};

export default Hero;
