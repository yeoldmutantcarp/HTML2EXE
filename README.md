# HTML2EXE Studio

HTML2EXE Studio is a multi-file web and desktop application for importing HTML projects and ZIP archives, previewing them, and preparing native Windows desktop apps.

## Live website

The GitHub Pages website is still served from the repository root using `index.html`. The existing website remains in place; the desktop-app files are additional project files.

## Download the native Windows EXE

This repository now includes an Electron desktop shell and a GitHub Actions Windows build.

1. Open the repository's **Actions** tab.
2. Choose **Build HTML2EXE Studio for Windows** and run the workflow.
3. Open the completed run.
4. Download the `HTML2EXE-Studio-Windows-EXE` artifact.
5. Extract the artifact ZIP. It contains the Windows installer and portable EXE.

The GitHub Windows runner compiles the application, so Node.js is not required on your own computer. The workflow artifact is retained for 14 days. The EXE is unsigned, so Windows may show a publisher or reputation warning.

## Optional local Windows build

Install Node.js 24 or later, then run:

```powershell
npm install
npm run check
npm run dist:win
```

The installer and portable EXE are written to `dist/`.

## Project layout

- `index.html` — GitHub Pages entry point and Studio interface
- `assets/icons/app.ico` — Studio Windows icon
- `electron/main.cjs` — native Electron window, AppUserModelID and taskbar identity
- `electron/preload.cjs` — isolated preload bridge
- `package.json` — Electron and electron-builder configuration
- `.github/workflows/build-windows.yml` — automated Windows EXE build
- `tools/verify-site.mjs` — project integrity checks

## Security

Electron Node integration is disabled in the renderer; context isolation and sandboxing are enabled. External HTTP(S) pages open outside the desktop application. Review imported projects and their third-party scripts before packaging or sharing them.
