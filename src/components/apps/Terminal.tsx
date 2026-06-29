'use client';

import React, { useState, useRef, useEffect } from 'react';
import styles from './apps.module.css';

const TERMINAL_WELCOME = [
  '╔══════════════════════════════════════════════════╗',
  '║           OmniOS AI Terminal v2.1.0              ║',
  '║        AI-Powered Shell Environment              ║',
  '╚══════════════════════════════════════════════════╝',
  '',
  'Type "help" for available commands, "ai" to invoke AI assistant.',
  '',
];

const MOCK_RESPONSES: Record<string, string[]> = {
  help: [
    'Available commands:',
    '  help        Show this help message',
    '  ls          List directory contents',
    '  pwd         Print working directory',
    '  whoami      Display current user',
    '  neofetch    System information',
    '  ai <query>  Ask AI assistant',
    '  clear       Clear terminal',
    '  date        Show current date/time',
    '  uname       System information',
    '  top         Process monitor',
  ],
  ls: [
    'Documents/  Downloads/  Pictures/  Music/  Videos/  Projects/',
    'report.pdf  notes.md  setup.sh  .bashrc  .config/',
  ],
  pwd: ['/home/nikhil'],
  whoami: ['nikhil'],
  date: [new Date().toString()],
  uname: ['OmniOS AI 2.1.0 x86_64 GNU/Linux (Kernel 6.12-omnios)'],
  neofetch: [
    '       ████████████           nikhil@omnios',
    '     ██            ██         ──────────────────',
    '   ██   ██████████   ██       OS: OmniOS AI 2.1.0',
    '  ██  ██          ██  ██      Kernel: 6.12-omnios',
    ' ██  ██  ████████  ██  ██     Shell: omni-bash 5.2',
    ' ██  ██  ██    ██  ██  ██     DE: OmniShell 1.0',
    ' ██  ██  ████████  ██  ██     WM: OmniWM (Wayland)',
    '  ██  ██          ██  ██      CPU: 12th Gen Intel i9',
    '   ██   ██████████   ██       GPU: NVIDIA RTX 4090',
    '     ██            ██         RAM: 2.4 GiB / 16 GiB',
    '       ████████████           AI: Llama 3.1 (local)',
  ],
  top: [
    'PID   USER     CPU%  MEM%  COMMAND',
    '1     root     0.1   0.2   systemd',
    '245   nikhil   2.3   1.5   omnishell',
    '312   nikhil   8.7   4.2   ai-inference',
    '456   nikhil   1.2   2.1   firefox',
    '567   nikhil   0.4   0.8   file-manager',
    '789   nikhil   12.1  3.4   vscode',
  ],
};

interface TerminalLine {
  type: 'input' | 'output';
  content: string;
}

export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>(
    TERMINAL_WELCOME.map(l => ({ type: 'output' as const, content: l }))
  );
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    const newLines: TerminalLine[] = [
      ...lines,
      { type: 'input', content: `nikhil@omnios:~$ ${input}` },
    ];

    if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    if (cmd.startsWith('ai ')) {
      const query = input.slice(3);
      newLines.push(
        { type: 'output', content: `🤖 AI Assistant: Processing "${query}"...` },
        { type: 'output', content: '' },
        { type: 'output', content: `I'd be happy to help with that! Based on my analysis, here's what I found:` },
        { type: 'output', content: `The query "${query}" relates to system operations. Use the AI Assistant app for detailed interaction.` },
      );
    } else if (MOCK_RESPONSES[cmd]) {
      MOCK_RESPONSES[cmd].forEach(line => {
        newLines.push({ type: 'output', content: line });
      });
    } else {
      newLines.push({ type: 'output', content: `omni-bash: ${cmd}: command not found` });
    }

    newLines.push({ type: 'output', content: '' });
    setLines(newLines);
    setHistory([input, ...history]);
    setHistoryIndex(-1);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <div
      className={styles.terminal}
      onClick={() => inputRef.current?.focus()}
    >
      <div className={styles.terminalOutput}>
        {lines.map((line, i) => (
          <div
            key={i}
            className={line.type === 'input' ? styles.terminalInput : styles.terminalLine}
          >
            {line.content}
          </div>
        ))}
        <form onSubmit={handleSubmit} className={styles.terminalPrompt}>
          <span className={styles.promptSymbol}>nikhil@omnios:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className={styles.terminalInputField}
            autoFocus
            spellCheck={false}
          />
        </form>
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
