import { defineStore } from "pinia";
import { ref } from "vue";
import { ChatType, ChatInput, DatabaseManager, Chat as chatSchema,chatListType } from "../indexDB";
import { useDatabaseStore } from './database';
import { useSettingStore } from './setting';
import { useAppStore } from './app';
import OpenAIUtils from "@/utils/openAI";
export const useOpenAIStore = defineStore("openAI", () => {
    let openAI: OpenAIUtils | null = null;
    const instance = ref<DatabaseManager | null>(null);
    const databaseStore = useDatabaseStore();
    const appStore = useAppStore();
    const settingStore = useSettingStore();
    const init = async () => {
        const setting = await settingStore.getSetting(appStore.userInfo.id);
        openAI = OpenAIUtils.getInstance({
            apiKey: setting.apiKey,
            model: setting.model,
        });
        instance.value = await databaseStore.getInstance();
    }
    const createCompletion = async (prompt: string,history: chatListType): Promise<any | undefined> => {
        if(!instance.value || !openAI){
            await init();
        }
        const messageParams = history.map((item) => ({
            role: item.role,
            content: item.content,
        }));
        return await openAI?.createCompletion(prompt,messageParams);
    }
    return {
        init,
        createCompletion,
    }
})