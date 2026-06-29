'use client';

import React, { useState } from 'react';
import { useOS } from '@/context/OSContext';
import styles from './apps.module.css';

const SETTING_CATEGORIES = [
  { id: 'system', icon: '💻', label: 'System' },
  { id: 'display', icon: '🖥️', label: 'Display' },
  { id: 'sound', icon: '🔊', label: 'Sound' },
  { id: 'network', icon: '📶', label: 'Network' },
  { id: 'bluetooth', icon: '🔵', label: 'Bluetooth' },
  { id: 'ai', icon: '🤖', label: 'AI & Models' },
  { id: 'apps', icon: '📦', label: 'Apps' },
  { id: 'accounts', icon: '👤', label: 'Accounts' },
  { id: 'privacy', icon: '🔒', label: 'Privacy' },
  { id: 'update', icon: '🔄', label: 'Updates' },
  { id: 'about', icon: 'ℹ️', label: 'About' },
];

export default function Settings() {
  const { state, dispatch } = useOS();
  const [activeCategory, setActiveCategory] = useState('system');

  const renderContent = () => {
    switch (activeCategory) {
      case 'display':
        return (
          <div className={styles.settingSection}>
            <h3 className={styles.settingSectionTitle}>Display Settings</h3>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Theme</span>
                <span className={styles.settingDesc}>Choose between dark and light mode</span>
              </div>
              <div className={styles.themeToggle}>
                <button
                  className={`${styles.themeBtn} ${state.theme === 'dark' ? styles.themeBtnActive : ''}`}
                  onClick={() => dispatch({ type: 'SET_THEME', payload: 'dark' })}
                >🌙 Dark</button>
                <button
                  className={`${styles.themeBtn} ${state.theme === 'light' ? styles.themeBtnActive : ''}`}
                  onClick={() => dispatch({ type: 'SET_THEME', payload: 'light' })}
                >☀️ Light</button>
              </div>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Brightness</span>
                <span className={styles.settingDesc}>{state.brightness}%</span>
              </div>
              <input
                type="range" min="0" max="100" value={state.brightness}
                onChange={e => dispatch({ type: 'SET_BRIGHTNESS', payload: Number(e.target.value) })}
                className={styles.settingSlider}
              />
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Resolution</span>
                <span className={styles.settingDesc}>3840 × 2160 (4K UHD)</span>
              </div>
              <select className={styles.settingSelect}>
                <option>3840 × 2160</option>
                <option>2560 × 1440</option>
                <option>1920 × 1080</option>
              </select>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Refresh Rate</span>
                <span className={styles.settingDesc}>165 Hz</span>
              </div>
              <select className={styles.settingSelect}>
                <option>165 Hz</option>
                <option>144 Hz</option>
                <option>120 Hz</option>
                <option>60 Hz</option>
              </select>
            </div>
          </div>
        );
      case 'ai':
        return (
          <div className={styles.settingSection}>
            <h3 className={styles.settingSectionTitle}>AI & Models</h3>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Default Model</span>
                <span className={styles.settingDesc}>Llama 3.1 70B (Local)</span>
              </div>
              <select className={styles.settingSelect}>
                <option>Llama 3.1 70B</option>
                <option>Mistral Large</option>
                <option>Gemma 2 27B</option>
                <option>DeepSeek V3</option>
                <option>Phi-4</option>
                <option>Qwen 2.5 72B</option>
              </select>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>GPU Acceleration</span>
                <span className={styles.settingDesc}>Use GPU for AI inference</span>
              </div>
              <div className={styles.toggleSwitch}><div className={styles.toggleThumb} style={{ transform: 'translateX(20px)' }} /></div>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Local Inference</span>
                <span className={styles.settingDesc}>Process AI requests on-device</span>
              </div>
              <div className={styles.toggleSwitch}><div className={styles.toggleThumb} style={{ transform: 'translateX(20px)' }} /></div>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>AI Memory</span>
                <span className={styles.settingDesc}>Retain context across sessions</span>
              </div>
              <div className={styles.toggleSwitch}><div className={styles.toggleThumb} style={{ transform: 'translateX(20px)' }} /></div>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>VRAM Usage</span>
                <span className={styles.settingDesc}>4.2 GB / 24 GB</span>
              </div>
              <div className={styles.miniBar}><div className={styles.miniFill} style={{ width: '17.5%' }} /></div>
            </div>
          </div>
        );
      case 'about':
        return (
          <div className={styles.settingSection}>
            <h3 className={styles.settingSectionTitle}>About OmniOS AI</h3>
            <div className={styles.aboutCard}>
              <div className={styles.aboutLogo}>🌀</div>
              <h2 className={styles.aboutName}>OmniOS AI</h2>
              <p className={styles.aboutVersion}>Version 2.1.0 (Build 20250629)</p>
              <div className={styles.aboutDetails}>
                <div className={styles.aboutRow}><span>OS</span><span>OmniOS AI 2.1.0</span></div>
                <div className={styles.aboutRow}><span>Kernel</span><span>6.12-omnios LTS</span></div>
                <div className={styles.aboutRow}><span>Desktop</span><span>OmniShell 1.0</span></div>
                <div className={styles.aboutRow}><span>Display Server</span><span>Wayland</span></div>
                <div className={styles.aboutRow}><span>AI Runtime</span><span>OmniAI 3.0</span></div>
                <div className={styles.aboutRow}><span>Architecture</span><span>x86_64</span></div>
                <div className={styles.aboutRow}><span>License</span><span>Enterprise</span></div>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className={styles.settingSection}>
            <h3 className={styles.settingSectionTitle}>{SETTING_CATEGORIES.find(c => c.id === activeCategory)?.label}</h3>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Device Name</span>
                <span className={styles.settingDesc}>Nikhil&apos;s OmniOS</span>
              </div>
              <button className={styles.settingBtn}>Edit</button>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Processor</span>
                <span className={styles.settingDesc}>12th Gen Intel® Core™ i9-12900K</span>
              </div>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Memory</span>
                <span className={styles.settingDesc}>16 GB DDR5</span>
              </div>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Graphics</span>
                <span className={styles.settingDesc}>NVIDIA GeForce RTX 4090</span>
              </div>
            </div>
            <div className={styles.settingItem}>
              <div className={styles.settingInfo}>
                <span className={styles.settingLabel}>Storage</span>
                <span className={styles.settingDesc}>512 GB NVMe SSD (45% used)</span>
              </div>
              <div className={styles.miniBar}><div className={styles.miniFill} style={{ width: '45%' }} /></div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={styles.settingsApp}>
      <div className={styles.settingsSidebar}>
        <div className={styles.settingsSearch}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input type="text" placeholder="Find a setting" className={styles.settingsSearchInput} />
        </div>
        {SETTING_CATEGORIES.map(cat => (
          <button
            key={cat.id}
            className={`${styles.settingsNavItem} ${activeCategory === cat.id ? styles.settingsNavActive : ''}`}
            onClick={() => setActiveCategory(cat.id)}
          >
            <span>{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </div>
      <div className={styles.settingsContent}>
        {renderContent()}
      </div>
    </div>
  );
}
