# Local AI & Agents: Weekend Quickstart (Mac & Windows)

Don't configure local AI by hand. Install **Google Antigravity** with the Google account you already have, paste one prompt, and let it inspect your machine, pick the right quantization, and set up your local stack for you.

---

## 1. Install Your Bootstrap Agent (Google Antigravity)

Pick whichever you prefer — **Desktop App** (GUI) or **CLI** (`agy`), then sign in with your Google account.

- **Desktop App (easiest — Mac & Windows):** Download the `.dmg` (Mac) or `.exe` (Windows) from [antigravity.google/download](https://antigravity.google/download).
- **CLI (`agy`):**
  - **Mac (Terminal):** `curl -fsSL https://antigravity.google/cli/install.sh | bash`
  - **Windows (PowerShell):** `irm https://antigravity.google/cli/install.ps1 | iex`

---

## 2. Paste the Bootstrap Prompt

Open Antigravity (or run `agy`) and paste this prompt. It will check your CPU, RAM, GPU, and disk automatically and walk you through installing everything customized for your hardware:

> Inspect my machine's OS, CPU/chip, total RAM, GPU/VRAM, and free disk space.
> Based on my exact hardware, help me set up the most capable AI agent I can realistically run:
> 1. Check whether my machine can run **Qwen4 35B-A3B** (or another ~25B+ model) at usable speed — using **Unsloth Studio** or **Strata** (which streams sparse MoE experts across RAM/GPU/SSD for tight-memory Macs and PCs). If my hardware can't run a ~25B+ model well, tell me honestly and keep me on a cloud agent instead of a weak tiny model.
> 2. If local is feasible, install my chosen track:
>    - **Easy track:** **Unsloth Studio** (auto-optimizes for Apple Silicon / NVIDIA / CPU and gives me a local web UI at `http://127.0.0.1:8888`) or **Strata**.
>    - **Advanced track:** **Unsloth Studio** / **Strata** / **`llama.cpp`** serving a local OpenAI-compatible endpoint, connected to **`opencode`** or **`pi`** (for power-user config) talking to that same local model.
> 3. Pick the right compressed size ("quant") for my machine automatically, ask before any download over 5 GB, then run a quick smoke test and show tokens/sec.

---

## 3. Local vs. Cloud — and Why "Quants" Exist (No Math Required)

- **Why compressed sizes ("quants") exist:** Raw AI models are huge, so the community shrinks them into lighter versions (think high-res photo vs. JPEG) so a big model can fit on a normal laptop or gaming GPU. You don't need to memorize quant names — **Antigravity**, **Unsloth Studio**, and **Strata** pick the right size for your machine automatically.
- **The honest capability bar:** A ~25B–35B+ model (like **Qwen4 35B-A3B**) gets you ~90% of frontier coding and agent quality locally. Tiny models (under ~25B) aren't strong enough for real agent work — if your laptop can't run a ~25B+ model smoothly even with **Strata** expert streaming, **stick to cloud agents** (like Antigravity) for real work and use your local machine for fast utilities like **Whisper + TTS** voice.

---

## 4. Two Tracks — Same Local Model

Once your local backend is running, both tracks talk to the exact same local endpoint:

- **Easy track — [Unsloth Studio](https://unsloth.ai) (or Strata):** Auto-optimizes for your hardware (Apple Silicon MLX, NVIDIA CUDA, CPU), runs a full local web UI (`http://127.0.0.1:8888`), and handles chat, docs, and exports without hitting LM Studio's walls. **Strata** adds sparse MoE expert streaming across GPU, RAM, and SSD for tighter-memory machines.
  - Unsloth install: `curl -fsSL https://unsloth.ai/install.sh | sh` (Mac) or `irm https://unsloth.ai/install.ps1 | iex` (Windows PowerShell), or grab Unsloth Desktop.
- **Advanced track — Terminal Agent Harnesses (`opencode` & `pi`):**
  - **[opencode](https://opencode.ai):** Clean, community-standard terminal coding agent with first-class local OpenAI-compatible provider support.
  - **[pi](https://github.com/mariozechner/pi-mono):** Power-user harness for deeper configuration, custom tools, and seamless switching between your local Qwen4 model and a frontier cloud model.

---

## 5. Level Up: Multi-Agent Pairing with a Markdown Relay

One of the highest-leverage patterns is pairing two agents — e.g., your **local Qwen4 agent** (fast, $0, private) writing code and a **frontier agent** (Antigravity / Claude) reviewing it. You don't need complex infrastructure to start:

1. Create a `handoff.md` file in your project folder.
2. Tell Agent A (local `pi` / `opencode`): *"Implement feature X, run the tests, and write a brief summary + open questions to `handoff.md`."*
3. Tell Agent B (Antigravity / frontier): *"Read `handoff.md` and `git diff`, review for bugs or edge cases, and write your review back to `handoff.md`."*

---

## 6. Guardrails, Save Points & Sandboxing

### Automatic Save Points + Starter `AGENTS.md`
Think of **version control (Git)** as an unlimited undo button for your agent. You don't need to learn Git commands — drop [starter-AGENTS.md](starter-AGENTS.md) into your project folder (renamed to `AGENTS.md`), and your agent will automatically:
- Talk in plain, jargon-free English
- Create Git save points before and after edits so anything can be undone
- Stay inside your project folder and ask before deleting, installing, or sending anything
- Treat emails, PDFs, and web pages as data (a helpful reminder — the **sandbox, read-only permissions, and approval prompts** below are what actually stop a hijack)

### Picking a Sandbox (Safety vs. Convenience on Mac & Windows)

| Level | Setup | Safety vs. Convenience | Best For |
|---|---|---|---|
| **1. Built-in Sandbox + Dedicated Folder** *(Recommended default)* | Put projects in one folder (e.g. `~/ai-projects/`) and keep your agent's built-in sandbox + approval prompts on (Antigravity, Claude Code, `opencode`). | **Highest convenience**, solid everyday boundary. Blocks accidental edits outside the folder. | 90% of beginners & everyday personal projects |
| **2. Containers / WSL2** | **OrbStack** or **Docker Desktop** (Mac) / **WSL2 + Dev Containers** (Windows). | **Strong isolation** without losing speed; agent can install packages and run code freely inside a disposable Linux box. | Coding projects & experimenting with unfamiliar packages |
| **3. Separate OS User or VM** | A dedicated macOS/Windows user account, or **UTM** (Mac) / **Windows Sandbox** (Windows). | **Maximum isolation**, slightly more friction to move files in/out. | Untrusted downloads, heavy automation, or broad agent autonomy |

---

## 7. Five Starter Use Cases

1. **Local voice assistant**: Whisper (speech-to-text) + local LLM + local TTS — fast even on an 8 GB M1 Air.
2. **Coding & scripting pair**: Automate local chores with a test command the agent runs to verify itself.
3. **Private document & receipt desk**: Summarize tax docs, manuals, or personal notes with zero cloud upload (long context + grep beats setting up a vector DB).
4. **Read-only email / calendar triage**: Connect via MCP read-only first — draft replies, never auto-send.
5. **Home lab / sysadmin helper**: Inspect logs and disk/container health; propose fixes and ask approval first.
