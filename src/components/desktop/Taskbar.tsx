'use client';

import React, { useState, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import { PINNED_APPS } from '@/config/apps';
import styles from './Taskbar.module.css';

export default function Taskbar() {
  const { state, dispatch, openApp, focusWindow } = useOS();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (d: Date) => {
    return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const unreadCount = state.notifications.filter(n => !n.read).length;

  return (
    <div className={styles.taskbar}>
      {/* Left: Widget Button */}
      <div className={styles.left}>
        <button
          className={styles.widgetBtn}
          onClick={() => dispatch({ type: 'TOGGLE_WIDGET_PANEL' })}
          title="Widgets"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="3" width="7" height="7" rx="2" />
            <rect x="14" y="3" width="7" height="7" rx="2" />
            <rect x="3" y="14" width="7" height="7" rx="2" />
            <rect x="14" y="14" width="7" height="7" rx="2" />
          </svg>
        </button>
      </div>

      {/* Center: App Icons */}
      <div className={styles.center}>
        {/* Start Button */}
        <button
          className={`${styles.appIcon} ${styles.startBtn} ${state.showStartMenu ? styles.active : ''}`}
          onClick={() => dispatch({ type: 'TOGGLE_START_MENU' })}
          title="Start"
        >
          <div className={styles.omniLogo}>
            <svg width="20" height="20" viewBox="0 0 24 24">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#6C5CE7" />
                  <stop offset="50%" stopColor="#A29BFE" />
                  <stop offset="100%" stopColor="#00CEC9" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="10" fill="url(#logoGrad)" />
              <path d="M8 12 L11 15 L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
          </div>
        </button>

        {/* Search */}
        <button
          className={styles.searchBtn}
          onClick={() => dispatch({ type: 'TOGGLE_COMMAND_PALETTE' })}
          title="Search (Ctrl+Space)"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span className={styles.searchText}>Search</span>
        </button>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Pinned Apps */}
        {PINNED_APPS.map(app => {
          const openWindow = state.windows.find(w => w.appId === app.id);
          const isActive = openWindow && !openWindow.isMinimized;
          const isFocused = openWindow?.isFocused;
          return (
            <button
              key={app.id}
              className={`${styles.appIcon} ${isActive ? styles.active : ''} ${isFocused ? styles.focused : ''}`}
              onClick={() => {
                if (openWindow) {
                  if (openWindow.isFocused && !openWindow.isMinimized) {
                    dispatch({ type: 'MINIMIZE_WINDOW', payload: { windowId: openWindow.id } });
                  } else {
                    focusWindow(openWindow.id);
                  }
                } else {
                  openApp(app.id);
                }
              }}
              title={app.name}
            >
              <span className={styles.appEmoji}>{app.icon}</span>
              {openWindow && <div className={`${styles.indicator} ${isFocused ? styles.indicatorFocused : ''}`} />}
            </button>
          );
        })}

        {/* Divider */}
        {state.windows.filter(w => !PINNED_APPS.find(p => p.id === w.appId)).length > 0 && (
          <div className={styles.divider} />
        )}

        {/* Running (non-pinned) apps */}
        {state.windows
          .filter(w => !PINNED_APPS.find(p => p.id === w.appId))
          .map(win => (
            <button
              key={win.id}
              className={`${styles.appIcon} ${styles.active} ${win.isFocused ? styles.focused : ''}`}
              onClick={() => {
                if (win.isFocused && !win.isMinimized) {
                  dispatch({ type: 'MINIMIZE_WINDOW', payload: { windowId: win.id } });
                } else {
                  focusWindow(win.id);
                }
              }}
              title={win.title}
            >
              <span className={styles.appEmoji}>{win.icon}</span>
              <div className={`${styles.indicator} ${win.isFocused ? styles.indicatorFocused : ''}`} />
            </button>
          ))}
      </div>

      {/* Right: System Tray */}
      <div className={styles.right}>
        <button
          className={styles.trayBtn}
          onClick={() => dispatch({ type: 'TOGGLE_CONTROL_CENTER' })}
          title="Control Center"
        >
          <div className={styles.trayIcons}>
            {state.wifi && <span className={styles.trayIcon}>📶</span>}
            {state.bluetooth && <span className={styles.trayIcon}>🔵</span>}
            <span className={styles.trayIcon}>
              {state.volume > 50 ? '🔊' : state.volume > 0 ? '🔉' : '🔇'}
            </span>
            <span className={styles.batteryIcon}>
              {state.systemStats.batteryCharging ? '🔋' : '🪫'}
              <span className={styles.batteryText}>{state.systemStats.batteryLevel}%</span>
            </span>
          </div>
        </button>

        <button
          className={`${styles.trayBtn} ${styles.notifBtn}`}
          onClick={() => dispatch({ type: 'TOGGLE_NOTIFICATION_CENTER' })}
          title="Notifications"
        >
          <div className={styles.clockArea}>
            <span className={styles.time}>{formatTime(time)}</span>
            <span className={styles.date}>{formatDate(time)}</span>
          </div>
          {unreadCount > 0 && <span className={styles.badge}>{unreadCount}</span>}
        </button>
      </div>
    </div>
  );
}
