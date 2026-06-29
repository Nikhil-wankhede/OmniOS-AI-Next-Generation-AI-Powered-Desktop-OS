'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import { APP_REGISTRY } from '@/config/apps';
import styles from './CommandPalette.module.css';

interface Command {
  id: string;
  title: string;
  subtitle?: string;
  icon: string;
  action: () => void;
  category: string;
}

export default function CommandPalette() {
  const { state, dispatch, openApp } = useOS();
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.showCommandPalette && inputRef.current) {
      inputRef.current.focus();
    }
    setSearch('');
    setSelectedIndex(0);
  }, [state.showCommandPalette]);

  // Keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
        e.preventDefault();
        dispatch({ type: 'TOGGLE_COMMAND_PALETTE' });
      }
      if (e.key === 'Escape' && state.showCommandPalette) {
        dispatch({ type: 'CLOSE_ALL_PANELS' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch, state.showCommandPalette]);

  const commands: Command[] = useMemo(() => {
    const cmds: Command[] = [];

    // App launchers
    APP_REGISTRY.forEach(app => {
      cmds.push({
        id: `app-${app.id}`,
        title: app.name,
        subtitle: `Open ${app.name}`,
        icon: app.icon,
        action: () => openApp(app.id),
        category: 'Applications',
      });
    });

    // System commands
    cmds.push(
      {
        id: 'cmd-theme',
        title: `Switch to ${state.theme === 'dark' ? 'Light' : 'Dark'} Mode`,
        icon: state.theme === 'dark' ? '☀️' : '🌙',
        action: () => dispatch({ type: 'SET_THEME', payload: state.theme === 'dark' ? 'light' : 'dark' }),
        category: 'System',
      },
      {
        id: 'cmd-lock',
        title: 'Lock Screen',
        icon: '🔒',
        action: () => dispatch({ type: 'LOCK_SCREEN' }),
        category: 'System',
      },
      {
        id: 'cmd-wifi',
        title: `${state.wifi ? 'Disable' : 'Enable'} Wi-Fi`,
        icon: '📶',
        action: () => dispatch({ type: 'TOGGLE_WIFI' }),
        category: 'System',
      },
      {
        id: 'cmd-bluetooth',
        title: `${state.bluetooth ? 'Disable' : 'Enable'} Bluetooth`,
        icon: '🔵',
        action: () => dispatch({ type: 'TOGGLE_BLUETOOTH' }),
        category: 'System',
      },
      {
        id: 'cmd-dnd',
        title: `${state.doNotDisturb ? 'Disable' : 'Enable'} Do Not Disturb`,
        icon: '🌙',
        action: () => dispatch({ type: 'TOGGLE_DND' }),
        category: 'System',
      },
    );

    return cmds;
  }, [state.theme, state.wifi, state.bluetooth, state.doNotDisturb, dispatch, openApp]);

  const filtered = useMemo(() => {
    if (!search) return commands.slice(0, 12);
    const q = search.toLowerCase();
    return commands.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.subtitle?.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q)
    );
  }, [search, commands]);

  // Group by category
  const grouped = useMemo(() => {
    const groups: Record<string, Command[]> = {};
    filtered.forEach(cmd => {
      if (!groups[cmd.category]) groups[cmd.category] = [];
      groups[cmd.category].push(cmd);
    });
    return groups;
  }, [filtered]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(i => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        filtered[selectedIndex].action();
        dispatch({ type: 'CLOSE_ALL_PANELS' });
      }
    }
  };

  if (!state.showCommandPalette) return null;

  let flatIndex = -1;

  return (
    <div className={styles.overlay} onClick={() => dispatch({ type: 'CLOSE_ALL_PANELS' })}>
      <div className={styles.palette} onClick={e => e.stopPropagation()}>
        <div className={styles.searchWrap}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search..."
            value={search}
            onChange={e => { setSearch(e.target.value); setSelectedIndex(0); }}
            onKeyDown={handleKeyDown}
            className={styles.searchInput}
          />
          <kbd className={styles.kbd}>ESC</kbd>
        </div>

        <div ref={listRef} className={styles.results}>
          {Object.entries(grouped).map(([category, cmds]) => (
            <div key={category} className={styles.group}>
              <div className={styles.groupTitle}>{category}</div>
              {cmds.map(cmd => {
                flatIndex++;
                const idx = flatIndex;
                return (
                  <button
                    key={cmd.id}
                    className={`${styles.item} ${idx === selectedIndex ? styles.selected : ''}`}
                    onClick={() => {
                      cmd.action();
                      dispatch({ type: 'CLOSE_ALL_PANELS' });
                    }}
                    onMouseEnter={() => setSelectedIndex(idx)}
                  >
                    <span className={styles.itemIcon}>{cmd.icon}</span>
                    <div className={styles.itemInfo}>
                      <span className={styles.itemTitle}>{cmd.title}</span>
                      {cmd.subtitle && <span className={styles.itemSubtitle}>{cmd.subtitle}</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className={styles.empty}>
              <p>No results found for &quot;{search}&quot;</p>
            </div>
          )}
        </div>

        <div className={styles.footer}>
          <span className={styles.hint}>↑↓ Navigate</span>
          <span className={styles.hint}>↵ Select</span>
          <span className={styles.hint}>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
