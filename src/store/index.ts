import { App } from 'vue';
import { createPinia } from 'pinia';

export { useAppStore } from './app';
export { useSettingStore } from './setting';
export { useDatabaseStore } from './database';
export { useChatStore } from './chat';
export { useProviderStore } from './provider';
const pinia = createPinia();

export default {
    install: (app: App) => {
        app.use(pinia);
    },
};

// 导出Pinia实例，以便在需要时直接使用
export { pinia };
