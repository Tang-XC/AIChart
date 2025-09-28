import { defineStore } from "pinia";
import { ref } from "vue";
import { DatabaseManager, SettingType, chatListType } from "../indexDB";
import OpenAIUtils from "@/utils/openAI";
export const useOpenAIStore = defineStore("openAI", () => {
    let openAI: OpenAIUtils | null = null;
    const instance = ref<DatabaseManager | null>(null);
    const createCompletion = async (
        prompt: string,
        history: chatListType,
        stream: boolean = false
    ): Promise<any | undefined> => {
        const messageParams = history.map((item) => ({
            role: item.role,
            content: item.content,
        }));
        console.log('messageParams',messageParams)
        return await openAI?.createCompletion(prompt, messageParams,stream);
    };
    const init = async (db: DatabaseManager, setting: SettingType) => {
        instance.value = db;
        if (setting) {
            openAI = OpenAIUtils.getInstance({
                apiKey: setting.apiKey,
                model: setting.model,
            });
        }
    };
    return {
        init,
        createCompletion,
    };
});
