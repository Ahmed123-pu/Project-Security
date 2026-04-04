import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ToolCLI.css';

const ToolCLI = () => {
  const { toolId } = useParams();
  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalRef = useRef(null);

  const tools = {
    nmap: {
      name: 'Nmap Scanner',
      prompt: 'nmap>',
      welcome: 'Nmap Scanner - Network Discovery and Security Auditing\nType "help" for available commands or enter a target to scan.',
      icon: '🗺️'
    },
    whois: {
      name: 'WHOIS Lookup',
      prompt: 'whois>',
      welcome: 'WHOIS Lookup - Domain Registration Information\nType a domain name to lookup or "help" for commands.',
      icon: '🌐'
    },
    ping: {
      name: 'Ping Tool',
      prompt: 'ping>',
      welcome: 'Ping Tool - Network Connectivity Testing\nType an IP or domain to ping or "help" for commands.',
      icon: '📡'
    },
    traceroute: {
      name: 'Traceroute',
      prompt: 'traceroute>',
      welcome: 'Traceroute - Network Path Tracing\nType an IP or domain to trace or "help" for commands.',
      icon: '🛤️'
    },
    dns: {
      name: 'DNS Lookup',
      prompt: 'dns>',
      welcome: 'DNS Lookup - DNS Records Analysis\nType a domain for DNS lookup or "help" for commands.',
      icon: '🔍'
    },
    port: {
      name: 'Port Scanner',
      prompt: 'portscan>',
      welcome: 'Port Scanner - TCP/UDP Port Scanning\nType "target:port-range" or "help" for commands.',
      icon: '🚪'
    },
    ssl: {
      name: 'SSL Checker',
      prompt: 'ssl>',
      welcome: 'SSL Checker - Certificate Validation\nType a domain to check SSL certificate or "help" for commands.',
      icon: '🛡️'
    },
    zap: {
      name: 'OWASP ZAP',
      prompt: 'zap>',
      welcome: 'OWASP ZAP - Web Application Security Scanner\nType a URL to scan or "help" for commands.',
      icon: '🔒'
    }
  };

  const currentTool = tools[toolId] || tools.nmap;

  useEffect(() => {
    // Initialize terminal with welcome message
    setOutput(`${currentTool.icon} ${currentTool.name}\n${currentTool.welcome}\n\n${currentTool.prompt} `);
    
    // Focus input when component mounts
    if (terminalRef.current) {
      terminalRef.current.focus();
    }
  }, [toolId]);

  useEffect(() => {
    // Auto-scroll to bottom when output changes
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [output]);

  const handleCommand = async (command) => {
    if (!command.trim()) return;

    setIsProcessing(true);
    
    // Add command to history
    setCommandHistory(prev => [...prev, command]);
    setHistoryIndex(-1);

    // Add command to output
    setOutput(prev => prev + command + '\n');

    // Process command
    const cmd = command.trim().toLowerCase();
    
    if (cmd === 'help') {
      await new Promise(resolve => setTimeout(resolve, 500));
      setOutput(prev => prev + `Available commands:
  help     - Show this help message
  clear    - Clear terminal
  exit     - Exit session
  target   - Enter target (IP, domain, or URL) to scan
  
Examples:
  ${toolId === 'nmap' ? '192.168.1.1' : ''}
  ${toolId === 'whois' ? 'example.com' : ''}
  ${toolId === 'ping' ? '8.8.8.8' : ''}
  ${toolId === 'zap' ? 'https://example.com' : ''}

${currentTool.prompt} `);
    } else if (cmd === 'clear') {
      setOutput(`${currentTool.icon} ${currentTool.name}\n${currentTool.welcome}\n\n${currentTool.prompt} `);
    } else if (cmd === 'exit') {
      setOutput(prev => prev + 'Exiting session...\n');
      await new Promise(resolve => setTimeout(resolve, 1000));
      navigate('/session/scanning');
      return;
    } else {
      // Simulate scanning
      await new Promise(resolve => setTimeout(resolve, 1000));
      setOutput(prev => prev + `Scanning ${command}...\n`);
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      const results = generateCLIResults(toolId, command);
      setOutput(prev => prev + results + `\n${currentTool.prompt} `);
    }

    setIsProcessing(false);
  };

  const generateCLIResults = (tool, target) => {
    switch(tool) {
      case 'nmap':
        return `Starting Nmap scan on ${target}...
PORT     STATE    SERVICE
22/tcp   open     ssh
80/tcp   open     http
443/tcp  open     https
3306/tcp open     mysql

Scan completed in 3.45 seconds`;
      
      case 'whois':
        return `WHOIS information for ${target}:
Domain Name: ${target.toUpperCase()}
Registrar: Example Registrar
Created: 2020-05-20
Expires: 2025-05-20
Status: clientTransferProhibited

Name servers:
  NS1.EXAMPLE.COM
  NS2.EXAMPLE.COM`;
      
      case 'ping':
        return `PING ${target} (93.184.216.34): 56 data bytes
64 bytes from 93.184.216.34: icmp_seq=0 ttl=56 time=14.123ms
64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=14.456ms
64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=13.987ms
64 bytes from 93.184.216.34: icmp_seq=3 ttl=56 time=14.234ms

--- ${target} ping statistics ---
4 packets transmitted, 4 received, 0% packet loss`;
      
      default:
        return `Scan completed for ${target}.
Results would be displayed here in a real implementation.`;
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (!isProcessing) {
        handleCommand(input);
        setInput('');
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
        setHistoryIndex(newIndex === commandHistory.length - 1 && historyIndex !== -1 ? -1 : newIndex);
        setInput(newIndex === -1 ? '' : commandHistory[newIndex]);
      }
    }
  };

  const switchToGUI = () => {
    navigate(`/session/scanning/${toolId}`);
  };

  const exitSession = () => {
    navigate('/session/scanning');
  };

  return (
    <div className="tool-cli-container">
      <div className="container">
        {/* Header */}
        <div className="cli-header">
          <div className="breadcrumb">
            <span onClick={() => navigate('/home')}>Dashboard</span>
            <span className="separator">/</span>
            <span onClick={() => navigate('/session/scanning')}>Scanning & Information Gathering</span>
            <span className="separator">/</span>
            <span>{currentTool.name} (CLI)</span>
          </div>
          
          <div className="cli-controls">
            <button className="btn btn-secondary" onClick={switchToGUI}>
              🖥️ Switch to GUI Mode
            </button>
            <button className="btn btn-danger" onClick={exitSession}>
              ❌ Exit Session
            </button>
          </div>
        </div>

        {/* Terminal */}
        <div className="terminal-container">
          <div className="terminal-header">
            <div className="terminal-buttons">
              <span className="button close"></span>
              <span className="button minimize"></span>
              <span className="button maximize"></span>
            </div>
            <div className="terminal-title">
              {currentTool.icon} {currentTool.name} - CLI Mode
            </div>
          </div>
          
          <div 
            className="terminal-body"
            ref={terminalRef}
            onClick={() => terminalRef.current?.focus()}
          >
            <pre className="terminal-output">{output}</pre>
            
            <div className="input-line">
              <span className="prompt">{currentTool.prompt}</span>
              <input
                type="text"
                className="terminal-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isProcessing}
                autoFocus
              />
            </div>
            
            {isProcessing && (
              <div className="processing-indicator">
                <span className="spinner"></span>
                Processing...
              </div>
            )}
          </div>
        </div>

        {/* Help Section */}
        <div className="help-section">
          <div className="help-card">
            <h3>⌨️ CLI Commands</h3>
            <div className="command-list">
              <div className="command-item">
                <code>help</code>
                <span>Show available commands</span>
              </div>
              <div className="command-item">
                <code>clear</code>
                <span>Clear terminal</span>
              </div>
              <div className="command-item">
                <code>exit</code>
                <span>Exit session</span>
              </div>
              <div className="command-item">
                <code>[target]</code>
                <span>Enter target to scan</span>
              </div>
            </div>
            <div className="keyboard-shortcuts">
              <h4>Keyboard Shortcuts</h4>
              <div className="shortcut-item">
                <kbd>↑</kbd> <span>Previous command</span>
              </div>
              <div className="shortcut-item">
                <kbd>↓</kbd> <span>Next command</span>
              </div>
              <div className="shortcut-item">
                <kbd>Enter</kbd> <span>Execute command</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolCLI;
