const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

const APP_URL = 'https://tlops.onrender.com/';
const APP_ORIGIN = new URL(APP_URL).origin;

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 900,
    minHeight: 600,
    title: 'TinkerLab Inventory (TLOPS)',
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  Menu.setApplicationMenu(null);

  // Open external links outside TLOPS in the user's default browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith(APP_ORIGIN)) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  mainWindow.webContents.on('did-fail-load', (_event, errorCode, errorDescription, validatedURL, isMainFrame) => {
    if (!isMainFrame || errorCode === -3) return;
    const offlineHtml = `
      <!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <title>TinkerLab - Connection Error</title>
          <style>
            body { font-family: Segoe UI, system-ui, sans-serif; display: flex; min-height: 100vh; align-items: center; justify-content: center; margin: 0; background: #f8fafc; color: #0f172a; }
            .card { max-width: 420px; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 28px; text-align: center; box-shadow: 0 4px 20px rgba(15,23,42,0.06); }
            h1 { font-size: 20px; margin: 0 0 8px; }
            p { font-size: 14px; color: #475569; line-height: 1.5; margin: 0 0 18px; }
            button { background: #2563eb; color: #fff; border: 0; border-radius: 8px; padding: 10px 20px; font-size: 14px; font-weight: 600; cursor: pointer; }
            button:hover { background: #1d4ed8; }
          </style>
        </head>
        <body>
          <div class="card">
            <h1>Unable to reach TinkerLab</h1>
            <p>Could not connect to ${APP_URL} (${errorDescription}). Please check your internet connection and try again.</p>
            <button onclick="location.href='${APP_URL}'">Retry Connection</button>
          </div>
        </body>
      </html>
    `;
    mainWindow.loadURL('data:text/html;charset=utf-8,' + encodeURIComponent(offlineHtml));
  });

  mainWindow.loadURL(APP_URL);
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
