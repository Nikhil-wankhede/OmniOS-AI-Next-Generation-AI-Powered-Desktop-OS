'use client';

import React, { useState, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import styles from './apps.module.css';

export default function SystemMonitor() {
  const { state } = useOS();
  const [cpuHistory, setCpuHistory] = useState<number[]>(Array(30).fill(0));
  const [ramHistory, setRamHistory] = useState<number[]>(Array(30).fill(0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCpuHistory(prev => [...prev.slice(1), Math.random() * 30 + 8]);
      setRamHistory(prev => [...prev.slice(1), Math.random() * 5 + 12]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const PROCESSES = [
    { pid: 1, name: 'systemd', user: 'root', cpu: 0.1, mem: 0.2, status: 'running' },
    { pid: 245, name: 'omnishell', user: 'nikhil', cpu: 2.3, mem: 1.5, status: 'running' },
    { pid: 312, name: 'ai-inference', user: 'nikhil', cpu: 15.7, mem: 8.2, status: 'running' },
    { pid: 456, name: 'firefox', user: 'nikhil', cpu: 5.2, mem: 6.1, status: 'running' },
    { pid: 567, name: 'file-manager', user: 'nikhil', cpu: 0.4, mem: 0.8, status: 'running' },
    { pid: 678, name: 'wayland-compositor', user: 'root', cpu: 3.1, mem: 2.4, status: 'running' },
    { pid: 789, name: 'vscode', user: 'nikhil', cpu: 8.1, mem: 4.4, status: 'running' },
    { pid: 890, name: 'docker-engine', user: 'root', cpu: 1.2, mem: 3.2, status: 'running' },
  ];

  const renderMiniGraph = (data: number[], color: string, max: number) => {
    const width = 240;
    const height = 60;
    const points = data.map((v, i) => `${(i / (data.length - 1)) * width},${height - (v / max) * height}`).join(' ');
    const areaPoints = `0,${height} ${points} ${width},${height}`;
    return (
      <svg width={width} height={height} className={styles.miniGraph}>
        <defs>
          <linearGradient id={`grad-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill={`url(#grad-${color})`} />
        <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" />
      </svg>
    );
  };

  return (
    <div className={styles.sysMonitor}>
      {/* Overview Cards */}
      <div className={styles.monitorCards}>
        <div className={styles.monitorCard}>
          <div className={styles.monitorCardHeader}>
            <span>CPU</span>
            <span className={styles.monitorValue}>{cpuHistory[cpuHistory.length - 1]?.toFixed(0) || state.systemStats.cpuUsage}%</span>
          </div>
          {renderMiniGraph(cpuHistory, '#6C5CE7', 100)}
          <span className={styles.monitorLabel}>12th Gen Intel i9-12900K</span>
        </div>

        <div className={styles.monitorCard}>
          <div className={styles.monitorCardHeader}>
            <span>Memory</span>
            <span className={styles.monitorValue}>{state.systemStats.ramUsage.toFixed(1)} GB</span>
          </div>
          {renderMiniGraph(ramHistory, '#00CEC9', 100)}
          <span className={styles.monitorLabel}>{state.systemStats.ramUsage.toFixed(1)} / {state.systemStats.ramTotal} GB</span>
        </div>

        <div className={styles.monitorCard}>
          <div className={styles.monitorCardHeader}>
            <span>GPU</span>
            <span className={styles.monitorValue}>{state.systemStats.gpuUsage}%</span>
          </div>
          <div className={styles.monitorBar}>
            <div className={styles.monitorFill} style={{ width: `${state.systemStats.gpuUsage}%`, background: '#A29BFE' }} />
          </div>
          <span className={styles.monitorLabel}>NVIDIA RTX 4090 • 42°C</span>
        </div>

        <div className={styles.monitorCard}>
          <div className={styles.monitorCardHeader}>
            <span>Network</span>
            <span className={styles.monitorValue}>↑{state.systemStats.networkUp} ↓{state.systemStats.networkDown}</span>
          </div>
          <div className={styles.monitorBar}>
            <div className={styles.monitorFill} style={{ width: '30%', background: '#00B894' }} />
          </div>
          <span className={styles.monitorLabel}>MB/s • Ethernet Connected</span>
        </div>
      </div>

      {/* Process Table */}
      <div className={styles.processTable}>
        <h3 className={styles.processTitle}>Processes</h3>
        <div className={styles.processHeader}>
          <span className={styles.processCol}>PID</span>
          <span className={styles.processCol} style={{ flex: 2 }}>Name</span>
          <span className={styles.processCol}>User</span>
          <span className={styles.processCol}>CPU%</span>
          <span className={styles.processCol}>MEM%</span>
          <span className={styles.processCol}>Status</span>
        </div>
        {PROCESSES.map(proc => (
          <div key={proc.pid} className={styles.processRow}>
            <span className={styles.processCol}>{proc.pid}</span>
            <span className={styles.processCol} style={{ flex: 2, fontWeight: 500 }}>{proc.name}</span>
            <span className={styles.processCol}>{proc.user}</span>
            <span className={styles.processCol} style={{ color: proc.cpu > 10 ? 'var(--color-warning)' : undefined }}>{proc.cpu}</span>
            <span className={styles.processCol}>{proc.mem}</span>
            <span className={styles.processCol}>
              <span className={styles.statusDot} style={{ background: 'var(--color-success)' }} />
              {proc.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
