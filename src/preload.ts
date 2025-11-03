// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from 'electron';
import { StartChatProps, OnUpdateCallback } from '@/providers/type';

contextBridge.exposeInMainWorld('electronAPI', {
    startChat: (data: StartChatProps) => ipcRenderer.send('startChat', data),
    onUpdateMessage: (callback: OnUpdateCallback) =>
        ipcRenderer.on('update-message', (_, data) => callback(data)),
});
