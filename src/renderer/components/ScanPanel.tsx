import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onScanStart: (options: any) => void;
  onScanStop: () => void;
  isScanning: boolean;
  progress: number;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onScanStart, onScanStop, isScanning, progress }) => {
  const [scanName, setScanName] = useState('Nessus Vulnerability Scan');
  const [target, setTarget] = useState('192.168.1.1');
  const [policy, setPolicy] = useState('Basic Network Scan');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [ports, setPorts] = useState('');
  const [verbose, setVerbose] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isScanning) {
      onScanStop();
    } else {
      onScanStart({
        scanName,
        target,
        policy: policy || undefined,
        credentials: username && password ? { username, password } : undefined,
        ports: ports || undefined,
        verbose
      });
    }
  };

  return (
    <div className="scan-panel radar-glass-panel">
      <h2 className="panel-title radar-text">Nessus Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Scan Name</label>
          <input 
            type="text" 
            value={scanName} 
            onChange={(e) => setScanName(e.target.value)} 
            placeholder="Scan Name" 
            className="radar-input" 
            disabled={isScanning} 
            required 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Target</label>
          <input 
            type="text" 
            value={target} 
            onChange={(e) => setTarget(e.target.value)} 
            placeholder="192.168.1.1 or 192.168.1.0/24" 
            className="radar-input" 
            disabled={isScanning} 
            required 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Scan Policy</label>
          <select 
            value={policy} 
            onChange={(e) => setPolicy(e.target.value)} 
            className="radar-input radar-select" 
            disabled={isScanning}
          >
            <option value="Basic Network Scan">Basic Network Scan</option>
            <option value="Web App Tests">Web App Tests</option>
            <option value="Credentialed Patch Audit">Credentialed Patch Audit</option>
            <option value="Malware Scan">Malware Scan</option>
            <option value="PCI Quarterly External Scan">PCI Quarterly External Scan</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Ports (optional, comma-separated)</label>
          <input 
            type="text" 
            value={ports} 
            onChange={(e) => setPorts(e.target.value)} 
            placeholder="80,443,22,3389" 
            className="radar-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Username (optional, for credentialed scan)</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            placeholder="admin" 
            className="radar-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group">
          <label className="form-label">Password (optional)</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="password" 
            className="radar-input" 
            disabled={isScanning} 
          />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              checked={verbose} 
              onChange={(e) => setVerbose(e.target.checked)} 
              disabled={isScanning} 
              className="radar-checkbox" 
            />
            <span>Verbose Output</span>
          </label>
        </div>
        {isScanning && (
          <div className="progress-container">
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <span className="progress-text">{progress}%</span>
          </div>
        )}
        <button 
          type="submit" 
          className={`scan-button ${isScanning ? 'pulsing' : ''}`}
        >
          {isScanning ? 'Stop Scan' : 'Start Nessus Scan'}
        </button>
      </form>
    </div>
  );
};
