# DIF Digital Ingestion Checklist

## Prerequisites

- Node.js 18+
- npm

## Run (macOS/Linux)

```bash
cd /path/to/DIF_digital_checklist
npm install
npm run dev
```

Client runs on http://localhost:5173 and API server runs on http://localhost:3001.

## Run (Windows PowerShell)

```powershell
cd C:\path\to\DIF_digital_checklist
.\start_dif_checklist_windows.ps1
```

## Run (Windows Command Prompt)

```bat
cd C:\path\to\DIF_digital_checklist
start_dif_checklist_windows.cmd
```

## Build Test

```bash
npm run build
```

## Notes

- The `dev` script starts both backend and frontend together.
- API requests from the client are proxied from `/api` to `http://localhost:3001`.
