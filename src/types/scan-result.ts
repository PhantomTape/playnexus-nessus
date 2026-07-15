export interface NessusResult {
  id: string;
  scanName: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: NessusVulnerability[];
  hosts: NessusHost[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface NessusVulnerability {
  id: string;
  pluginId: string;
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  description: string;
  solution: string;
  cvssScore?: number;
  cve?: string[];
  affectedHosts: string[];
  timestamp: Date;
}

export interface NessusHost {
  id: string;
  ip: string;
  hostname?: string;
  os?: string;
  vulnerabilities: string[];
  riskScore: number;
}

export interface NessusOptions {
  scanName: string;
  target: string;
  policy?: string;
  credentials?: {
    username: string;
    password: string;
  };
  ports?: string;
  verbose?: boolean;
}

