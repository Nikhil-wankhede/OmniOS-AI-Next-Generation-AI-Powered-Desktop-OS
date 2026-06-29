'use client';

import React, { useState } from 'react';
import styles from './apps.module.css';

const SECURITY_ITEMS = [
  { id: 'firewall', name: 'Firewall', icon: '🔥', status: 'active', desc: 'Network protection active' },
  { id: 'antivirus', name: 'AI Malware Scanner', icon: '🛡️', status: 'active', desc: 'Real-time protection on' },
  { id: 'encryption', name: 'Disk Encryption', icon: '🔐', status: 'active', desc: 'Full disk encryption (LUKS2)' },
  { id: 'tpm', name: 'TPM 2.0', icon: '🔑', status: 'active', desc: 'Trusted Platform Module active' },
  { id: 'secureboot', name: 'Secure Boot', icon: '✅', status: 'active', desc: 'UEFI Secure Boot enabled' },
  { id: 'sandbox', name: 'App Sandbox', icon: '📦', status: 'active', desc: 'All apps sandboxed by default' },
  { id: 'vpn', name: 'VPN', icon: '🌐', status: 'inactive', desc: 'No VPN connected' },
  { id: 'zerotrust', name: 'Zero Trust', icon: '🏰', status: 'active', desc: 'Zero Trust architecture enabled' },
];

const THREATS = [
  { id: 't1', name: 'Phishing attempt blocked', severity: 'medium', time: '2 hours ago', source: 'email' },
  { id: 't2', name: 'Suspicious network activity', severity: 'low', time: '5 hours ago', source: 'network' },
  { id: 't3', name: 'Outdated package detected', severity: 'low', time: '1 day ago', source: 'packages' },
];

export default function SecurityCenter() {
  const [scanProgress, setScanProgress] = useState(100);
  const [isScanning, setIsScanning] = useState(false);

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsScanning(false);
          return 100;
        }
        return prev + 2;
      });
    }, 100);
  };

  return (
    <div className={styles.securityCenter}>
      {/* Security Score */}
      <div className={styles.securityScore}>
        <div className={styles.scoreCircle}>
          <svg width="120" height="120" viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="52" fill="none" stroke="var(--border-subtle)" strokeWidth="8" />
            <circle
              cx="60" cy="60" r="52" fill="none"
              stroke="var(--color-success)" strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 52 * 0.92} ${2 * Math.PI * 52}`}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
            />
          </svg>
          <div className={styles.scoreValue}>
            <span className={styles.scoreNumber}>92</span>
            <span className={styles.scoreLabel}>Security Score</span>
          </div>
        </div>
        <div className={styles.scoreInfo}>
          <h3>System Protected</h3>
          <p>Your system is well-protected. AI security is actively monitoring for threats.</p>
          <button
            className={styles.scanBtn}
            onClick={startScan}
            disabled={isScanning}
          >
            {isScanning ? `Scanning... ${scanProgress}%` : '🔍 Run Full Scan'}
          </button>
          {isScanning && (
            <div className={styles.scanBar}>
              <div className={styles.scanFill} style={{ width: `${scanProgress}%` }} />
            </div>
          )}
        </div>
      </div>

      {/* Security Items */}
      <div className={styles.securityGrid}>
        {SECURITY_ITEMS.map(item => (
          <div key={item.id} className={styles.securityItem}>
            <span className={styles.securityItemIcon}>{item.icon}</span>
            <div className={styles.securityItemInfo}>
              <span className={styles.securityItemName}>{item.name}</span>
              <span className={styles.securityItemDesc}>{item.desc}</span>
            </div>
            <span className={`${styles.securityStatus} ${item.status === 'active' ? styles.statusActive : styles.statusInactive}`}>
              {item.status === 'active' ? '✓ Active' : '○ Inactive'}
            </span>
          </div>
        ))}
      </div>

      {/* Recent Threats */}
      <div className={styles.threatSection}>
        <h3 className={styles.threatTitle}>Recent Activity</h3>
        {THREATS.map(threat => (
          <div key={threat.id} className={styles.threatItem}>
            <span className={`${styles.threatDot} ${threat.severity === 'medium' ? styles.threatMedium : styles.threatLow}`} />
            <div className={styles.threatInfo}>
              <span className={styles.threatName}>{threat.name}</span>
              <span className={styles.threatMeta}>{threat.source} • {threat.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
