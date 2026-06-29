'use client';

import React, { useRef, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import styles from './ControlCenter.module.css';

export default function ControlCenter() {
  const { state, dispatch } = useOS();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        const taskbar = document.querySelector('[class*="taskbar"]');
        if (taskbar && taskbar.contains(e.target as Node)) return;
        dispatch({ type: 'CLOSE_ALL_PANELS' });
      }
    };
    if (state.showControlCenter) {
      setTimeout(() => document.addEventListener('mousedown', handleClick), 0);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [state.showControlCenter, dispatch]);

  if (!state.showControlCenter) return null;

  return (
    <div ref={panelRef} className={styles.panel}>
      {/* Quick Toggles */}
      <div className={styles.toggleGrid}>
        <button
          className={`${styles.toggle} ${state.wifi ? styles.active : ''}`}
          onClick={() => dispatch({ type: 'TOGGLE_WIFI' })}
        >
          <span className={styles.toggleIcon}>📶</span>
          <div className={styles.toggleInfo}>
            <span className={styles.toggleLabel}>Wi-Fi</span>
            <span className={styles.toggleStatus}>{state.wifi ? 'Connected' : 'Off'}</span>
          </div>
        </button>

        <button
          className={`${styles.toggle} ${state.bluetooth ? styles.active : ''}`}
          onClick={() => dispatch({ type: 'TOGGLE_BLUETOOTH' })}
        >
          <span className={styles.toggleIcon}>🔵</span>
          <div className={styles.toggleInfo}>
            <span className={styles.toggleLabel}>Bluetooth</span>
            <span className={styles.toggleStatus}>{state.bluetooth ? 'On' : 'Off'}</span>
          </div>
        </button>

        <button
          className={`${styles.toggle} ${state.doNotDisturb ? styles.active : ''}`}
          onClick={() => dispatch({ type: 'TOGGLE_DND' })}
        >
          <span className={styles.toggleIcon}>🌙</span>
          <div className={styles.toggleInfo}>
            <span className={styles.toggleLabel}>Focus</span>
            <span className={styles.toggleStatus}>{state.doNotDisturb ? 'On' : 'Off'}</span>
          </div>
        </button>

        <button className={styles.toggle}>
          <span className={styles.toggleIcon}>✈️</span>
          <div className={styles.toggleInfo}>
            <span className={styles.toggleLabel}>Airplane</span>
            <span className={styles.toggleStatus}>Off</span>
          </div>
        </button>

        <button
          className={`${styles.toggle} ${styles.active}`}
          onClick={() => dispatch({
            type: 'SET_THEME',
            payload: state.theme === 'dark' ? 'light' : 'dark'
          })}
        >
          <span className={styles.toggleIcon}>{state.theme === 'dark' ? '🌙' : '☀️'}</span>
          <div className={styles.toggleInfo}>
            <span className={styles.toggleLabel}>Theme</span>
            <span className={styles.toggleStatus}>{state.theme === 'dark' ? 'Dark' : 'Light'}</span>
          </div>
        </button>

        <button className={styles.toggle}>
          <span className={styles.toggleIcon}>📍</span>
          <div className={styles.toggleInfo}>
            <span className={styles.toggleLabel}>Location</span>
            <span className={styles.toggleStatus}>On</span>
          </div>
        </button>
      </div>

      {/* Sliders */}
      <div className={styles.sliders}>
        <div className={styles.slider}>
          <span className={styles.sliderIcon}>🔆</span>
          <input
            type="range"
            min="0"
            max="100"
            value={state.brightness}
            onChange={e => dispatch({ type: 'SET_BRIGHTNESS', payload: Number(e.target.value) })}
            className={styles.sliderInput}
          />
          <span className={styles.sliderValue}>{state.brightness}%</span>
        </div>
        <div className={styles.slider}>
          <span className={styles.sliderIcon}>🔊</span>
          <input
            type="range"
            min="0"
            max="100"
            value={state.volume}
            onChange={e => dispatch({ type: 'SET_VOLUME', payload: Number(e.target.value) })}
            className={styles.sliderInput}
          />
          <span className={styles.sliderValue}>{state.volume}%</span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.statLabel}>CPU</span>
          <div className={styles.statBar}>
            <div className={styles.statFill} style={{ width: `${state.systemStats.cpuUsage}%` }} />
          </div>
          <span className={styles.statValue}>{state.systemStats.cpuUsage}%</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>RAM</span>
          <div className={styles.statBar}>
            <div className={styles.statFill} style={{ width: `${(state.systemStats.ramUsage / state.systemStats.ramTotal) * 100}%` }} />
          </div>
          <span className={styles.statValue}>{state.systemStats.ramUsage.toFixed(1)}GB</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statLabel}>GPU</span>
          <div className={styles.statBar}>
            <div className={styles.statFill} style={{ width: `${state.systemStats.gpuUsage}%` }} />
          </div>
          <span className={styles.statValue}>{state.systemStats.gpuUsage}%</span>
        </div>
      </div>

      {/* Battery */}
      <div className={styles.battery}>
        <div className={styles.batteryInfo}>
          <span>{state.systemStats.batteryCharging ? '🔋' : '🪫'}</span>
          <span className={styles.batteryLevel}>{state.systemStats.batteryLevel}%</span>
          <span className={styles.batteryStatus}>
            {state.systemStats.batteryCharging ? 'Charging' : 'On Battery'}
          </span>
        </div>
        <div className={styles.batteryBar}>
          <div
            className={styles.batteryFill}
            style={{
              width: `${state.systemStats.batteryLevel}%`,
              background: state.systemStats.batteryLevel > 20 ? 'var(--color-success)' : 'var(--color-error)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
