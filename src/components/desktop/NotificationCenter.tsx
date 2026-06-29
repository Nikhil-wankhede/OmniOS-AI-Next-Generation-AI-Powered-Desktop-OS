'use client';

import React, { useRef, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import styles from './NotificationCenter.module.css';

export default function NotificationCenter() {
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
    if (state.showNotificationCenter) {
      setTimeout(() => document.addEventListener('mousedown', handleClick), 0);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [state.showNotificationCenter, dispatch]);

  if (!state.showNotificationCenter) return null;

  const timeAgo = (date: Date) => {
    const diff = Date.now() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div ref={panelRef} className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>Notifications</h2>
        {state.notifications.length > 0 && (
          <button
            className={styles.clearBtn}
            onClick={() => dispatch({ type: 'CLEAR_NOTIFICATIONS' })}
          >
            Clear all
          </button>
        )}
      </div>

      <div className={styles.list}>
        {state.notifications.length === 0 ? (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>🔔</span>
            <p>No notifications</p>
          </div>
        ) : (
          state.notifications.map(notif => (
            <div key={notif.id} className={styles.notification}>
              <div className={styles.notifIcon}>
                <span>{notif.icon}</span>
              </div>
              <div className={styles.notifContent}>
                <div className={styles.notifHeader}>
                  <span className={styles.notifTitle}>{notif.title}</span>
                  <span className={styles.notifTime}>{timeAgo(notif.time)}</span>
                </div>
                <p className={styles.notifMessage}>{notif.message}</p>
              </div>
              <button
                className={styles.dismissBtn}
                onClick={() => dispatch({ type: 'DISMISS_NOTIFICATION', payload: { notificationId: notif.id } })}
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>

      {/* Calendar Mini */}
      <div className={styles.calendar}>
        <div className={styles.calendarHeader}>
          <span className={styles.calendarMonth}>
            {new Date().toLocaleDateString([], { month: 'long', year: 'numeric' })}
          </span>
        </div>
        <div className={styles.calendarGrid}>
          {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => (
            <span key={d} className={styles.calendarDay}>{d}</span>
          ))}
          {Array.from({ length: new Date(new Date().getFullYear(), new Date().getMonth(), 1).getDay() }, (_, i) => (
            <span key={`empty-${i}`} className={styles.calendarDate} />
          ))}
          {Array.from(
            { length: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() },
            (_, i) => {
              const day = i + 1;
              const isToday = day === new Date().getDate();
              return (
                <span
                  key={day}
                  className={`${styles.calendarDate} ${isToday ? styles.today : ''}`}
                >
                  {day}
                </span>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}
