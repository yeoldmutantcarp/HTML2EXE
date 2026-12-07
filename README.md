# HTML2EXE Studio

HTML2EXE Studio is a multi-file web and desktop application for importing HTML projects and ZIP archives, previewing them, and preparing native Windows desktop apps.

## Live website

The GitHub Pages website is served from the repository root using `index.html`.

## Download the actual Windows EXE

This project builds HTML2EXE Studio as a native Electron application. The finished downloads are **individual .exe files**, published directly as GitHub Release assets (not wrapped in a ZIP).

1. Open the [latest release](https://github.com/yeoldmutantcarp/HTML2EXE/releases/latest).
2. Download **HTML2EXE-Studio-Setup.exe** to install the app, or **HTML2EXE-Studio-Portable.exe** to run the portable app.
3. Run the downloaded EXE. No ZIP extraction or local Node.js installation is required.

A new Windows build is published as a release whenever the app source changes on `main`. You can also start one manually from the **Actions** tab. The EXE is unsigned, so Windows may show a publisher or reputation warning.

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
- `.github/workflows/build-windows.yml` — automated Windows EXE build and direct release publishing
- `tools/verify-site.mjs` — project integrity checks

## Security

Electron Node integration is disabled in the renderer; context isolation and sandboxing are enabled. External HTTP(S) pages open outside the desktop application. Review imported projects and their third-party scripts before packaging or sharing them.
