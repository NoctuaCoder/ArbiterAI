# ArbiterAI

Local runtime for AI code agents. You describe a task; ArbiterAI plans, calls tools (shell, git, file ops, SQLite), and executes commands inside an ephemeral Docker container. LLM via Ollama — no cloud, no API costs.

> **Status:** prototype. Last active push: November 2025. Not production-ready. Resuming development.

---

## What it does

- Accepts a natural-language task
- Breaks it into steps using an LLM (Ollama locally, or any OpenAI-compatible endpoint)
- Executes steps inside an isolated Docker sandbox
- Exposes a web UI (React) and a REST API (FastAPI)
- Electron wrapper available for desktop use

---

## Quick start

```bash
git clone https://github.com/NoctuaCoder/ArbiterAI.git
cd ArbiterAI
docker-compose up --build
```

Requires: Docker, Docker Compose, Ollama running locally (`ollama serve`).

Default model: `llama3`. Change in `backend/.env`:

```env
OLLAMA_MODEL=llama3
OLLAMA_BASE_URL=http://localhost:11434
```

---

## Stack

| Layer | Tech |
|---|---|
| **Orchestration** | Python · FastAPI · Celery |
| **Sandbox** | Docker (ephemeral containers per task) |
| **LLM** | Ollama (local) / OpenAI-compatible |
| **Frontend** | React · TypeScript |
| **Desktop** | Electron (optional wrapper) |
| **Storage** | SQLite (task history) |

---

## Tools available to the agent

- `shell` — run arbitrary bash commands inside the container
- `git` — clone, commit, diff
- `file_read` / `file_write` — read and write files in the workspace
- `sqlite` — query a local database
- `http` — make HTTP requests

---

## Project layout

```
.
├── backend/          ← FastAPI server, agent loop, tool definitions
├── frontend/         ← React UI
├── electron-app/     ← optional desktop wrapper
├── docker-compose.yml
├── docs/
│   ├── DOCKER_SANDBOX.md
│   ├── CONTRIBUTING.md
│   └── GITHUB_SETUP.md
└── LICENSE
```

---

## Local LLM

ArbiterAI is designed to run fully offline via [Ollama](https://ollama.com).
For use with [voidkitty-llm](https://github.com/NoctuaCoder/voidkitty-llm) (in development):
set `OLLAMA_BASE_URL` to the voidkitty-llm API endpoint once the HTTP layer is ready.

---

## Roadmap

- [x] Agent loop with tool calling
- [x] Docker sandbox isolation
- [x] React UI + FastAPI backend
- [x] Ollama integration
- [ ] Fix install on clean machine (deps audit)
- [ ] Add screenshot / GIF demo
- [ ] voidkitty-llm as LLM backend
- [ ] Streaming task output to UI
- [ ] Better error recovery in agent loop

---

## License

MIT — see [LICENSE](LICENSE).
