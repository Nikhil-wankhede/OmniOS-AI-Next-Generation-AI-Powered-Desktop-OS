'use client';

import React, { useState } from 'react';
import styles from './apps.module.css';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState<string | null>(null);
  const [op, setOp] = useState<string | null>(null);
  const [resetNext, setResetNext] = useState(false);

  const handleNumber = (n: string) => {
    if (resetNext) {
      setDisplay(n);
      setResetNext(false);
    } else {
      setDisplay(display === '0' ? n : display + n);
    }
  };

  const handleOp = (operator: string) => {
    if (prev && op && !resetNext) {
      const result = calculate(parseFloat(prev), parseFloat(display), op);
      setDisplay(String(result));
      setPrev(String(result));
    } else {
      setPrev(display);
    }
    setOp(operator);
    setResetNext(true);
  };

  const calculate = (a: number, b: number, operator: string): number => {
    switch (operator) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (prev && op) {
      const result = calculate(parseFloat(prev), parseFloat(display), op);
      setDisplay(String(parseFloat(result.toFixed(10))));
      setPrev(null);
      setOp(null);
      setResetNext(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPrev(null);
    setOp(null);
    setResetNext(false);
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const handleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handleDot = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const buttons = [
    { label: 'AC', action: handleClear, className: styles.calcFunction },
    { label: '±', action: handleSign, className: styles.calcFunction },
    { label: '%', action: handlePercent, className: styles.calcFunction },
    { label: '÷', action: () => handleOp('÷'), className: styles.calcOperator },
    { label: '7', action: () => handleNumber('7') },
    { label: '8', action: () => handleNumber('8') },
    { label: '9', action: () => handleNumber('9') },
    { label: '×', action: () => handleOp('×'), className: styles.calcOperator },
    { label: '4', action: () => handleNumber('4') },
    { label: '5', action: () => handleNumber('5') },
    { label: '6', action: () => handleNumber('6') },
    { label: '-', action: () => handleOp('-'), className: styles.calcOperator },
    { label: '1', action: () => handleNumber('1') },
    { label: '2', action: () => handleNumber('2') },
    { label: '3', action: () => handleNumber('3') },
    { label: '+', action: () => handleOp('+'), className: styles.calcOperator },
    { label: '0', action: () => handleNumber('0'), className: styles.calcZero },
    { label: '.', action: handleDot },
    { label: '=', action: handleEquals, className: styles.calcOperator },
  ];

  return (
    <div className={styles.calculator}>
      <div className={styles.calcDisplay}>
        <span className={styles.calcPrev}>
          {prev && op ? `${prev} ${op}` : ''}
        </span>
        <span className={styles.calcValue} style={{ fontSize: display.length > 10 ? '28px' : display.length > 7 ? '36px' : '48px' }}>
          {display}
        </span>
      </div>
      <div className={styles.calcButtons}>
        {buttons.map((btn, i) => (
          <button
            key={i}
            className={`${styles.calcBtn} ${btn.className || ''}`}
            onClick={btn.action}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
