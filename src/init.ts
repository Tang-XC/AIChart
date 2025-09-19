import { useDatabaseStore } from "@/store/database";
import { useAppStore } from "@/store/app";
import { useSettingStore } from "@/store/setting";
import { useChatStore } from "@/store/chat";
import { useOpenAIStore } from "@/store/openAI";

let initPromise: Promise<void> | null = null;
let isInitialized = false;

export const initializeApp = async () => {
    if (initPromise) {
        return initPromise;
    }
    
    if (isInitialized) {
        return Promise.resolve();
    }

    initPromise = (async () => {
        try {
            const dbStore = useDatabaseStore();
            const appStore = useAppStore();
            const settingStore = useSettingStore();
            const chatStore = useChatStore();
            const openAIStore = useOpenAIStore();

            await dbStore.init();
            await appStore.init(dbStore.instance);
            await settingStore.init(dbStore.instance, appStore.userInfo?.id);
            await chatStore.init(dbStore.instance, appStore.userInfo?.id);
            await openAIStore.init(dbStore.instance, settingStore.setting);
        
            isInitialized = true;
        } catch (error) {
            console.error('App initialization failed:', error);
            initPromise = null;
            isInitialized = false;
            throw error;
        }
    })();

    return initPromise;
};
