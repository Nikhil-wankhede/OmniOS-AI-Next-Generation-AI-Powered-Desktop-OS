# OmniOS AI 🌀

OmniOS AI is a modern, next-generation web-based operating system built with Next.js, TypeScript, and Vanilla CSS. It provides a premium, intelligence-driven desktop environment with built-in AI applications, system utility monitors, window management capabilities, and smooth cinematic animations.

---

## 📸 Key Interfaces

### Cinematic Boot Animation
Simulates system hardware initialization, kernel loading, and AI subsystem starting.
![OmniOS AI Boot Screen](public/screenshot-boot.png)

### Interactive OS Desktop
A fluid, interactive layout complete with windows, taskbar, start menu, system status metrics, and pre-packaged applications.
![OmniOS AI Desktop Environment](public/screenshot-desktop.png)

---

## ✨ Features

- 🌀 **Cinematic Startup Sequence**: Custom visual loader showing the OS initialization pipeline.
- 👤 **Lock Screen**: Date/time updates with password reveal flows.
- 🪟 **Window Management**: Drag, resize, maximize, minimize, active focus sorting, and overlay context menu handling.
- 🎨 **Dynamic Glassmorphism UI**: Beautiful styling utilizing gradients, blur filters, customized typography, and micro-animations.
- 🤖 **AI Capabilities Integration**: Designed with system-wide AI assistant panels, widgets, and workflows.
- 📊 **Resource & System Monitor**: Interactive panel showing live CPU, RAM, and Battery statistics.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **State Management**: React Context (`OSContext`)
- **Styling**: Vanilla CSS (CSS Modules + Global Variables)

---

## 🚀 Getting Started

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### 2. Install Dependencies
Clone the repository and run:
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience OmniOS AI.

---

## 📝 Configuration & Architecture

- **App Registry**: Defined in [`src/config/apps.ts`](src/config/apps.ts)
- **OS Context & Reducers**: Handled in [`src/context/OSContext.tsx`](src/context/OSContext.tsx)
- **Window Framework**: Built in [`src/components/window/Window.tsx`](src/components/window/Window.tsx)
- **Theme Variables**: Custom global styling tokens are found in [`src/app/globals.css`](src/app/globals.css)
