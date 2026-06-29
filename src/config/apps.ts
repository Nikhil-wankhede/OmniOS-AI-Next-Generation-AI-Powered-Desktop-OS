import { AppDefinition } from '@/types';

export const APP_REGISTRY: AppDefinition[] = [
  // System Apps
  {
    id: 'file-manager',
    name: 'Files',
    icon: '📁',
    color: '#F39C12',
    category: 'system',
    isPinned: true,
    component: 'FileManager',
  },
  {
    id: 'terminal',
    name: 'Terminal',
    icon: '⬛',
    color: '#2ECC71',
    category: 'system',
    isPinned: true,
    component: 'Terminal',
  },
  {
    id: 'settings',
    name: 'Settings',
    icon: '⚙️',
    color: '#9B59B6',
    category: 'system',
    isPinned: true,
    component: 'Settings',
  },
  {
    id: 'browser',
    name: 'OmniBrowse',
    icon: '🌐',
    color: '#3498DB',
    category: 'system',
    isPinned: true,
    component: 'Browser',
  },

  // AI Apps
  {
    id: 'ai-assistant',
    name: 'AI Assistant',
    icon: '🤖',
    color: '#6C5CE7',
    category: 'ai',
    isPinned: true,
    component: 'AIAssistant',
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    icon: '🧠',
    color: '#A29BFE',
    category: 'ai',
    component: 'AIAgents',
  },
  {
    id: 'ai-workflows',
    name: 'AI Workflows',
    icon: '⚡',
    color: '#00CEC9',
    category: 'ai',
    component: 'AIWorkflows',
  },

  // Productivity
  {
    id: 'office-writer',
    name: 'OmniWriter',
    icon: '📝',
    color: '#2980B9',
    category: 'productivity',
    component: 'OfficeWriter',
  },
  {
    id: 'office-sheets',
    name: 'OmniSheets',
    icon: '📊',
    color: '#27AE60',
    category: 'productivity',
    component: 'OfficeSheets',
  },
  {
    id: 'office-slides',
    name: 'OmniSlides',
    icon: '📽️',
    color: '#E67E22',
    category: 'productivity',
    component: 'OfficeSlides',
  },
  {
    id: 'calendar',
    name: 'Calendar',
    icon: '📅',
    color: '#E74C3C',
    category: 'productivity',
    component: 'Calendar',
  },
  {
    id: 'notes',
    name: 'Notes',
    icon: '🗒️',
    color: '#F1C40F',
    category: 'productivity',
    component: 'Notes',
  },
  {
    id: 'calculator',
    name: 'Calculator',
    icon: '🔢',
    color: '#7F8C8D',
    category: 'utilities',
    component: 'Calculator',
  },

  // Development
  {
    id: 'code-editor',
    name: 'OmniCode',
    icon: '💻',
    color: '#00CEC9',
    category: 'development',
    isPinned: true,
    component: 'TextEditor',
  },

  // Media
  {
    id: 'media-player',
    name: 'Media Player',
    icon: '🎵',
    color: '#E91E63',
    category: 'media',
    component: 'MediaPlayer',
  },
  {
    id: 'image-viewer',
    name: 'Image Viewer',
    icon: '🖼️',
    color: '#9C27B0',
    category: 'media',
    component: 'ImageViewer',
  },

  // Compatibility
  {
    id: 'app-store',
    name: 'OmniStore',
    icon: '🏪',
    color: '#E74C3C',
    category: 'system',
    isPinned: true,
    component: 'AppStore',
  },
  {
    id: 'windows-compat',
    name: 'Windows Apps',
    icon: '🪟',
    color: '#0078D4',
    category: 'compatibility',
    component: 'WindowsCompat',
  },
  {
    id: 'android-runtime',
    name: 'Android Apps',
    icon: '🤖',
    color: '#3DDC84',
    category: 'compatibility',
    component: 'AndroidRuntime',
  },
  {
    id: 'ios-compat',
    name: 'iOS Apps',
    icon: '📱',
    color: '#007AFF',
    category: 'compatibility',
    component: 'iOSCompat',
  },
  {
    id: 'macos-compat',
    name: 'macOS Apps',
    icon: '🍎',
    color: '#A2AAAD',
    category: 'compatibility',
    component: 'macOSCompat',
  },
  {
    id: 'container-manager',
    name: 'Containers',
    icon: '🐳',
    color: '#2496ED',
    category: 'development',
    component: 'ContainerManager',
  },

  // Security
  {
    id: 'security-center',
    name: 'Security Center',
    icon: '🛡️',
    color: '#1ABC9C',
    category: 'security',
    component: 'SecurityCenter',
  },

  // System
  {
    id: 'system-monitor',
    name: 'System Monitor',
    icon: '📈',
    color: '#00B894',
    category: 'system',
    component: 'SystemMonitor',
  },
];

export const PINNED_APPS = APP_REGISTRY.filter(a => a.isPinned);
export const ALL_CATEGORIES = [...new Set(APP_REGISTRY.map(a => a.category))];
