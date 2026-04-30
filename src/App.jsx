import React from 'react';
import Hero from './components/Hero';
import Timeline from './components/Timeline';
import Assistant from './components/Assistant';
import Quiz from './components/Quiz';
import { ShieldCheck } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      <header>
        <div className="container header-content">
          <div className="logo">
            <ShieldCheck size={28} className="logo-icon" />
            DemocracyHub
          </div>
          <nav style={{ display: 'flex', gap: '2rem' }}>
            {/* Navigation links can be added here if needed */}
          </nav>
        </div>
      </header>

      <main>
        <Hero />
        <Timeline />
        <Assistant />
        <Quiz />
      </main>

      <footer style={{ marginTop: 'auto', padding: '2rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: 'var(--text-muted)' }}>
        <div className="container">
          <p>© 2026 DemocracyHub. Created for Google Prompt War.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
