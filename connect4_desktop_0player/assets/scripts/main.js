const {
  app,
  BrowserWindow,
  screen,
  globalShortcut,
  ipcMain,
  powerMonitor,
} = require("electron");

let win = null;

let idleInterval;

// Allow renderer to change mouse interaction
ipcMain.on("set-ignore-mouse", (event, ignore) => {
  const window = BrowserWindow.fromWebContents(event.sender);

  if (window) {
    window.setIgnoreMouseEvents(ignore, { forward: true });
  }
});

function createWindow() {
  if (win) return;

  const { x, y, width, height } = screen.getPrimaryDisplay().bounds;

  win = new BrowserWindow({
    x,
    y,
    width,
    height,
    fullscreen: true,
    frame: false,
    backgroundColor: "#000000",
    alwaysOnTop: true,
    skipTaskbar: true,
    focusable: true,
    show: false,

    webPreferences: {
      backgroundThrottling: false,
      preload: __dirname + "/preload.js",
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  win.setAlwaysOnTop(true, "screen-saver");

  win.loadFile("index.html");

  win.once("ready-to-show", () => {
    win.show();
  });

  win.webContents.on("before-input-event", (event, input) => {
    if (input.type === "keyDown" || input.type === "mouseDown") {
      closeWindow();
    }
  });

  win.on("closed", () => {
    win = null;
  });
}

function closeWindow() {
  if (win && !win.isDestroyed()) {
    win.close();
  }
}

app.whenReady().then(() => {
  createWindow();

  globalShortcut.register("Escape", () => {
    app.quit();
  });

  let previousIdleTime = powerMonitor.getSystemIdleTime();

  idleInterval = setInterval(() => {
    const idleTime = powerMonitor.getSystemIdleTime();

    if (idleTime < previousIdleTime) {
      app.quit();
    }

    previousIdleTime = idleTime;
  }, 200);
});

app.on("window-all-closed", () => {
  app.quit();
});

app.on("will-quit", () => {
  clearInterval(idleInterval);
  globalShortcut.unregisterAll();
});
