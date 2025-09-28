import { StoreConfig } from "./type";
import { ChatCompletionMessageParam } from "openai/resources/chat/completions";
export const Chat: StoreConfig = {
    name: "chats",
    keyPath: "id",
    indexes: [
        {
            name: "id",
            keyPath: "id",
            unique: true,
        },
        {
            name: "userId",
            keyPath: "userId",
            unique: false,
        },
        {
            name: "content",
            keyPath: "content",
            unique: false,
        },
        {
            name: "createdAt",
            keyPath: "createdAt",
            unique: false,
        },
        {
            name: "updatedAt",
            keyPath: "updatedAt",
            unique: false,
        }
    ],
};
export type ChatItem = ChatCompletionMessageParam & {
    index: number;
    time?: string;
};
export type chatListType = ChatItem[];
export interface ChatType {
    id?: string;
    userId: string;
    content: chatListType | any;
    createdAt: string;
    updatedAt: string;
}
export interface ChatInput {
    userId: string;
    content: chatListType;
}
export interface ChatHistory {
    title: string;
    ans: string;
    time: string;
    key: string;
}
export type ChatHistories = ChatHistory[];