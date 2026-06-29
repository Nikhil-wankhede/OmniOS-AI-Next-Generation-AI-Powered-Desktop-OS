'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import { APP_REGISTRY } from '@/config/apps';
import styles from './StartMenu.module.css';

export default function StartMenu() {
  const { state, dispatch, openApp } = useOS();
  const [search, setSearch] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.showStartMenu && inputRef.current) {
      inputRef.current.focus();
    }
    setSearch('');
  }, [state.showStartMenu]);

  // Close when clicking outside
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        const taskbar = document.querySelector('[class*="taskbar"]');
        if (taskbar && taskbar.contains(e.target as Node)) return;
        dispatch({ type: 'CLOSE_ALL_PANELS' });
      }
    };
    if (state.showStartMenu) {
      setTimeout(() => document.addEventListener('mousedown', handleClick), 0);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [state.showStartMenu, dispatch]);

  const filteredApps = useMemo(() => {
    if (!search) return APP_REGISTRY;
    const q = search.toLowerCase();
    return APP_REGISTRY.filter(a =>
      a.name.toLowerCase().includes(q) || a.category.toLowerCase().includes(q)
    );
  }, [search]);

  const pinnedApps = APP_REGISTRY.filter(a => a.isPinned);
  const recentApps = APP_REGISTRY.slice(0, 6);

  if (!state.showStartMenu) return null;

  return (
    <div className={styles.overlay}>
      <div ref={menuRef} className={styles.startMenu}>
        {/* Search */}
        <div className={styles.searchBar}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search apps, files, settings..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {search ? (
          /* Search Results */
          <div className={styles.searchResults}>
            <h3 className={styles.sectionTitle}>Search Results</h3>
            <div className={styles.appGrid}>
              {filteredApps.map(app => (
                <button
                  key={app.id}
                  className={styles.appItem}
                  onClick={() => openApp(app.id)}
                >
                  <span className={styles.appIcon}>{app.icon}</span>
                  <span className={styles.appName}>{app.name}</span>
                </button>
              ))}
              {filteredApps.length === 0 && (
                <p className={styles.noResults}>No results found for &quot;{search}&quot;</p>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Pinned Apps */}
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>Pinned</h3>
                <button className={styles.allAppsBtn}>
                  All apps
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
              <div className={styles.pinnedGrid}>
                {pinnedApps.map(app => (
                  <button
                    key={app.id}
                    className={styles.pinnedItem}
                    onClick={() => openApp(app.id)}
                  >
                    <span className={styles.pinnedIcon}>{app.icon}</span>
                    <span className={styles.pinnedName}>{app.name}</span>
                  </button>
                ))}
                {/* Extra pinned items for visual completeness */}
                {APP_REGISTRY.filter(a => !a.isPinned).slice(0, 8 - pinnedApps.length).map(app => (
                  <button
                    key={app.id}
                    className={styles.pinnedItem}
                    onClick={() => openApp(app.id)}
                  >
                    <span className={styles.pinnedIcon}>{app.icon}</span>
                    <span className={styles.pinnedName}>{app.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Recommended */}
            <div className={styles.section}>
              <div className={styles.sectionHeader}>
                <h3 className={styles.sectionTitle}>Recommended</h3>
                <button className={styles.allAppsBtn}>
                  More
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
              <div className={styles.recentList}>
                {recentApps.map(app => (
                  <button
                    key={app.id}
                    className={styles.recentItem}
                    onClick={() => openApp(app.id)}
                  >
                    <span className={styles.recentIcon}>{app.icon}</span>
                    <div className={styles.recentInfo}>
                      <span className={styles.recentName}>{app.name}</span>
                      <span className={styles.recentMeta}>Recently opened</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Footer */}
        <div className={styles.footer}>
          <button className={styles.footerBtn}>
            <span className={styles.avatar}>👤</span>
            <span>Nikhil</span>
          </button>
          <button
            className={styles.powerBtn}
            onClick={() => dispatch({ type: 'LOCK_SCREEN' })}
            title="Power options"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
              <line x1="12" y1="2" x2="12" y2="12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
