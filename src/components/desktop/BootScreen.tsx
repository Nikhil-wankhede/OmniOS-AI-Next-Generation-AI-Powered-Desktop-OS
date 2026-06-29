'use client';

import React, { useState, useEffect, useCallback } from 'react';
import styles from './BootScreen.module.css';

const BOOT_MESSAGES = [
  'Initializing kernel...',
  'Loading system modules...',
  'Starting AI subsystem...',
  'Mounting filesystems...',
  'Initializing network stack...',
  'Loading security protocols...',
  'Starting OmniOS AI services...',
  'Verifying system integrity...',
  'Loading desktop environment...',
  'Welcome to OmniOS AI',
];

interface BootScreenProps {
  onBootComplete: () => void;
}

export default function BootScreen({ onBootComplete }: BootScreenProps) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  const finishBoot = useCallback(() => {
    setFadeOut(true);
    setTimeout(() => {
      onBootComplete();
    }, 800);
  }, [onBootComplete]);

  useEffect(() => {
    const totalDuration = 3500; // Total boot time in ms
    const steps = BOOT_MESSAGES.length;
    const stepDuration = totalDuration / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const pct = Math.min((currentStep / steps) * 100, 100);
      setProgress(pct);
      setMessageIndex(Math.min(currentStep, steps - 1));

      if (currentStep >= steps) {
        clearInterval(interval);
        setTimeout(() => finishBoot(), 400);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [finishBoot]);

  return (
    <div className={`${styles.bootScreen} ${fadeOut ? styles.fadeOut : ''}`}>
      {/* Ambient Background */}
      <div className={styles.ambientBg} />

      {/* Floating Particles */}
      <div className={styles.particles}>
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className={styles.particle} />
        ))}
      </div>

      {/* Logo + Brand */}
      <div className={styles.logoContainer}>
        <div className={styles.logoRing}>
          <span className={styles.logoIcon}>🌀</span>
        </div>
        <span className={styles.brandName}>OmniOS AI</span>
        <span className={styles.brandTagline}>Intelligence Everywhere</span>
      </div>

      {/* Progress */}
      <div className={styles.progressSection}>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressBar}
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className={styles.bootStatus}>
          {BOOT_MESSAGES[messageIndex]}
        </span>
      </div>
    </div>
  );
}
