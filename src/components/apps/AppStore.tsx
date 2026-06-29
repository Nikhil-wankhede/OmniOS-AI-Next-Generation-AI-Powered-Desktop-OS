'use client';

import React, { useState } from 'react';
import styles from './apps.module.css';

const STORE_TABS = ['All', 'Linux', 'Windows', 'Android', 'iOS', 'macOS'];

const STORE_APPS = [
  { id: 's1', name: 'Visual Studio Code', icon: '💻', category: 'Development', platform: 'Linux', rating: 4.8, downloads: '50M+', desc: 'Powerful code editor', size: '180 MB', featured: true },
  { id: 's2', name: 'Firefox', icon: '🦊', category: 'Browser', platform: 'Linux', rating: 4.7, downloads: '100M+', desc: 'Privacy-first browser', size: '95 MB', featured: true },
  { id: 's3', name: 'Spotify', icon: '🎵', category: 'Music', platform: 'Linux', rating: 4.6, downloads: '200M+', desc: 'Music streaming', size: '120 MB', featured: true },
  { id: 's4', name: 'Microsoft Office', icon: '📝', category: 'Productivity', platform: 'Windows', rating: 4.5, downloads: '500M+', desc: 'Office suite via Wine', size: '2.4 GB' },
  { id: 's5', name: 'Adobe Photoshop', icon: '🎨', category: 'Creative', platform: 'Windows', rating: 4.4, downloads: '100M+', desc: 'Image editing via Proton', size: '3.1 GB' },
  { id: 's6', name: 'Steam', icon: '🎮', category: 'Gaming', platform: 'Linux', rating: 4.9, downloads: '300M+', desc: 'Gaming platform', size: '250 MB', featured: true },
  { id: 's7', name: 'Instagram', icon: '📸', category: 'Social', platform: 'Android', rating: 4.3, downloads: '1B+', desc: 'Photo sharing', size: '75 MB' },
  { id: 's8', name: 'WhatsApp', icon: '💬', category: 'Communication', platform: 'Android', rating: 4.5, downloads: '5B+', desc: 'Messaging app', size: '60 MB' },
  { id: 's9', name: 'Xcode', icon: '🔨', category: 'Development', platform: 'macOS', rating: 4.2, downloads: '10M+', desc: 'Apple development IDE', size: '12 GB' },
  { id: 's10', name: 'Final Cut Pro', icon: '🎬', category: 'Creative', platform: 'macOS', rating: 4.7, downloads: '5M+', desc: 'Video editing', size: '3.8 GB' },
  { id: 's11', name: 'GarageBand', icon: '🎸', category: 'Music', platform: 'iOS', rating: 4.6, downloads: '50M+', desc: 'Music creation', size: '1.2 GB' },
  { id: 's12', name: 'GIMP', icon: '🖌️', category: 'Creative', platform: 'Linux', rating: 4.3, downloads: '30M+', desc: 'Image editor', size: '150 MB' },
  { id: 's13', name: 'Docker Desktop', icon: '🐳', category: 'Development', platform: 'Linux', rating: 4.6, downloads: '20M+', desc: 'Container platform', size: '450 MB' },
  { id: 's14', name: 'Blender', icon: '🎥', category: 'Creative', platform: 'Linux', rating: 4.8, downloads: '15M+', desc: '3D creation suite', size: '320 MB' },
  { id: 's15', name: 'Discord', icon: '🎙️', category: 'Communication', platform: 'Linux', rating: 4.5, downloads: '200M+', desc: 'Voice & text chat', size: '110 MB' },
  { id: 's16', name: 'Cyberpunk 2077', icon: '🌆', category: 'Gaming', platform: 'Windows', rating: 4.6, downloads: '25M+', desc: 'Open world RPG (Proton)', size: '70 GB' },
];

export default function AppStore() {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredApps = STORE_APPS.filter(app => {
    const matchesTab = activeTab === 'All' || app.platform === activeTab;
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const featuredApps = STORE_APPS.filter(a => a.featured);

  return (
    <div className={styles.appStore}>
      {/* Header */}
      <div className={styles.storeHeader}>
        <h2 className={styles.storeTitle}>OmniStore</h2>
        <div className={styles.storeSearch}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text" placeholder="Search apps..."
            value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            className={styles.storeSearchInput}
          />
        </div>
      </div>

      {/* Platform Tabs */}
      <div className={styles.storeTabs}>
        {STORE_TABS.map(tab => (
          <button
            key={tab}
            className={`${styles.storeTab} ${activeTab === tab ? styles.storeTabActive : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'Windows' && '🪟 '}
            {tab === 'Android' && '🤖 '}
            {tab === 'iOS' && '📱 '}
            {tab === 'macOS' && '🍎 '}
            {tab === 'Linux' && '🐧 '}
            {tab}
          </button>
        ))}
      </div>

      <div className={styles.storeContent}>
        {/* Featured Banner */}
        {activeTab === 'All' && !searchQuery && (
          <div className={styles.featuredBanner}>
            <div className={styles.featuredGradient}>
              <h3 className={styles.featuredTitle}>🌟 Universal App Store</h3>
              <p className={styles.featuredDesc}>Install apps from every platform. Linux, Windows, Android, iOS, and macOS — all in one place.</p>
            </div>
          </div>
        )}

        {/* Featured Apps */}
        {activeTab === 'All' && !searchQuery && (
          <div className={styles.storeSection}>
            <h3 className={styles.storeSectionTitle}>⭐ Featured</h3>
            <div className={styles.featuredGrid}>
              {featuredApps.map(app => (
                <div key={app.id} className={styles.featuredCard}>
                  <span className={styles.featuredIcon}>{app.icon}</span>
                  <div>
                    <span className={styles.featuredName}>{app.name}</span>
                    <span className={styles.featuredCat}>{app.category}</span>
                  </div>
                  <button className={styles.installBtn}>Install</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Apps */}
        <div className={styles.storeSection}>
          <h3 className={styles.storeSectionTitle}>
            {searchQuery ? `Results for "${searchQuery}"` : activeTab === 'All' ? 'All Applications' : `${activeTab} Applications`}
          </h3>
          <div className={styles.storeGrid}>
            {filteredApps.map(app => (
              <div key={app.id} className={styles.storeApp}>
                <div className={styles.storeAppHeader}>
                  <span className={styles.storeAppIcon}>{app.icon}</span>
                  <div className={styles.storeAppInfo}>
                    <span className={styles.storeAppName}>{app.name}</span>
                    <span className={styles.storeAppCat}>{app.desc}</span>
                  </div>
                </div>
                <div className={styles.storeAppMeta}>
                  <span className={styles.storeAppRating}>⭐ {app.rating}</span>
                  <span className={styles.storeAppSize}>{app.size}</span>
                  <span className={styles.storeAppPlatform}>{app.platform}</span>
                </div>
                <button className={styles.installBtn}>Install</button>
              </div>
            ))}
          </div>
          {filteredApps.length === 0 && (
            <div className={styles.emptyState}>
              <p>No apps found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
