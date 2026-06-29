'use client';

import React, { createContext, useContext, useReducer, useCallback, ReactNode } from 'react';
import { WindowState, Notification, SystemStats, AppDefinition } from '@/types';
import { APP_REGISTRY } from '@/config/apps';

/* ============================================
   State Shape
   ============================================ */
interface OSState {
  windows: WindowState[];
  activeWindowId: string | null;
  nextZIndex: number;
  notifications: Notification[];
  showStartMenu: boolean;
  showNotificationCenter: boolean;
  showControlCenter: boolean;
  showCommandPalette: boolean;
  showWidgetPanel: boolean;
  isBooting: boolean;
  isLocked: boolean;
  theme: 'dark' | 'light';
  volume: number;
  brightness: number;
  wifi: boolean;
  bluetooth: boolean;
  doNotDisturb: boolean;
  systemStats: SystemStats;
}

const initialState: OSState = {
  windows: [],
  activeWindowId: null,
  nextZIndex: 100,
  notifications: [
    {
      id: 'n1',
      title: 'Welcome to OmniOS AI',
      message: 'Your AI-powered operating system is ready. Try asking the AI Assistant anything!',
      icon: '✨',
      time: new Date(),
      read: false,
      appId: 'system',
      type: 'info',
    },
    {
      id: 'n2',
      title: 'Security Scan Complete',
      message: 'No threats detected. Your system is secure.',
      icon: '🛡️',
      time: new Date(Date.now() - 300000),
      read: false,
      appId: 'security',
      type: 'success',
    },
    {
      id: 'n3',
      title: 'System Update Available',
      message: 'OmniOS AI 2.1.0 is available. Includes AI model improvements and security patches.',
      icon: '🔄',
      time: new Date(Date.now() - 600000),
      read: false,
      appId: 'system',
      type: 'info',
    },
  ],
  showStartMenu: false,
  showNotificationCenter: false,
  showControlCenter: false,
  showCommandPalette: false,
  showWidgetPanel: false,
  isBooting: true,
  isLocked: true,
  theme: 'dark',
  volume: 75,
  brightness: 100,
  wifi: true,
  bluetooth: true,
  doNotDisturb: false,
  systemStats: {
    cpuUsage: 12,
    ramUsage: 2.4,
    ramTotal: 16,
    gpuUsage: 5,
    diskUsage: 45,
    networkUp: 1.2,
    networkDown: 5.8,
    temperature: 42,
    batteryLevel: 85,
    batteryCharging: true,
  },
};

/* ============================================
   Actions
   ============================================ */
type OSAction =
  | { type: 'OPEN_APP'; payload: { appId: string } }
  | { type: 'CLOSE_WINDOW'; payload: { windowId: string } }
  | { type: 'FOCUS_WINDOW'; payload: { windowId: string } }
  | { type: 'MINIMIZE_WINDOW'; payload: { windowId: string } }
  | { type: 'MAXIMIZE_WINDOW'; payload: { windowId: string } }
  | { type: 'RESTORE_WINDOW'; payload: { windowId: string } }
  | { type: 'MOVE_WINDOW'; payload: { windowId: string; x: number; y: number } }
  | { type: 'RESIZE_WINDOW'; payload: { windowId: string; width: number; height: number } }
  | { type: 'TOGGLE_START_MENU' }
  | { type: 'TOGGLE_NOTIFICATION_CENTER' }
  | { type: 'TOGGLE_CONTROL_CENTER' }
  | { type: 'TOGGLE_COMMAND_PALETTE' }
  | { type: 'TOGGLE_WIDGET_PANEL' }
  | { type: 'CLOSE_ALL_PANELS' }
  | { type: 'SET_THEME'; payload: 'dark' | 'light' }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'SET_BRIGHTNESS'; payload: number }
  | { type: 'TOGGLE_WIFI' }
  | { type: 'TOGGLE_BLUETOOTH' }
  | { type: 'TOGGLE_DND' }
  | { type: 'LOCK_SCREEN' }
  | { type: 'UNLOCK_SCREEN' }
  | { type: 'BOOT_COMPLETE' }
  | { type: 'DISMISS_NOTIFICATION'; payload: { notificationId: string } }
  | { type: 'CLEAR_NOTIFICATIONS' }
  | { type: 'UPDATE_STATS'; payload: Partial<SystemStats> };

/* ============================================
   Reducer
   ============================================ */
function osReducer(state: OSState, action: OSAction): OSState {
  switch (action.type) {
    case 'OPEN_APP': {
      const app = APP_REGISTRY.find(a => a.id === action.payload.appId);
      if (!app) return state;

      // Check if window already open for this app
      const existingWindow = state.windows.find(w => w.appId === action.payload.appId);
      if (existingWindow) {
        return {
          ...state,
          windows: state.windows.map(w =>
            w.id === existingWindow.id
              ? { ...w, isMinimized: false, isFocused: true, zIndex: state.nextZIndex }
              : { ...w, isFocused: false }
          ),
          activeWindowId: existingWindow.id,
          nextZIndex: state.nextZIndex + 1,
          showStartMenu: false,
          showCommandPalette: false,
        };
      }

      const windowId = `window-${Date.now()}`;
      const offset = (state.windows.length % 8) * 30;
      const newWindow: WindowState = {
        id: windowId,
        title: app.name,
        icon: app.icon,
        appId: app.id,
        x: 100 + offset,
        y: 60 + offset,
        width: app.id === 'ai-assistant' ? 480 : 900,
        height: app.id === 'ai-assistant' ? 640 : 620,
        minWidth: 400,
        minHeight: 300,
        isMaximized: false,
        isMinimized: false,
        isFocused: true,
        zIndex: state.nextZIndex,
      };

      return {
        ...state,
        windows: [
          ...state.windows.map(w => ({ ...w, isFocused: false })),
          newWindow,
        ],
        activeWindowId: windowId,
        nextZIndex: state.nextZIndex + 1,
        showStartMenu: false,
        showCommandPalette: false,
      };
    }

    case 'CLOSE_WINDOW': {
      const remaining = state.windows.filter(w => w.id !== action.payload.windowId);
      const topWindow = remaining.length > 0
        ? remaining.reduce((a, b) => a.zIndex > b.zIndex ? a : b)
        : null;
      return {
        ...state,
        windows: remaining.map(w => ({
          ...w,
          isFocused: topWindow ? w.id === topWindow.id : false,
        })),
        activeWindowId: topWindow?.id || null,
      };
    }

    case 'FOCUS_WINDOW': {
      return {
        ...state,
        windows: state.windows.map(w => ({
          ...w,
          isFocused: w.id === action.payload.windowId,
          zIndex: w.id === action.payload.windowId ? state.nextZIndex : w.zIndex,
          isMinimized: w.id === action.payload.windowId ? false : w.isMinimized,
        })),
        activeWindowId: action.payload.windowId,
        nextZIndex: state.nextZIndex + 1,
      };
    }

    case 'MINIMIZE_WINDOW': {
      const remaining = state.windows.filter(
        w => w.id !== action.payload.windowId && !w.isMinimized
      );
      const topWindow = remaining.length > 0
        ? remaining.reduce((a, b) => a.zIndex > b.zIndex ? a : b)
        : null;
      return {
        ...state,
        windows: state.windows.map(w => ({
          ...w,
          isMinimized: w.id === action.payload.windowId ? true : w.isMinimized,
          isFocused: topWindow ? w.id === topWindow.id : false,
        })),
        activeWindowId: topWindow?.id || null,
      };
    }

    case 'MAXIMIZE_WINDOW': {
      return {
        ...state,
        windows: state.windows.map(w =>
          w.id === action.payload.windowId
            ? { ...w, isMaximized: true }
            : w
        ),
      };
    }

    case 'RESTORE_WINDOW': {
      return {
        ...state,
        windows: state.windows.map(w =>
          w.id === action.payload.windowId
            ? { ...w, isMaximized: false }
            : w
        ),
      };
    }

    case 'MOVE_WINDOW': {
      return {
        ...state,
        windows: state.windows.map(w =>
          w.id === action.payload.windowId
            ? { ...w, x: action.payload.x, y: action.payload.y }
            : w
        ),
      };
    }

    case 'RESIZE_WINDOW': {
      return {
        ...state,
        windows: state.windows.map(w =>
          w.id === action.payload.windowId
            ? { ...w, width: action.payload.width, height: action.payload.height }
            : w
        ),
      };
    }

    case 'TOGGLE_START_MENU':
      return {
        ...state,
        showStartMenu: !state.showStartMenu,
        showNotificationCenter: false,
        showControlCenter: false,
        showCommandPalette: false,
        showWidgetPanel: false,
      };

    case 'TOGGLE_NOTIFICATION_CENTER':
      return {
        ...state,
        showNotificationCenter: !state.showNotificationCenter,
        showStartMenu: false,
        showControlCenter: false,
        showCommandPalette: false,
        showWidgetPanel: false,
      };

    case 'TOGGLE_CONTROL_CENTER':
      return {
        ...state,
        showControlCenter: !state.showControlCenter,
        showStartMenu: false,
        showNotificationCenter: false,
        showCommandPalette: false,
        showWidgetPanel: false,
      };

    case 'TOGGLE_COMMAND_PALETTE':
      return {
        ...state,
        showCommandPalette: !state.showCommandPalette,
        showStartMenu: false,
        showNotificationCenter: false,
        showControlCenter: false,
        showWidgetPanel: false,
      };

    case 'TOGGLE_WIDGET_PANEL':
      return {
        ...state,
        showWidgetPanel: !state.showWidgetPanel,
        showStartMenu: false,
        showNotificationCenter: false,
        showControlCenter: false,
        showCommandPalette: false,
      };

    case 'CLOSE_ALL_PANELS':
      return {
        ...state,
        showStartMenu: false,
        showNotificationCenter: false,
        showControlCenter: false,
        showCommandPalette: false,
        showWidgetPanel: false,
      };

    case 'SET_THEME':
      return { ...state, theme: action.payload };

    case 'SET_VOLUME':
      return { ...state, volume: action.payload };

    case 'SET_BRIGHTNESS':
      return { ...state, brightness: action.payload };

    case 'TOGGLE_WIFI':
      return { ...state, wifi: !state.wifi };

    case 'TOGGLE_BLUETOOTH':
      return { ...state, bluetooth: !state.bluetooth };

    case 'TOGGLE_DND':
      return { ...state, doNotDisturb: !state.doNotDisturb };

    case 'LOCK_SCREEN':
      return { ...state, isLocked: true, showStartMenu: false, showNotificationCenter: false, showControlCenter: false };

    case 'UNLOCK_SCREEN':
      return { ...state, isLocked: false };

    case 'BOOT_COMPLETE':
      return { ...state, isBooting: false };

    case 'DISMISS_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload.notificationId),
      };

    case 'CLEAR_NOTIFICATIONS':
      return { ...state, notifications: [] };

    case 'UPDATE_STATS':
      return {
        ...state,
        systemStats: { ...state.systemStats, ...action.payload },
      };

    default:
      return state;
  }
}

/* ============================================
   Context
   ============================================ */
interface OSContextType {
  state: OSState;
  dispatch: React.Dispatch<OSAction>;
  openApp: (appId: string) => void;
  closeWindow: (windowId: string) => void;
  focusWindow: (windowId: string) => void;
  minimizeWindow: (windowId: string) => void;
  maximizeWindow: (windowId: string) => void;
  restoreWindow: (windowId: string) => void;
  moveWindow: (windowId: string, x: number, y: number) => void;
  resizeWindow: (windowId: string, width: number, height: number) => void;
}

const OSContext = createContext<OSContextType | null>(null);

export function OSProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(osReducer, initialState);

  const openApp = useCallback((appId: string) => {
    dispatch({ type: 'OPEN_APP', payload: { appId } });
  }, []);

  const closeWindow = useCallback((windowId: string) => {
    dispatch({ type: 'CLOSE_WINDOW', payload: { windowId } });
  }, []);

  const focusWindow = useCallback((windowId: string) => {
    dispatch({ type: 'FOCUS_WINDOW', payload: { windowId } });
  }, []);

  const minimizeWindow = useCallback((windowId: string) => {
    dispatch({ type: 'MINIMIZE_WINDOW', payload: { windowId } });
  }, []);

  const maximizeWindow = useCallback((windowId: string) => {
    dispatch({ type: 'MAXIMIZE_WINDOW', payload: { windowId } });
  }, []);

  const restoreWindow = useCallback((windowId: string) => {
    dispatch({ type: 'RESTORE_WINDOW', payload: { windowId } });
  }, []);

  const moveWindow = useCallback((windowId: string, x: number, y: number) => {
    dispatch({ type: 'MOVE_WINDOW', payload: { windowId, x, y } });
  }, []);

  const resizeWindow = useCallback((windowId: string, width: number, height: number) => {
    dispatch({ type: 'RESIZE_WINDOW', payload: { windowId, width, height } });
  }, []);

  return (
    <OSContext.Provider
      value={{
        state,
        dispatch,
        openApp,
        closeWindow,
        focusWindow,
        minimizeWindow,
        maximizeWindow,
        restoreWindow,
        moveWindow,
        resizeWindow,
      }}
    >
      {children}
    </OSContext.Provider>
  );
}

export function useOS() {
  const context = useContext(OSContext);
  if (!context) {
    throw new Error('useOS must be used within an OSProvider');
  }
  return context;
}
