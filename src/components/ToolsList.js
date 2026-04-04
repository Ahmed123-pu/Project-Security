import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ToolsList.css';

const ToolsList = () => {
  const navigate = useNavigate();

  const tools = [
    {
      id: 'nmap',
      name: 'Nmap Scanner',
      description: 'Network discovery and security auditing tool for network exploration and security auditing',
      icon: '🗺️',
      category: 'Network Scanning',
      difficulty: 'Intermediate',
      status: 'active'
    },
    {
      id: 'whois',
      name: 'WHOIS Lookup',
      description: 'Domain registration information lookup and DNS reconnaissance tool',
      icon: '🌐',
      category: 'Information Gathering',
      difficulty: 'Beginner',
      status: 'active'
    },
    {
      id: 'zap',
      name: 'OWASP ZAP',
      description: 'Web application security scanner and vulnerability assessment',
      icon: '🔒',
      category: 'Web Security',
      difficulty: 'Advanced',
      status: 'active'
    },
    {
      id: 'traceroute',
      name: 'Traceroute',
      description: 'Network path tracing and route analysis tool',
      icon: '🛤️',
      category: 'Network Analysis',
      difficulty: 'Intermediate',
      status: 'active'
    },
    {
      id: 'dns',
      name: 'DNS Lookup',
      description: 'DNS records analysis and domain resolution investigation',
      icon: '🔍',
      category: 'Information Gathering',
      difficulty: 'Intermediate',
      status: 'active'
    },
    {
      id: 'port',
      name: 'Port Scanner',
      description: 'TCP/UDP port scanning and service detection',
      icon: '🚪',
      category: 'Network Scanning',
      difficulty: 'Advanced',
      status: 'active'
    },
    {
      id: 'ssl',
      name: 'SSL Checker',
      description: 'SSL/TLS certificate validation and security analysis',
      icon: '🛡️',
      category: 'Security Analysis',
      difficulty: 'Intermediate',
      status: 'active'
    },
    {
      id: 'ping',
      name: 'Ping Tool',
      description: 'Network connectivity testing and host reachability verification',
      icon: '📡',
      category: 'Network Testing',
      difficulty: 'Beginner',
      status: 'active'
    }
  ];

  const handleToolStart = (toolId) => {
    navigate(`/session/scanning/${toolId}`);
  };

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'Beginner': return '#48bb78';
      case 'Intermediate': return '#ed8936';
      case 'Advanced': return '#f56565';
      default: return '#718096';
    }
  };

  return (
    <div className="tools-list-container">
      <div className="container">
        {/* Header */}
        <div className="tools-header">
          <div className="breadcrumb">
            <span onClick={() => navigate('/home')}>Dashboard</span>
            <span className="separator">/</span>
            <span>Scanning & Information Gathering</span>
          </div>
          
          <h1>Scanning & Information Gathering</h1>
          <p>Professional security scanning tools for network reconnaissance and vulnerability assessment</p>
        </div>

        {/* Tools Grid */}
        <div className="tools-grid">
          {tools.map((tool) => (
            <div key={tool.id} className="tool-card">
              <div className="tool-header">
                <div className="tool-icon">{tool.icon}</div>
                <div className="tool-meta">
                  <span className="tool-category">{tool.category}</span>
                  <span 
                    className="tool-difficulty" 
                    style={{ color: getDifficultyColor(tool.difficulty) }}
                  >
                    {tool.difficulty}
                  </span>
                </div>
              </div>
              
              <div className="tool-content">
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
              </div>
              
              <div className="tool-footer">
                <button 
                  className="btn btn-primary start-btn"
                  onClick={() => handleToolStart(tool.id)}
                >
                  Start
                </button>
                <div className="tool-status">
                  <span className="status-indicator active"></span>
                  <span>Available</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="info-section">
          <div className="info-card">
            <h3>📚 How to Use These Tools</h3>
            <ol>
              <li>Select a tool from the list above</li>
              <li>Click "Start" to open the tool interface</li>
              <li>Enter your target (IP, domain, or URL)</li>
              <li>Choose between GUI or CLI mode</li>
              <li>Run the scan and analyze results</li>
              <li>Download results for further analysis</li>
            </ol>
          </div>
          
          <div className="info-card">
            <h3>⚠️ Important Notes</h3>
            <ul>
              <li>Only scan targets you own or have permission to test</li>
              <li>Some tools may require additional configuration</li>
              <li>Results are simulated for demonstration purposes</li>
              <li>Always follow ethical hacking guidelines</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolsList;
