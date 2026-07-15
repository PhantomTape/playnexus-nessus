import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result }) => {
  if (!result) {
    return (
      <div className="results-panel radar-glass-panel">
        <h2 className="panel-title radar-text">Scan Results</h2>
        <div className="empty-state">
          <div className="empty-icon">📡</div>
          <h3>No Results Yet</h3>
          <p>Start a Nessus scan to discover vulnerabilities.</p>
        </div>
      </div>
    );
  }

  const formatDuration = (ms?: number) => {
    if (!ms) return 'N/A';
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    return minutes > 0 ? `${minutes}m ${seconds % 60}s` : `${seconds}s`;
  };

  const vulnsBySeverity = result.vulnerabilities?.reduce((acc: any, v: any) => {
    acc[v.severity] = (acc[v.severity] || 0) + 1;
    return acc;
  }, {}) || {};

  return (
    <div className="results-panel radar-glass-panel">
      <h2 className="panel-title radar-text">Scan Results</h2>
      <div className="results-summary">
        <div className="summary-item">
          <strong>Status:</strong> 
          <span className={`status-${result.status}`}>{result.status}</span>
        </div>
        {result.duration && (
          <div className="summary-item">
            <strong>Duration:</strong> {formatDuration(result.duration)}
          </div>
        )}
        {result.hosts && (
          <div className="summary-item">
            <strong>Hosts Scanned:</strong> {result.hosts.length}
          </div>
        )}
        {result.vulnerabilities && (
          <div className="summary-item">
            <strong>Vulnerabilities Found:</strong> {result.vulnerabilities.length}
          </div>
        )}
        {Object.keys(vulnsBySeverity).length > 0 && (
          <div className="summary-item">
            <strong>By Severity:</strong>
            {Object.entries(vulnsBySeverity).map(([sev, count]: [string, any]) => (
              <span key={sev} className={`severity-badge severity-${sev}`}>
                {sev}: {count}
              </span>
            ))}
          </div>
        )}
        {result.scanName && (
          <div className="summary-item">
            <strong>Scan:</strong> {result.scanName}
          </div>
        )}
      </div>

      <div className="results-content">
        {result.hosts && result.hosts.length > 0 ? (
          <div className="hosts-section">
            <h3 className="section-title">📡 Scanned Hosts</h3>
            <div className="hosts-list">
              {result.hosts.map((host: any, index: number) => (
                <div key={index} className="host-card">
                  <div className="host-header">
                    <div className="host-ip">{host.ip}</div>
                    <div className="host-risk">Risk Score: {host.riskScore}</div>
                  </div>
                  <div className="host-details">
                    {host.hostname && (
                      <div className="detail-row">
                        <span className="detail-label">Hostname:</span>
                        <span className="detail-value">{host.hostname}</span>
                      </div>
                    )}
                    {host.os && (
                      <div className="detail-row">
                        <span className="detail-label">OS:</span>
                        <span className="detail-value">{host.os}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">Vulnerabilities:</span>
                      <span className="detail-value">{host.vulnerabilities.length}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {result.vulnerabilities && result.vulnerabilities.length > 0 ? (
          <div className="vulnerabilities-section">
            <h3 className="section-title">⚠️ Vulnerabilities</h3>
            <div className="vulnerabilities-list">
              {result.vulnerabilities.map((vuln: any, index: number) => (
                <div key={index} className={`vuln-card severity-${vuln.severity}`}>
                  <div className="vuln-header">
                    <div className="vuln-name">{vuln.name}</div>
                    <div className={`vuln-severity severity-${vuln.severity}`}>
                      {vuln.severity.toUpperCase()}
                    </div>
                  </div>
                  <div className="vuln-details">
                    <div className="detail-row">
                      <span className="detail-label">Plugin ID:</span>
                      <span className="detail-value code-text">{vuln.pluginId}</span>
                    </div>
                    {vuln.cvssScore && (
                      <div className="detail-row">
                        <span className="detail-label">CVSS Score:</span>
                        <span className="detail-value">{vuln.cvssScore}</span>
                      </div>
                    )}
                    {vuln.cve && vuln.cve.length > 0 && (
                      <div className="detail-row">
                        <span className="detail-label">CVE:</span>
                        <span className="detail-value code-text">{vuln.cve.join(', ')}</span>
                      </div>
                    )}
                    {vuln.affectedHosts && vuln.affectedHosts.length > 0 && (
                      <div className="detail-row">
                        <span className="detail-label">Affected Hosts:</span>
                        <span className="detail-value">{vuln.affectedHosts.join(', ')}</span>
                      </div>
                    )}
                    <div className="detail-row">
                      <span className="detail-label">Description:</span>
                      <span className="detail-value">{vuln.description}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Solution:</span>
                      <span className="detail-value">{vuln.solution}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : result.status === 'completed' ? (
          <div className="empty-state">
            <div className="empty-icon">✅</div>
            <h3>No Vulnerabilities Found</h3>
            <p>The scan completed successfully with no findings.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
};
