/* ============================================
   OmniOS AI — Type Definitions
   ============================================ */

export interface WindowState {
  id: string;
  title: string;
  icon: string;
  appId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  isMaximized: boolean;
  isMinimized: boolean;
  isFocused: boolean;
  zIndex: number;
}

export interface AppDefinition {
  id: string;
  name: string;
  icon: string;
  color: string;
  category: AppCategory;
  isPinned?: boolean;
  isFavorite?: boolean;
  component: string;
}

export type AppCategory = 
  | 'system'
  | 'productivity'
  | 'development'
  | 'media'
  | 'utilities'
  | 'ai'
  | 'security'
  | 'compatibility'
  | 'gaming'
  | 'communication';

export interface Notification {
  id: string;
  title: string;
  message: string;
  icon: string;
  time: Date;
  read: boolean;
  appId: string;
  type: 'info' | 'warning' | 'error' | 'success';
}

export interface DesktopIcon {
  id: string;
  name: string;
  icon: string;
  appId: string;
  x: number;
  y: number;
}

export interface Widget {
  id: string;
  type: 'clock' | 'weather' | 'calendar' | 'notes' | 'ai' | 'system' | 'music' | 'stocks';
  title: string;
  size: 'small' | 'medium' | 'large';
}

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface AIAgent {
  id: string;
  name: string;
  icon: string;
  description: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  type: string;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  icon: string;
  size?: string;
  modified?: string;
  path: string;
  children?: FileItem[];
}

export interface SystemStats {
  cpuUsage: number;
  ramUsage: number;
  ramTotal: number;
  gpuUsage: number;
  diskUsage: number;
  networkUp: number;
  networkDown: number;
  temperature: number;
  batteryLevel: number;
  batteryCharging: boolean;
}
