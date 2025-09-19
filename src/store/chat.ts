import { ref } from "vue";
import { defineStore } from "pinia";
import {ChatType, Chat as chatSchema} from "@/indexDB/chat";
import { DatabaseManager } from "@/indexDB";
import { generateRandomString } from "@/utils/tools";
export const useChatStore = defineStore("chat", () => {
    const chat = ref<ChatType | null>(null);
    const instance = ref<DatabaseManager | null>(null);
    const getChat = async (userId: string): Promise<ChatType | null> => {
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
        if (chatParams.id) {
            const existingChat = await instance.value.get(chatSchema.name,chatParams.id)
            if (!existingChat) {
                addChat(chatParams)
                return;
            }
            await instance.value.update(chatSchema.name, chatParams);
            chat.value = chatParams;
            return;
        }
        addChat(chatParams)
    }
    const init = async (db: DatabaseManager,userId: string)=>{
        instance.value = db
        chat.value = await getChat(userId);
        if(!chat.value){
            addChat({
                userId: userId,
                content: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            })
        }
    }
    return {
        chat,
        init,
        getChat,
        setChat,
    }
});