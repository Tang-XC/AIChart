import { ref, toRaw } from "vue";
import { defineStore } from "pinia";
import { ChatType, Chat as chatSchema, ChatItem, ChatHistories } from "@/indexDB/chat";
import { DatabaseManager } from "@/indexDB";
import { generateRandomString } from "@/utils/tools";
export const useChatStore = defineStore("chat", () => {
    const chat = ref<ChatType | null>(null);
    const chatHistory = ref<ChatHistories | []>([]);
    const instance = ref<DatabaseManager | null>(null);
    const activeChatId = ref<string | null>(null);
    const getChat = async (id: string): Promise<ChatType | null> => {
        const chats: ChatType | null = await instance.value.getByField(chatSchema.name, "id", id);
        chat.value = chats;
        return chat.value;
    }
    const getChatHistory = async (): Promise<ChatHistories | []> => {
        const result: ChatType[] | null = await instance.value.getAll(chatSchema.name, "createdAt");
        chatHistory.value = result.map(item => {
            const lastAskIndex = item.content.length - 2;
            const lastAnswerIndex = item.content.length - 1;
            const title: string = item.content[lastAskIndex] ? item.content[lastAskIndex].content as string : "新对话";
            const ans: string = item.content[lastAnswerIndex] ? item.content[lastAnswerIndex].content as string : "";
            return {
                title: title,
                ans: ans,
                time: new Date(item.createdAt).toISOString(),
                key: item.id
            }
        })
        return chatHistory.value;
    }
    const addChat = async (chatParams: ChatType): Promise<string> => {
        const params = {
            id: generateRandomString(6),
            ...chatParams
        }
        await instance.value.add(chatSchema.name, params)
        await getChatHistory()
        await getChat(params.id)
        chat.value = params
        activeChatId.value = params.id
        return params.id
    }
    const setChat = async (chatParams: ChatType): Promise<string> => {
        if (chatParams.id) {
            const existingChat = await instance.value.get(chatSchema.name, chatParams.id)
            if (!existingChat) {
                addChat(chatParams)
                return;
            }
            await instance.value.update(chatSchema.name, chatParams);
            chat.value = chatParams;
            await getChatHistory()
            return chatParams.id;
        }
        return addChat(chatParams)
    }
    const deleteChat = async (id: string): Promise<void> => {
        await instance.value.delete(chatSchema.name, id);
        await getChatHistory();
        await getChat(activeChatId.value);
    }
    const getLastChatId = async (): Promise<string | null> => {
        const chats: ChatType[] | null = await instance.value.getAll(chatSchema.name);
        return chats.length !== 0 ? chats[chats.length - 1].id : null;
    }
    const appendChatContent = (content: ChatItem) => {
        chat.value.content.push(content);
        setChat(toRaw(chat.value))
    }
    const init = async (db: DatabaseManager, userId: string) => {
        instance.value = db
        activeChatId.value = await getLastChatId();
        if (!activeChatId.value) {
            await addChat({
                userId: userId,
                content: [],
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            })
        }
        chat.value = await getChat(activeChatId.value);
    }
    return {
        chat,
        chatHistory,
        activeChatId,
        init,
        getChat,
        getChatHistory,
        setChat,
        addChat,
        deleteChat,
        appendChatContent
    }
});