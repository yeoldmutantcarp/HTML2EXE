const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('html2exeDesktop', Object.freeze({
  isDesktop: true,
  platform: process.platform
}));
