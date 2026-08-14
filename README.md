<div align="center">
  <h1 align="center">ArbiterAI</h1>
  <p align="center"><b>Locally-run AI coding agents with Docker-based isolation.</b></p>
  <p align="center">
    <img src="header-arbiter.svg" alt="ArbiterAI Banner" width="100%"/>
  </p>
  <p>
    <img src="https://img.shields.io/badge/Status-Prime%20Stable-89b4fa?style=for-the-badge&logo=codeforces&logoColor=1e1e2e" />
    <img src="https://img.shields.io/badge/Theme-Catppuccin%20Mocha-cba6f7?style=for-the-badge&logo=palette&logoColor=1e1e2e" />
    <img src="https://img.shields.io/badge/License-MIT-a6e3a1?style=for-the-badge&logo=opensourceinitiative&logoColor=1e1e2e" />
  </p>
</div>

---

## 🌟 Overview

**ArbiterAI** is a local runtime and orchestration system for AI coding agents. You describe a task in natural language; ArbiterAI plans the execution, calls tools such as shell, Git, file operations, and database operations, then runs the work inside an ephemeral Docker container. It is designed to run locally with Ollama and isolated execution environments, without relying on paid API calls.

The project includes a **Catppuccin Mocha and glassmorphism** web interface that shares visual components with the Noctua ecosystem (`noctua-niri` and `noctua-material`).

---

## ✨ Key Features

- **Autonomous Agent Loop**: Breaks down complex programming tasks into structured reasoning and tool-calling steps.
- **Docker Sandbox Isolation**: Every task executes in a secure, ephemeral container (`backend/Dockerfile.sandbox`).
- **Noctua Prime UI**: React + Tailwind frontend styled with Catppuccin Mocha colors and gorgeous glassmorphism panels.
- **Local LLM First**: Seamless integration with Ollama (supports `llama3`, `deepseek-coder`, etc.).
- **Desktop Wrapper**: Optional Electron wrapper for native desktop deployment.

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/NoctuaCoder/ArbiterAI.git
cd ArbiterAI

# Start with Docker Compose
docker-compose up --build
```

### Requirements:
- Docker & Docker Compose
- Ollama running locally (`ollama serve`)

Configure your model in `backend/.env`:
```env
OLLAMA_MODEL=llama3
OLLAMA_BASE_URL=http://localhost:11434
```

---

## 🛠️ Stack

| Layer | Technology |
|---|---|
| **Orchestration** | Python · FastAPI · Celery |
| **Sandbox** | Docker (Ephemeral Containers) |
| **LLM** | Ollama (Local) / OpenAI-Compatible API |
| **Frontend** | React · TypeScript · Tailwind CSS (Catppuccin Mocha) |
| **Desktop** | Electron |
| **Storage** | SQLite (Task & History Persistence) |

---

## 📦 Project Structure

```
.
├── backend/          # FastAPI server, agent loop, tool definitions & sandbox manager
├── frontend/         # React UI with Noctua Glassmorphism & Catppuccin Mocha theme
├── electron-app/     # Native desktop wrapper
├── docker-compose.yml
└── docs/             # Setup and developer guides
```

---

## 📄 License

MIT — see [LICENSE](LICENSE).
