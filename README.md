<div align="center">
  <h1 align="center">ArbiterAI</h1>
  <p align="center"><b>Autonomous Local Code Agent with Docker Sandbox Isolation — Noctua Prime Edition</b></p>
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

**ArbiterAI** is a local runtime and orchestration system for autonomous AI code agents. You describe a natural-language task; ArbiterAI plans the execution, calls tools (shell, git, file ops, database), and safely runs everything inside an ephemeral Docker container. Powered locally by **Ollama** — zero cloud dependencies, complete privacy, and zero API costs.

Now updated to the **Noctua Prime Edition**, featuring a stunning **Catppuccin Mocha + Glassmorphism** web interface that matches the Noctua ecosystem (`noctua-niri` and `noctua-material`).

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
