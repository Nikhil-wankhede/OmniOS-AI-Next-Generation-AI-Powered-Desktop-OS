'use client';

import React, { useRef, useState, useCallback, useEffect } from 'react';
import { useOS } from '@/context/OSContext';
import styles from './Window.module.css';

interface WindowProps {
  windowId: string;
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
  children: React.ReactNode;
}

export default function Window({
  windowId, title, icon, appId,
  x, y, width, height, minWidth, minHeight,
  isMaximized, isMinimized, isFocused, zIndex,
  children,
}: WindowProps) {
  const { closeWindow, focusWindow, minimizeWindow, maximizeWindow, restoreWindow, moveWindow, resizeWindow } = useOS();
  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, winX: 0, winY: 0 });
  const resizeStart = useRef({ x: 0, y: 0, w: 0, h: 0 });

  // Drag handlers
  const handleDragStart = useCallback((e: React.MouseEvent) => {
    if (isMaximized) return;
    e.preventDefault();
    focusWindow(windowId);
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY, winX: x, winY: y };
  }, [isMaximized, focusWindow, windowId, x, y]);

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e: MouseEvent) => {
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      moveWindow(windowId, dragStart.current.winX + dx, Math.max(0, dragStart.current.winY + dy));
    };
    const handleUp = () => setIsDragging(false);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isDragging, windowId, moveWindow]);

  // Resize handlers
  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    if (isMaximized) return;
    e.preventDefault();
    e.stopPropagation();
    focusWindow(windowId);
    setIsResizing(true);
    resizeStart.current = { x: e.clientX, y: e.clientY, w: width, h: height };
  }, [isMaximized, focusWindow, windowId, width, height]);

  useEffect(() => {
    if (!isResizing) return;
    const handleMove = (e: MouseEvent) => {
      const dx = e.clientX - resizeStart.current.x;
      const dy = e.clientY - resizeStart.current.y;
      resizeWindow(
        windowId,
        Math.max(minWidth, resizeStart.current.w + dx),
        Math.max(minHeight, resizeStart.current.h + dy)
      );
    };
    const handleUp = () => setIsResizing(false);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isResizing, windowId, minWidth, minHeight, resizeWindow]);

  const handleDoubleClickTitle = useCallback(() => {
    if (isMaximized) restoreWindow(windowId);
    else maximizeWindow(windowId);
  }, [isMaximized, restoreWindow, maximizeWindow, windowId]);

  if (isMinimized) return null;

  return (
    <div
      ref={windowRef}
      className={`${styles.window} ${isFocused ? styles.focused : styles.unfocused} ${isMaximized ? styles.maximized : ''}`}
      style={{
        left: isMaximized ? 0 : x,
        top: isMaximized ? 0 : y,
        width: isMaximized ? '100%' : width,
        height: isMaximized ? `calc(100% - var(--taskbar-height))` : height,
        zIndex,
      }}
      onMouseDown={() => { if (!isFocused) focusWindow(windowId); }}
    >
      {/* Title Bar */}
      <div
        className={styles.titleBar}
        onMouseDown={handleDragStart}
        onDoubleClick={handleDoubleClickTitle}
      >
        <div className={styles.titleLeft}>
          <span className={styles.titleIcon}>{icon}</span>
          <span className={styles.titleText}>{title}</span>
        </div>
        <div className={styles.titleControls}>
          <button
            className={`${styles.controlBtn} ${styles.minimizeBtn}`}
            onClick={(e) => { e.stopPropagation(); minimizeWindow(windowId); }}
            aria-label="Minimize"
          >
            <svg width="10" height="1" viewBox="0 0 10 1"><rect width="10" height="1" fill="currentColor" /></svg>
          </button>
          <button
            className={`${styles.controlBtn} ${styles.maximizeBtn}`}
            onClick={(e) => {
              e.stopPropagation();
              isMaximized ? restoreWindow(windowId) : maximizeWindow(windowId);
            }}
            aria-label={isMaximized ? "Restore" : "Maximize"}
          >
            {isMaximized ? (
              <svg width="10" height="10" viewBox="0 0 10 10">
                <rect x="2" y="0" width="8" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth="1" />
                <rect x="0" y="2" width="8" height="8" rx="1" fill="var(--bg-primary)" stroke="currentColor" strokeWidth="1" />
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 10 10">
                <rect width="10" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            )}
          </button>
          <button
            className={`${styles.controlBtn} ${styles.closeBtn}`}
            onClick={(e) => { e.stopPropagation(); closeWindow(windowId); }}
            aria-label="Close"
          >
            <svg width="10" height="10" viewBox="0 0 10 10">
              <line x1="1" y1="1" x2="9" y2="9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              <line x1="9" y1="1" x2="1" y2="9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        {children}
      </div>

      {/* Resize Handle */}
      {!isMaximized && (
        <div className={styles.resizeHandle} onMouseDown={handleResizeStart} />
      )}
    </div>
  );
}
