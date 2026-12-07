const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

const APP_ID = 'com.yeoldmutantcarp.html2exe.studio';
const APP_NAME = 'HTML2EXE Studio';
const ROOT = path.resolve(__dirname, '..');
const ENTRY = path.join(ROOT, 'index.html');

// Keep runtime icon files outside app.asar so Windows can read them.
const ICON_PATH = app.isPackaged
  ? path.join(process.resourcesPath, 'app.ico')
  : path.join(ROOT, 'assets', 'icons', 'app.ico');

if (process.platform === 'win32') app.setAppUserModelId(APP_ID);

function createMainWindow() {
  const hasIcon = fs.existsSync(ICON_PATH);
  const win = new BrowserWindow({
    width: 1540,
    height: 980,
    minWidth: 1040,
    minHeight: 700,
    show: false,
    title: APP_NAME,
    backgroundColor: '#080d19',
    autoHideMenuBar: true,
    ...(hasIcon ? { icon: ICON_PATH } : {}),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false
    }
  });

  if (process.platform === 'win32' && hasIcon) {
    win.setIcon(ICON_PATH);
    win.setAppDetails({
      appId: APP_ID,
      appIconPath: ICON_PATH,
      appIconIndex: 0,
      relaunchCommand: process.execPath,
      relaunchDisplayName: APP_NAME
    });
  }

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    const ownPage = pathToFileURL(ENTRY).href;
    if (url !== ownPage && !url.startsWith('file://')) {
      event.preventDefault();
      if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    }
  });

  win.once('ready-to-show', () => win.show());
  win.loadFile(ENTRY);
  return win;
}

app.whenReady().then(() => {
  if (process.platform === 'win32') app.setAppUserModelId(APP_ID);
  Menu.setApplicationMenu(null);
  createMainWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
