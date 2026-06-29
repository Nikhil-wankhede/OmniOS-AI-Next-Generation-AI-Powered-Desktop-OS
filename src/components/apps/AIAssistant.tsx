'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import styles from './apps.module.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

const MODELS = [
  { id: 'llama-3.1-70b', name: 'Llama 3.1 70B', provider: 'Local', icon: '🦙' },
  { id: 'mistral-large', name: 'Mistral Large', provider: 'Local', icon: '🌬️' },
  { id: 'gemma-2-27b', name: 'Gemma 2 27B', provider: 'Local', icon: '💎' },
  { id: 'deepseek-v3', name: 'DeepSeek V3', provider: 'Cloud', icon: '🔍' },
  { id: 'phi-4', name: 'Phi-4', provider: 'Local', icon: '🧪' },
  { id: 'qwen-2.5-72b', name: 'Qwen 2.5 72B', provider: 'Cloud', icon: '🐉' },
];

const SUGGESTIONS = [
  '✨ Summarize my latest documents',
  '🖼️ Generate an image of a mountain sunset',
  '💻 Write a Python script to process CSV data',
  '📧 Draft an email to my team about project status',
  '📊 Analyze my monthly expenses',
  '🔒 Run a security scan on my system',
];

const AI_RESPONSES: Record<string, string> = {
  default: `I'm your OmniOS AI Assistant, powered by state-of-the-art language models running locally on your device. I can help you with:

• **File Management** — Search, organize, and manage your files
• **Coding** — Write, debug, and review code in any language
• **Writing** — Draft emails, documents, and presentations  
• **Analysis** — Process spreadsheets and extract insights
• **System Control** — Manage settings, apps, and security
• **Creative** — Generate images, music, and more

What would you like to do?`,
  hello: `Hello! 👋 Welcome to OmniOS AI. I'm running **Llama 3.1 70B** locally on your GPU with zero cloud dependency. Your data stays private.

How can I help you today?`,
  code: `Here's a Python script to process CSV data:

\`\`\`python
import pandas as pd

def process_csv(filepath):
    df = pd.read_csv(filepath)
    
    # Clean data
    df.dropna(inplace=True)
    
    # Analysis
    summary = df.describe()
    print(f"Rows: {len(df)}, Columns: {len(df.columns)}")
    print(summary)
    
    # Export
    df.to_excel("output.xlsx", index=False)
    print("✅ Exported to output.xlsx")

process_csv("data.csv")
\`\`\`

I can also run this directly on your system. Want me to execute it?`,
  security: `🛡️ **Security Scan Results**

| Check | Status |
|-------|--------|
| Firewall | ✅ Active |
| Antivirus | ✅ Updated |
| System Updates | ⚠️ 2 pending |
| Open Ports | ✅ Secure |
| Malware Scan | ✅ Clean |
| Encryption | ✅ Enabled |

**Recommendation:** Install 2 pending system updates for optimal security. Should I apply them now?`,
};

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [selectedModel, setSelectedModel] = useState(MODELS[0]);
  const [showModelPicker, setShowModelPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const simulateStream = useCallback((text: string) => {
    const msgId = `msg-${Date.now()}`;
    setIsStreaming(true);
    setMessages(prev => [...prev, { id: msgId, role: 'assistant', content: '', timestamp: new Date(), isStreaming: true }]);

    let i = 0;
    const interval = setInterval(() => {
      i += Math.floor(Math.random() * 3) + 1;
      if (i >= text.length) {
        i = text.length;
        clearInterval(interval);
        setIsStreaming(false);
        setMessages(prev => prev.map(m => m.id === msgId ? { ...m, content: text, isStreaming: false } : m));
      } else {
        setMessages(prev => prev.map(m => m.id === msgId ? { ...m, content: text.slice(0, i) } : m));
      }
    }, 15);
  }, []);

  const handleSend = useCallback((text?: string) => {
    const msg = text || input.trim();
    if (!msg || isStreaming) return;

    const userMsg: Message = { id: `msg-${Date.now()}`, role: 'user', content: msg, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Determine response
    const lower = msg.toLowerCase();
    let response = AI_RESPONSES.default;
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) response = AI_RESPONSES.hello;
    else if (lower.includes('code') || lower.includes('script') || lower.includes('python') || lower.includes('csv')) response = AI_RESPONSES.code;
    else if (lower.includes('security') || lower.includes('scan') || lower.includes('protect')) response = AI_RESPONSES.security;

    setTimeout(() => simulateStream(response), 500);
  }, [input, isStreaming, simulateStream]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.aiAssistant}>
      {/* Header */}
      <div className={styles.aiHeader}>
        <div className={styles.aiHeaderLeft}>
          <div className={styles.aiAvatar}>
            <span className={styles.aiAvatarPulse} />
            🤖
          </div>
          <div>
            <h3 className={styles.aiTitle}>OmniOS AI</h3>
            <span className={styles.aiSubtitle}>{selectedModel.name} • {selectedModel.provider}</span>
          </div>
        </div>
        <div className={styles.aiHeaderRight}>
          <div className={styles.modelPickerWrap}>
            <button
              className={styles.modelPicker}
              onClick={() => setShowModelPicker(!showModelPicker)}
            >
              {selectedModel.icon} {selectedModel.name}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="6 9 12 15 18 9" /></svg>
            </button>
            {showModelPicker && (
              <div className={styles.modelDropdown}>
                {MODELS.map(model => (
                  <button
                    key={model.id}
                    className={`${styles.modelOption} ${model.id === selectedModel.id ? styles.modelActive : ''}`}
                    onClick={() => { setSelectedModel(model); setShowModelPicker(false); }}
                  >
                    <span>{model.icon}</span>
                    <div>
                      <span className={styles.modelName}>{model.name}</span>
                      <span className={styles.modelProvider}>{model.provider}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className={styles.aiMessages}>
        {messages.length === 0 ? (
          <div className={styles.aiWelcome}>
            <div className={styles.aiWelcomeIcon}>🤖</div>
            <h2 className={styles.aiWelcomeTitle}>OmniOS AI Assistant</h2>
            <p className={styles.aiWelcomeText}>
              Your personal AI running locally. Ask me anything.
            </p>
            <div className={styles.suggestions}>
              {SUGGESTIONS.map((suggestion, i) => (
                <button
                  key={i}
                  className={styles.suggestion}
                  onClick={() => handleSend(suggestion.slice(2).trim())}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map(msg => (
            <div
              key={msg.id}
              className={`${styles.aiMessage} ${msg.role === 'user' ? styles.aiMessageUser : styles.aiMessageAssistant}`}
            >
              {msg.role === 'assistant' && (
                <div className={styles.aiMsgAvatar}>🤖</div>
              )}
              <div className={styles.aiMsgContent}>
                <div className={styles.aiMsgText}>
                  {msg.content}
                  {msg.isStreaming && <span className={styles.cursor}>▊</span>}
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className={styles.aiInputWrap}>
        <div className={styles.aiInputBar}>
          <button className={styles.aiAttachBtn} title="Attach file">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
            </svg>
          </button>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask OmniOS AI anything..."
            className={styles.aiTextarea}
            rows={1}
          />
          <button
            className={`${styles.aiSendBtn} ${input.trim() ? styles.aiSendActive : ''}`}
            onClick={() => handleSend()}
            disabled={isStreaming || !input.trim()}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
        <p className={styles.aiDisclaimer}>
          AI responses are generated locally. Your data stays on your device.
        </p>
      </div>
    </div>
  );
}
