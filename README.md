<div align="center">
  <img src="./assets/banner-flora.svg" alt="ArbiterAI Banner" width="100%"/>
  <br/><br/>
  <p>
    <a href="https://github.com/NoctuaCoder/ArbiterAI/actions/workflows/ci.yml"><img src="https://github.com/NoctuaCoder/ArbiterAI/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-511c28?style=flat-square&logo=opensourceinitiative&logoColor=f5ebdf" alt="License: MIT" /></a>
    <img src="https://img.shields.io/badge/runtime-Python%20%2B%20Docker-6b2838?style=flat-square&logo=docker&logoColor=f5ebdf" alt="Python + Docker" />
    <img src="https://img.shields.io/badge/llm-Ollama%20Local-84374a?style=flat-square&logo=ollama&logoColor=f5ebdf" alt="Ollama Local" />
  </p>
</div>

---

## 🌟 Overview

**ArbiterAI** is a local runtime and orchestration system for AI coding agents. You describe a task in natural language; ArbiterAI plans the execution, calls tools such as shell, Git, file operations, and database operations, then runs the work inside an ephemeral Docker container. It is designed to run locally with Ollama and isolated execution environments, without relying on paid API calls.

The project includes a dark web interface built with React and Tailwind CSS, designed as part of the open-source Noctua ecosystem alongside [`noctua-niri`](https://github.com/NoctuaCoder/noctua-niri) and [`noctua-llm`](https://github.com/NoctuaCoder/noctua-llm).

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
