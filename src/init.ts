import { useDatabaseStore } from '@/store/database';
import { useAppStore } from '@/store/app';
import { useSettingStore } from '@/store/setting';
import { useChatStore } from '@/store/chat';
import { useProviderStore } from './store/provider';

export const initializeApp = async () => {
    const dbStore = useDatabaseStore();
    const appStore = useAppStore();
    const settingStore = useSettingStore();
    const chatStore = useChatStore();
    const providerStore = useProviderStore();
    await dbStore.init();
    await appStore.init(dbStore.instance);
    if (!appStore.userInfo) {
        return Promise.resolve();
    }
    await settingStore.init(dbStore.instance, appStore.userInfo?.id);
    await chatStore.init(dbStore.instance, appStore.userInfo?.id);
    await providerStore.init(dbStore.instance, appStore.userInfo?.id);
};
