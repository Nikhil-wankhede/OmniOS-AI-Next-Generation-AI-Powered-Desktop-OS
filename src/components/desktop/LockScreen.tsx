'use client';

import React, { useState, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import styles from './LockScreen.module.css';

export default function LockScreen() {
  const { dispatch } = useOS();
  const [time, setTime] = useState(new Date());
  const [password, setPassword] = useState('');
  const [showInput, setShowInput] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: 'UNLOCK_SCREEN' });
  };

  return (
    <div
      className={styles.lockScreen}
      onClick={() => setShowInput(true)}
      onKeyDown={() => setShowInput(true)}
    >
      <div className={styles.lockBg} />
      <div className={styles.content}>
        <div className={styles.timeDisplay}>
          <span className={styles.lockTime}>
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <span className={styles.lockDate}>
            {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
          </span>
        </div>

        {showInput ? (
          <div className={styles.loginArea}>
            <div className={styles.avatar}>👤</div>
            <span className={styles.userName}>Nikhil</span>
            <form onSubmit={handleUnlock} className={styles.loginForm}>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className={styles.passwordInput}
                autoFocus
              />
              <button type="submit" className={styles.unlockBtn}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </form>
            <div className={styles.loginOptions}>
              <button className={styles.loginOption}>🔑 Face ID</button>
              <button className={styles.loginOption}>👆 Fingerprint</button>
            </div>
          </div>
        ) : (
          <p className={styles.hint}>Click or press any key to unlock</p>
        )}
      </div>
    </div>
  );
}
