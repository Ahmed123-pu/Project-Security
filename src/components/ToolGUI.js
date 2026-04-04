import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './ToolGUI.css';

const ToolGUI = () => {
  const { toolId } = useParams();
  const navigate = useNavigate();
  const [target, setTarget] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');

  const tools = {
    nmap: {
      name: 'Nmap Scanner',
      description: 'Network discovery and security auditing tool for network exploration and security auditing',
      placeholder: 'Enter target IP or domain (e.g., 192.168.1.1 or example.com)',
      icon: '🗺️'
    },
    whois: {
      name: 'WHOIS Lookup',
      description: 'Domain registration information lookup and DNS reconnaissance tool',
      placeholder: 'Enter domain name (e.g., example.com)',
      icon: '🌐'
    },
    ping: {
      name: 'Ping Tool',
      description: 'Network connectivity testing and host reachability verification',
      placeholder: 'Enter IP or domain to ping',
      icon: '📡'
    },
    traceroute: {
      name: 'Traceroute',
      description: 'Network path tracing and route analysis tool',
      placeholder: 'Enter IP or domain to trace',
      icon: '🛤️'
    },
    dns: {
      name: 'DNS Lookup',
      description: 'DNS records analysis and domain resolution investigation',
      placeholder: 'Enter domain for DNS lookup',
      icon: '🔍'
    },
    port: {
      name: 'Port Scanner',
      description: 'TCP/UDP port scanning and service detection',
      placeholder: 'Enter target IP and port range (e.g., 192.168.1.1:1-1000)',
      icon: '🚪'
    },
    ssl: {
      name: 'SSL Checker',
      description: 'SSL/TLS certificate validation and security analysis',
      placeholder: 'Enter domain to check SSL certificate',
      icon: '🛡️'
    },
    zap: {
      name: 'OWASP ZAP',
      description: 'Web application security scanner and vulnerability assessment',
      placeholder: 'Enter target URL (e.g., https://example.com)',
      icon: '🔒'
    }
  };

  const currentTool = tools[toolId] || tools.nmap;

  const handleRunScan = async () => {
    if (!target.trim()) {
      setResults('Please enter a target to scan.');
      return;
    }

    setIsScanning(true);
    setResults(`Initializing ${currentTool.name}...\n`);
    setDownloadUrl('');

    // Simulate API call
    setTimeout(() => {
      setResults(prev => prev + `Target: ${target}\n`);
      setResults(prev => prev + `Command: ${toolId} ${target}\n`);
      setResults(prev => prev + `\nScanning in progress...\n`);
      
      setTimeout(() => {
        const scanResults = generateResults(toolId, target);
        setResults(prev => prev + scanResults);
        setDownloadUrl(`#download-${toolId}-${Date.now()}`);
        setIsScanning(false);
      }, 2000);
    }, 1000);
  };

  const generateResults = (tool, target) => {
    switch(tool) {
      case 'nmap':
        return `Starting Nmap scan...
PORT     STATE    SERVICE VERSION
22/tcp   open     ssh     OpenSSH 7.4p1
80/tcp   open     http    Apache httpd 2.4.6
443/tcp  open     https   Apache httpd 2.4.6
3306/tcp open     mysql   MySQL 5.7.25

OS detection: Linux 3.10 - 4.11
Scan completed in 3.45 seconds`;
      
      case 'whois':
        return `WHOIS Information for ${target}:
Domain Name: ${target.toUpperCase()}
Registry Domain ID: D123456789-LROR
Registrar WHOIS Server: whois.registrar.com
Updated Date: 2024-01-15T10:00:00Z
Creation Date: 2020-05-20T15:30:00Z
Registry Expiry Date: 2025-05-20T15:30:00Z

Name Server: NS1.EXAMPLE.COM
Name Server: NS2.EXAMPLE.COM`;
      
      case 'ping':
        return `PING ${target} (93.184.216.34): 56 data bytes
64 bytes from 93.184.216.34: icmp_seq=0 ttl=56 time=14.123ms
64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=14.456ms
64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=13.987ms
64 bytes from 93.184.216.34: icmp_seq=3 ttl=56 time=14.234ms

--- ${target} ping statistics ---
4 packets transmitted, 4 packets received, 0.0% packet loss
round-trip min/avg/max/stddev = 13.987/14.200/14.456/0.178 ms`;
      
      default:
        return `Scan completed successfully for ${target}.
Results would be displayed here in a real implementation.`;
    }
  };

  const handleDownload = () => {
    const blob = new Blob([results], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${toolId}-scan-results-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const switchToCLI = () => {
    navigate(`/session/scanning/${toolId}/cli`);
  };

  return (
    <div className="tool-gui-container">
      <div className="container">
        {/* Header */}
        <div className="tool-header">
          <div className="breadcrumb">
            <span onClick={() => navigate('/home')}>Dashboard</span>
            <span className="separator">/</span>
            <span onClick={() => navigate('/session/scanning')}>Scanning & Information Gathering</span>
            <span className="separator">/</span>
            <span>{currentTool.name}</span>
          </div>
          
          <div className="tool-title">
            <span className="tool-icon">{currentTool.icon}</span>
            <h1>{currentTool.name}</h1>
          </div>
          
          <p>{currentTool.description}</p>
        </div>

        {/* Tool Interface */}
        <div className="tool-interface">
          <div className="input-section">
            <div className="input-group">
              <input
                type="text"
                className="target-input"
                placeholder={currentTool.placeholder}
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                disabled={isScanning}
              />
              <button
                className="btn btn-primary run-btn"
                onClick={handleRunScan}
                disabled={isScanning || !target.trim()}
              >
                {isScanning ? (
                  <>
                    <span className="spinner"></span>
                    Running Scan...
                  </>
                ) : (
                  <>
                    🔍 Run Scan
                  </>
                )}
              </button>
            </div>
            
            <div className="mode-switch">
              <button className="btn btn-secondary" onClick={switchToCLI}>
                ⌨️ Switch to CLI Mode
              </button>
            </div>
          </div>

          {/* Results Section */}
          <div className="results-section">
            <div className="results-header">
              <h3>Results</h3>
              <div className="results-actions">
                {results && downloadUrl && (
                  <button className="btn btn-secondary download-btn" onClick={handleDownload}>
                    📥 Download Results
                  </button>
                )}
              </div>
            </div>
            
            <div className="results-output">
              <pre>{results || 'No results yet. Enter a target and click "Run Scan".'}</pre>
            </div>
            
            {isScanning && (
              <div className="scan-status">
                <div className="status-indicator scanning"></div>
                <span>Scanning in progress...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolGUI;
