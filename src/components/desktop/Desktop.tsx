'use client';

import React, { useRef, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import Taskbar from './Taskbar';
import StartMenu from './StartMenu';
import NotificationCenter from './NotificationCenter';
import ControlCenter from './ControlCenter';
import CommandPalette from './CommandPalette';
import WidgetPanel from './WidgetPanel';
import LockScreen from './LockScreen';
import BootScreen from './BootScreen';
import Window from '@/components/window/Window';
import FileManager from '@/components/apps/FileManager';
import Terminal from '@/components/apps/Terminal';
import AIAssistant from '@/components/apps/AIAssistant';
import Settings from '@/components/apps/Settings';
import AppStore from '@/components/apps/AppStore';
import SystemMonitor from '@/components/apps/SystemMonitor';
import Calculator from '@/components/apps/Calculator';
import SecurityCenter from '@/components/apps/SecurityCenter';
import styles from './Desktop.module.css';

const APP_COMPONENTS: Record<string, React.ComponentType> = {
  'file-manager': FileManager,
  'terminal': Terminal,
  'ai-assistant': AIAssistant,
  'settings': Settings,
  'app-store': AppStore,
  'system-monitor': SystemMonitor,
  'calculator': Calculator,
  'security-center': SecurityCenter,
};

function PlaceholderApp({ name }: { name: string }) {
  return (
    <div className={styles.placeholder}>
      <div className={styles.placeholderContent}>
        <span className={styles.placeholderIcon}>🚧</span>
        <h3 className={styles.placeholderTitle}>{name}</h3>
        <p className={styles.placeholderText}>This application is part of OmniOS AI.</p>
        <p className={styles.placeholderText}>Full implementation in progress.</p>
      </div>
    </div>
  );
}

const DESKTOP_ICONS = [
  { id: 'di-1', name: 'Files', icon: '📁', appId: 'file-manager' },
  { id: 'di-2', name: 'Terminal', icon: '⬛', appId: 'terminal' },
  { id: 'di-3', name: 'AI Assistant', icon: '🤖', appId: 'ai-assistant' },
  { id: 'di-4', name: 'OmniStore', icon: '🏪', appId: 'app-store' },
  { id: 'di-5', name: 'Settings', icon: '⚙️', appId: 'settings' },
  { id: 'di-6', name: 'Security', icon: '🛡️', appId: 'security-center' },
];

export default function Desktop() {
  const { state, dispatch, openApp } = useOS();
  const desktopRef = useRef<HTMLDivElement>(null);

  // Theme switching
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  // Handle desktop click to close panels
  const handleDesktopClick = (e: React.MouseEvent) => {
    if (e.target === desktopRef.current) {
      dispatch({ type: 'CLOSE_ALL_PANELS' });
    }
  };

  // Context menu prevention
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => e.preventDefault();
    document.addEventListener('contextmenu', handleContextMenu);
    return () => document.removeEventListener('contextmenu', handleContextMenu);
  }, []);

  if (state.isBooting) {
    return <BootScreen onBootComplete={() => dispatch({ type: 'BOOT_COMPLETE' })} />;
  }

  if (state.isLocked) {
    return <LockScreen />;
  }

  return (
    <div className={styles.desktop} data-theme={state.theme}>
      {/* Wallpaper */}
      <div className={styles.wallpaper} />

      {/* Desktop Area */}
      <div
        ref={desktopRef}
        className={styles.desktopArea}
        onClick={handleDesktopClick}
      >
        {/* Desktop Icons */}
        <div className={styles.iconGrid}>
          {DESKTOP_ICONS.map(icon => (
            <button
              key={icon.id}
              className={styles.desktopIcon}
              onDoubleClick={() => openApp(icon.appId)}
            >
              <span className={styles.iconEmoji}>{icon.icon}</span>
              <span className={styles.iconLabel}>{icon.name}</span>
            </button>
          ))}
        </div>

        {/* Windows */}
        {state.windows.map(win => {
          const AppComponent = APP_COMPONENTS[win.appId];
          return (
            <Window key={win.id} windowId={win.id} {...win}>
              {AppComponent ? (
                <AppComponent />
              ) : (
                <PlaceholderApp name={win.title} />
              )}
            </Window>
          );
        })}
      </div>

      {/* Overlays */}
      <StartMenu />
      <NotificationCenter />
      <ControlCenter />
      <CommandPalette />
      <WidgetPanel />

      {/* Taskbar */}
      <Taskbar />
    </div>
  );
}
