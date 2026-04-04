import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [user] = useState(() => {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  });
  
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const sessions = [
    {
      title: 'Scanning & Information Gathering',
      description: 'Comprehensive network scanning and reconnaissance tools for security assessment',
      icon: '🔍'
    },
    {
      title: 'AI Analysis',
      description: 'Advanced AI-powered threat detection and security analysis',
      icon: '🤖'
    },
    {
      title: 'Security Tools',
      description: 'Professional-grade security testing and vulnerability assessment tools',
      icon: '🛡️'
    },
    {
      title: 'Cloud',
      description: 'Cloud security management and monitoring solutions',
      icon: '☁️'
    },
    {
      title: 'User Tools',
      description: 'User access management and security utilities',
      icon: '👤'
    },
    {
      title: 'Educational',
      description: 'Security training resources and educational materials',
      icon: '📚'
    }
  ];

  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <div className="container">
          <nav className="navbar">
            <div className="nav-brand">
              <h1>NetSec Pro</h1>
            </div>
            <ul className="nav-menu">
              <li><a href="/tools-scan">Scanning & Information Gathering</a></li>
              <li><a href="#ai">AI Analysis</a></li>
              <li><a href="#tools">Security Tools</a></li>
              <li><a href="#cloud">Cloud</a></li>
              <li><a href="#user">User Tools</a></li>
              <li><a href="#educational">Educational</a></li>
              <li><a href="#backup">Backup</a></li>
            </ul>
            <div className="nav-actions">
              <button className="btn btn-secondary">Subscribe</button>
              {user ? (
                <div className="user-menu">
                  <div className="user-info">
                    <span className="user-name">{user.name}</span>
                    <span className="user-email">{user.email}</span>
                  </div>
                  <button className="btn btn-secondary logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              ) : (
                <div className="user-icon" onClick={() => navigate('/login')}>👤</div>
              )}
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Six Essential Security Sessions */}
          <section className="sessions-section">
            <h2 className="section-title">
              {user ? `Welcome back, ${user.name}!` : 'Six Essential Security Sessions'}
            </h2>
            <p className="section-subtitle">
              {user ? 'Choose a security session to continue' : 'Comprehensive security solutions for modern digital infrastructure'}
            </p>
            
            <div className="sessions-grid">
              {sessions.map((session, index) => (
                <div key={index} className="session-card">
                  <div className="session-icon">{session.icon}</div>
                  <h3 className="session-title">{session.title}</h3>
                  <p className="session-description">{session.description}</p>
                  {session.title === 'Scanning & Information Gathering' ? (
                    <button 
                      className="btn btn-primary" 
                      onClick={() => navigate('/session/scanning')}
                    >
                      Launch Tools
                    </button>
                  ) : (
                    <button 
                      className="btn btn-primary" 
                      onClick={() => alert('This session is coming soon!')}
                    >
                      {user ? 'Coming Soon' : 'Learn More'}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="container">
          <h2 className="pricing-title">Choose Your Plan</h2>
          <p className="pricing-subtitle">Select the perfect plan for your security needs</p>
          
          <div className="pricing-grid">
            <div className="pricing-card basic">
              <div className="pricing-header">
                <h3>Basic</h3>
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">0</span>
                  <span className="period">/month</span>
                </div>
                <p className="plan-type">Free</p>
              </div>
              <ul className="pricing-features">
                <li>✓ Basic Network Scanning</li>
                <li>✓ Limited AI Analysis</li>
                <li>✓ 5 Security Tools</li>
                <li>✓ Email Support</li>
                <li>✓ Basic Reports</li>
              </ul>
              <button className="btn btn-secondary pricing-btn">Get Started</button>
            </div>

            <div className="pricing-card professional">
              <div className="pricing-header">
                <div className="popular-badge">Most Popular</div>
                <h3>Professional</h3>
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">29</span>
                  <span className="period">/month</span>
                </div>
                <p className="plan-type">Best Value</p>
              </div>
              <ul className="pricing-features">
                <li>✓ Advanced Network Scanning</li>
                <li>✓ Full AI Analysis</li>
                <li>✓ All Security Tools</li>
                <li>✓ Priority Support</li>
                <li>✓ Advanced Reports</li>
                <li>✓ Cloud Integration</li>
                <li>✓ API Access</li>
              </ul>
              <button className="btn btn-primary pricing-btn">Start Free Trial</button>
            </div>

            <div className="pricing-card enterprise">
              <div className="pricing-header">
                <h3>Enterprise</h3>
                <div className="price">
                  <span className="currency">$</span>
                  <span className="amount">99</span>
                  <span className="period">/month</span>
                </div>
                <p className="plan-type">For Teams</p>
              </div>
              <ul className="pricing-features">
                <li>✓ Unlimited Everything</li>
                <li>✓ Custom AI Models</li>
                <li>✓ White-label Solutions</li>
                <li>✓ Dedicated Support</li>
                <li>✓ Custom Reports</li>
                <li>✓ Advanced Cloud Features</li>
                <li>✓ Team Management</li>
                <li>✓ SLA Guarantee</li>
              </ul>
              <button className="btn btn-primary pricing-btn">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <h3>NetSec Pro</h3>
              <p>Complete Network Security Solution</p>
            </div>
            <div className="footer-links">
              <div className="footer-section">
                <h4>Services</h4>
                <ul>
                  <li><a href="#scanning">Scanning & Information Gathering</a></li>
                  <li><a href="#ai">AI Analysis</a></li>
                  <li><a href="#tools">Security Tools</a></li>
                  <li><a href="#cloud">Cloud</a></li>
                  <li><a href="#user">User Tools</a></li>
                  <li><a href="#educational">Educational</a></li>
                  <li><a href="#backup">Backup Solutions</a></li>
                </ul>
              </div>
              <div className="footer-section">
                <h4>Support</h4>
                <ul>
                  <li><a href="#help">Help Center</a></li>
                  <li><a href="#docs">Documentation</a></li>
                  <li><a href="#contact">Contact Us</a></li>
                </ul>
              </div>
              <div className="footer-section">
                <h4>Legal</h4>
                <ul>
                  <li><a href="#privacy">Privacy Policy</a></li>
                  <li><a href="#terms">Terms of Service</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 NetSec Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
