import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import ToolsList from './components/ToolsList';
import ToolGUI from './components/ToolGUI';
import ToolCLI from './components/ToolCLI';
import Home from './components/Home';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/session/scanning" element={<ToolsList />} />
          <Route path="/session/scanning/:toolId" element={<ToolGUI />} />
          <Route path="/session/scanning/:toolId/cli" element={<ToolCLI />} />
          <Route path="/home" element={<Home />} />
          <Route path="/tools-scan" element={<ToolsList />} />
          <Route path="/" element={<Navigate to="/home" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
