import { defineStore } from "pinia";
import { ref } from "vue";
import OpenAIUtils, { OpenAIConfig } from "@/utils/openAI";
export const useOpenAIStore = defineStore("openAI", () => {
    const openAI = ref<OpenAIUtils | null>(null);
    const init = async (configs: OpenAIConfig) => {
        openAI.value = OpenAIUtils.getInstance({
            ...configs,
        });
    }
    const createCompletion = async (prompt: string) => {
        return await openAI.value?.createCompletion(prompt);
    }
    return {
        init,
        createCompletion,
    }
})