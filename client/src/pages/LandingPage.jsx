import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../landing.css';

const LandingPage = () => {
  const [typingStep, setTypingStep] = useState(0);

  // Simple animation sequence for the mock chat
  useEffect(() => {
    const timer1 = setTimeout(() => setTypingStep(1), 1000); // AI finishes typing
    const timer2 = setTimeout(() => setTypingStep(2), 2500); // User types
    const timer3 = setTimeout(() => setTypingStep(3), 4000); // User message appears
    const timer4 = setTimeout(() => setTypingStep(4), 5000); // AI types feedback
    const timer5 = setTimeout(() => setTypingStep(5), 6500); // Feedback appears

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, []);

  return (
    <div className="landing-wrapper">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow"></div>
        <div className="container">
          <div className="badge">
            <span role="img" aria-label="sparkles">✨</span> Powered by Advanced LLMs
          </div>
          
          <h1 className="hero-title">
            Master your next interview with <br />
            <span className="text-gradient">AI-Powered Feedback</span>
          </h1>
          
          <p className="hero-subtitle">
            Practice real technical questions tailored to your specific job role.
            Get instant, actionable feedback to improve your confidence and land the job.
          </p>
          
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary">
              Start Practicing Free
            </Link>
            <Link to="/login" className="btn btn-secondary">
              Sign In
            </Link>
          </div>

          {/* Interactive App Preview */}
          <div className="app-preview">
            <div className="app-header">
              <div className="dot red"></div>
              <div className="dot yellow"></div>
              <div className="dot green"></div>
            </div>
            
            <div className="app-body">
              {typingStep === 0 ? (
                <div className="mock-typing"><span></span><span></span><span></span></div>
              ) : (
                <div className="mock-message ai">
                  <p><strong>Senior Frontend Developer Interview</strong></p>
                  <p>Can you explain the difference between useMemo and useCallback in React, and when you would use each?</p>
                </div>
              )}

              {typingStep === 2 && (
                <div className="mock-typing"><span></span><span></span><span></span></div>
              )}

              {typingStep >= 3 && (
                <div className="mock-message user">
                  <p>useMemo caches a calculated value so it doesn't need to be recalculated on every render. useCallback caches a function definition so the function reference stays the same between renders, which is useful when passing callbacks to child components to prevent unnecessary re-renders.</p>
                </div>
              )}

              {typingStep === 4 && (
                <div className="mock-typing"><span></span><span></span><span></span></div>
              )}

              {typingStep >= 5 && (
                <div className="mock-message ai">
                  <p><strong>Score: 9/10</strong></p>
                  <p>Excellent answer! You clearly distinguished that useMemo is for values and useCallback is for functions. </p>
                  <p style={{marginTop: '8px', color: 'var(--accent-emerald)'}}><strong>Tip:</strong> Mentioning that both rely on a dependency array to know when to recompute would make this a perfect 10/10 answer.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Everything you need to succeed</h2>
            <p className="section-subtitle">A complete toolkit for your interview preparation journey.</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Role-Specific Questions</h3>
              <p>Select from predefined roles like Frontend Developer or Data Scientist, or type your own custom role to get tailored questions.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Instant Feedback</h3>
              <p>Don't wait for human review. Get immediate scores and actionable advice on technical accuracy and communication clarity.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Track Your Progress</h3>
              <p>Review all your past interview sessions. Watch your confidence and scores improve over time with detailed history logs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© {new Date().getFullYear()} InterviewAI. All rights reserved. Built for interview success.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
