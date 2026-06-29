'use client';

import React, { useState } from 'react';
import styles from './apps.module.css';
import { FileItem } from '@/types';

const MOCK_FILES: FileItem[] = [
  { id: '1', name: 'Documents', type: 'folder', icon: '📁', path: '/home/user/Documents', modified: '2025-06-28' },
  { id: '2', name: 'Downloads', type: 'folder', icon: '📥', path: '/home/user/Downloads', modified: '2025-06-29' },
  { id: '3', name: 'Pictures', type: 'folder', icon: '🖼️', path: '/home/user/Pictures', modified: '2025-06-27' },
  { id: '4', name: 'Music', type: 'folder', icon: '🎵', path: '/home/user/Music', modified: '2025-06-25' },
  { id: '5', name: 'Videos', type: 'folder', icon: '🎬', path: '/home/user/Videos', modified: '2025-06-24' },
  { id: '6', name: 'Projects', type: 'folder', icon: '💼', path: '/home/user/Projects', modified: '2025-06-29' },
  { id: '7', name: 'report_q2.pdf', type: 'file', icon: '📄', size: '2.4 MB', path: '/home/user/report_q2.pdf', modified: '2025-06-28' },
  { id: '8', name: 'presentation.pptx', type: 'file', icon: '📽️', size: '8.1 MB', path: '/home/user/presentation.pptx', modified: '2025-06-27' },
  { id: '9', name: 'budget_2025.xlsx', type: 'file', icon: '📊', size: '1.2 MB', path: '/home/user/budget_2025.xlsx', modified: '2025-06-26' },
  { id: '10', name: 'notes.md', type: 'file', icon: '📝', size: '12 KB', path: '/home/user/notes.md', modified: '2025-06-29' },
  { id: '11', name: 'wallpaper.jpg', type: 'file', icon: '🖼️', size: '5.6 MB', path: '/home/user/wallpaper.jpg', modified: '2025-06-20' },
  { id: '12', name: 'setup.sh', type: 'file', icon: '⚙️', size: '4 KB', path: '/home/user/setup.sh', modified: '2025-06-15' },
];

const SIDEBAR_ITEMS = [
  { icon: '🏠', label: 'Home', path: '/home/user' },
  { icon: '📁', label: 'Documents', path: '/home/user/Documents' },
  { icon: '📥', label: 'Downloads', path: '/home/user/Downloads' },
  { icon: '🖼️', label: 'Pictures', path: '/home/user/Pictures' },
  { icon: '🎵', label: 'Music', path: '/home/user/Music' },
  { icon: '🎬', label: 'Videos', path: '/home/user/Videos' },
  { icon: '🗑️', label: 'Trash', path: '/home/user/.Trash' },
];

export default function FileManager() {
  const [currentPath, setCurrentPath] = useState('/home/user');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [sidebarItem, setSidebarItem] = useState('Home');

  return (
    <div className={styles.fileManager}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.navButtons}>
          <button className={styles.navBtn} title="Back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="15 18 9 12 15 6" /></svg>
          </button>
          <button className={styles.navBtn} title="Forward">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="9 18 15 12 9 6" /></svg>
          </button>
          <button className={styles.navBtn} title="Up">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><polyline points="18 15 12 9 6 15" /></svg>
          </button>
        </div>

        <div className={styles.breadcrumb}>
          {currentPath.split('/').filter(Boolean).map((part, i, arr) => (
            <React.Fragment key={i}>
              <button className={styles.breadcrumbItem}>{part}</button>
              {i < arr.length - 1 && <span className={styles.breadcrumbSep}>/</span>}
            </React.Fragment>
          ))}
        </div>

        <div className={styles.toolbarRight}>
          <div className={styles.searchBox}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input type="text" placeholder="Search files..." className={styles.searchFileInput} />
          </div>
          <button
            className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.viewActive : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></svg>
          </button>
          <button
            className={`${styles.viewBtn} ${viewMode === 'list' ? styles.viewActive : ''}`}
            onClick={() => setViewMode('list')}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>
          </button>
        </div>
      </div>

      <div className={styles.fileContent}>
        {/* Sidebar */}
        <div className={styles.sidebar}>
          {SIDEBAR_ITEMS.map(item => (
            <button
              key={item.label}
              className={`${styles.sidebarItem} ${sidebarItem === item.label ? styles.sidebarActive : ''}`}
              onClick={() => { setSidebarItem(item.label); setCurrentPath(item.path); }}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
          <div className={styles.sidebarDivider} />
          <div className={styles.sidebarSection}>Storage</div>
          <div className={styles.storageBar}>
            <div className={styles.storageFill} style={{ width: '45%' }} />
          </div>
          <span className={styles.storageText}>234 GB of 512 GB used</span>
        </div>

        {/* Files Area */}
        <div className={styles.filesArea}>
          {viewMode === 'grid' ? (
            <div className={styles.fileGrid}>
              {MOCK_FILES.map(file => (
                <button
                  key={file.id}
                  className={`${styles.fileCard} ${selectedFile === file.id ? styles.fileSelected : ''}`}
                  onClick={() => setSelectedFile(file.id)}
                  onDoubleClick={() => {
                    if (file.type === 'folder') setCurrentPath(file.path);
                  }}
                >
                  <span className={styles.fileIcon}>{file.icon}</span>
                  <span className={styles.fileName}>{file.name}</span>
                  {file.size && <span className={styles.fileSize}>{file.size}</span>}
                </button>
              ))}
            </div>
          ) : (
            <div className={styles.fileList}>
              <div className={styles.listHeader}>
                <span className={styles.listCol}>Name</span>
                <span className={styles.listCol}>Modified</span>
                <span className={styles.listCol}>Size</span>
              </div>
              {MOCK_FILES.map(file => (
                <button
                  key={file.id}
                  className={`${styles.listRow} ${selectedFile === file.id ? styles.fileSelected : ''}`}
                  onClick={() => setSelectedFile(file.id)}
                >
                  <span className={styles.listName}>
                    <span>{file.icon}</span> {file.name}
                  </span>
                  <span className={styles.listMeta}>{file.modified}</span>
                  <span className={styles.listMeta}>{file.size || '—'}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status Bar */}
      <div className={styles.statusBar}>
        <span>{MOCK_FILES.length} items</span>
        {selectedFile && <span>1 selected</span>}
      </div>
    </div>
  );
}
