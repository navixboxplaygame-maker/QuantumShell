# NEXUS OS

NEXUS OS is an Electron, React, TypeScript, Redux Toolkit, TailwindCSS, Framer Motion, Three.js, SQLite-ready gaming shell for Windows. It is structured as a console-style operating layer that runs on top of Windows, with launcher discovery, local profiles, performance telemetry, AI assistant hooks, customization surfaces, media, mod, social, controller, and developer-mode foundations.

## Current Build

This repository is a production-oriented starter codebase. It includes a working Electron shell, typed renderer state, local IPC APIs, demo game library, launcher scanning hooks, database adapter with SQLite runtime detection, WebSocket telemetry, AI gateway fallback mode, installer configuration, and documentation for extending every major subsystem.

## Stack

- Electron and Electron Vite
- React and TypeScript
- Redux Toolkit and React Redux
- Framer Motion
- TailwindCSS
- Three.js
- SQLite-ready persistence via `node:sqlite` when available, with a JSON fallback for unsupported runtimes
- WebSockets via `ws`

## Quick Start

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run package
```

The Windows installer is produced in `release/`.

## AI

AI features run in local demo mode by default. To enable model-backed answers, copy `.env.example` to `.env` and set `OPENAI_API_KEY`.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Database Schema](docs/DATABASE_SCHEMA.md)
- [API Design](docs/API_DESIGN.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Setup](docs/SETUP.md)
- [D Drive Setup](docs/D_DRIVE.md)
- [Roadmap](docs/ROADMAP.md)
