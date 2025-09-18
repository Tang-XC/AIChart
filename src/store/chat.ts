import { ref } from "vue";
import { defineStore } from "pinia";
import {ChatType, Chat as chatSchema} from "@/indexDB/chat";
import { DatabaseManager } from "@/indexDB";
import { useDatabaseStore } from "./database";
import { generateRandomString } from "@/utils/tools";
export const useChatStore = defineStore("chat", () => {
    const chat = ref<ChatType | null>(null);
    const instance = ref<DatabaseManager | null>(null);
    const databaseStore = useDatabaseStore();
    const init = async ()=>{
        instance.value = await databaseStore.getInstance();
    }
    const getChat = async (userId: string): Promise<ChatType | null> => {
        if (!instance.value) {
            await init();
        }
        const chats: ChatType | null = await instance.value.getByField(chatSchema.name, "userId", userId);
        chat.value = chats;
        return chat.value;
    }
    const addChat = async (chatParams: ChatType): Promise<void> => {
        const params = {
            id: generateRandomString(6),
            ...chatParams
        }
        await instance.value.add(chatSchema.name, params)
        chat.value = params
    }
    const setChat = async (chatParams: ChatType): Promise<void> => {
        if (!instance.value) {
            await init();
        }
        if (chatParams.id) {
            const existingChat = await getChat(chatParams.id);
            if (!existingChat) {
                addChat(chatParams)
                return;
            }
            await instance.value.update(chatSchema.name, chatParams);
            chat.value = chatParams;
        }
        addChat(chatParams)
    }
    return {
        chat,
        getChat,
        setChat
    }
});