// FIXME
// require('update-electron-app')()
const { updateElectronApp } = require('update-electron-app')
updateElectronApp()

// const { app, BrowserWindow } = require('electron')

// https://www.electronjs.org/zh/docs/latest/tutorial/tutorial-first-app
// 带类型的导入别名
// 为了在编写 TypeScript 代码时进行更好的类型检查，您可以选择从electron / main导入主进程模块。
const { app, BrowserWindow, ipcMain } = require('electron/main')

console.log('[Main Process] Hello from Electron 👋')

const path = require('node:path')

const RENDERER_DIR = path.join(__dirname, '..', 'renderer')

const createWindow = () => {
    // https://www.electronjs.org/zh/docs/latest/api/browser-window
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        autoHideMenuBar: true,

        // https://www.electronjs.org/zh/docs/latest/api/structures/browser-window-options
        // https://www.electronjs.org/zh/docs/latest/api/structures/web-preferences

        webPreferences: {
            preload: path.join(__dirname, '..', 'preload.js')
        }
    })

    console.log('[console log] RENDERER_DIR: ' + RENDERER_DIR)
    win.loadFile(path.join(RENDERER_DIR, 'index.html'))
}

ipcMain.handle('get-app-version', () => {
    return app.getVersion()
})

// app.whenReady().then(() => {
app.on('ready', () => {
    ipcMain.handle('ping', () => 'pong')
    createWindow()

    // https://www.electronjs.org/zh/docs/latest/tutorial/tutorial-first-app#open-a-window-if-none-are-open-macos
    // app.on('activate', () => {
    //     if (BrowserWindow.getAllWindows().length === 0) {
    //         createWindow()
    //     }
    // })
})

console.log('[Main Process] Platform: ' + process.platform)

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        console.log('[console log] Application will quit')
        app.quit()
    }
})
