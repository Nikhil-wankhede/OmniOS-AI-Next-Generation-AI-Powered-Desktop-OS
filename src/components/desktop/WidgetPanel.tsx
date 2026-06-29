'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useOS } from '@/context/OSContext';
import styles from './WidgetPanel.module.css';

export default function WidgetPanel() {
  const { state, dispatch } = useOS();
  const [time, setTime] = useState(new Date());
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        const taskbar = document.querySelector('[class*="taskbar"]');
        if (taskbar && taskbar.contains(e.target as Node)) return;
        dispatch({ type: 'CLOSE_ALL_PANELS' });
      }
    };
    if (state.showWidgetPanel) {
      setTimeout(() => document.addEventListener('mousedown', handleClick), 0);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [state.showWidgetPanel, dispatch]);

  if (!state.showWidgetPanel) return null;

  const greeting = () => {
    const h = time.getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div ref={panelRef} className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.greeting}>{greeting()}, Nikhil</h2>
        <span className={styles.date}>
          {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
        </span>
      </div>

      <div className={styles.widgetGrid}>
        {/* Clock Widget */}
        <div className={`${styles.widget} ${styles.widgetLarge}`}>
          <div className={styles.clockWidget}>
            <span className={styles.clockTime}>
              {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            <span className={styles.clockSeconds}>
              :{time.getSeconds().toString().padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Weather Widget */}
        <div className={styles.widget}>
          <div className={styles.widgetTitle}>🌤️ Weather</div>
          <div className={styles.weatherMain}>
            <span className={styles.weatherTemp}>24°C</span>
            <span className={styles.weatherDesc}>Partly Cloudy</span>
          </div>
          <div className={styles.weatherDetails}>
            <span>💧 65%</span>
            <span>💨 12 km/h</span>
          </div>
        </div>

        {/* AI Insights Widget */}
        <div className={styles.widget}>
          <div className={styles.widgetTitle}>🤖 AI Insights</div>
          <p className={styles.widgetText}>You have 3 unread emails and 2 pending tasks. Your system is performing optimally.</p>
          <button className={styles.widgetBtn} onClick={() => { dispatch({ type: 'CLOSE_ALL_PANELS' }); }}>
            Open AI Assistant
          </button>
        </div>

        {/* System Widget */}
        <div className={styles.widget}>
          <div className={styles.widgetTitle}>📊 System</div>
          <div className={styles.sysStats}>
            <div className={styles.sysStat}>
              <span className={styles.sysLabel}>CPU</span>
              <div className={styles.sysBar}><div className={styles.sysFill} style={{ width: `${state.systemStats.cpuUsage}%` }} /></div>
              <span className={styles.sysVal}>{state.systemStats.cpuUsage}%</span>
            </div>
            <div className={styles.sysStat}>
              <span className={styles.sysLabel}>RAM</span>
              <div className={styles.sysBar}><div className={styles.sysFill} style={{ width: `${(state.systemStats.ramUsage / state.systemStats.ramTotal) * 100}%` }} /></div>
              <span className={styles.sysVal}>{state.systemStats.ramUsage.toFixed(1)}G</span>
            </div>
            <div className={styles.sysStat}>
              <span className={styles.sysLabel}>GPU</span>
              <div className={styles.sysBar}><div className={styles.sysFill} style={{ width: `${state.systemStats.gpuUsage}%` }} /></div>
              <span className={styles.sysVal}>{state.systemStats.gpuUsage}%</span>
            </div>
          </div>
        </div>

        {/* Quick Notes */}
        <div className={styles.widget}>
          <div className={styles.widgetTitle}>🗒️ Quick Notes</div>
          <textarea className={styles.noteArea} placeholder="Type a note..." defaultValue="TODO: Review pull request for OmniOS AI v2.2" />
        </div>

        {/* Stocks Widget */}
        <div className={styles.widget}>
          <div className={styles.widgetTitle}>📈 Markets</div>
          <div className={styles.stockList}>
            <div className={styles.stock}>
              <span>AAPL</span><span className={styles.stockUp}>+1.2%</span>
            </div>
            <div className={styles.stock}>
              <span>GOOGL</span><span className={styles.stockUp}>+0.8%</span>
            </div>
            <div className={styles.stock}>
              <span>MSFT</span><span className={styles.stockDown}>-0.3%</span>
            </div>
            <div className={styles.stock}>
              <span>NVDA</span><span className={styles.stockUp}>+2.5%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
