import { app, BrowserWindow, Menu, ipcMain } from 'electron';
import path from 'node:path';
import started from 'electron-squirrel-startup';
import { StartChatProps, UniversalChunk } from './providers/type';
import { createProvider } from './providers/createProvider';

// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (started) {
    app.quit();
}

const createWindow = () => {
    // Create the browser window.
    const mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        resizable: false,
        // 隐藏标题栏
        titleBarStyle: 'hidden',
        // windows/linux 中导出控制栏功能
        ...(process.platform !== 'darwin' ? { titleBarOverlay: true } : {}),
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
        },
    });

    // 监听startChat事件
    ipcMain.on('startChat', async (event, data: StartChatProps) => {
        console.log('data', data)
        try {
            const { provider, apiKey, baseUrl, model, messages } = data;
            const client = createProvider(provider, {
                apiKey,
                baseUrl,
            });
            const stream = await client.chat(messages, model);
            for await (const chunk of stream) {
                const { is_end, result } = chunk;
                const content: UniversalChunk = {
                    is_end,
                    result,
                };
                mainWindow.webContents.send('update-message', content);
            }
        } catch (error) {
            console.log('error', error)
        }
    });

    // and load the index.html of the app.
    if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
        mainWindow.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
    } else {
        mainWindow.loadFile(
            path.join(
                __dirname,
                `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`
            )
        );
    }

    // Open the DevTools.
    mainWindow.webContents.openDevTools();

    // Remove the default menu bar
    Menu.setApplicationMenu(null);
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.on('ready', createWindow);

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.
