import { StartChatProps, OnUpdateCallback } from './src/providers/type';
export interface IElectronAPI {
    startChat: (data: StartChatProps) => void;
    onUpdateMessage: (callback: OnUpdateCallback) => void;
}
declare global {
    interface Window {
        electronAPI: IElectronAPI;
    }
}
