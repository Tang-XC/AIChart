import {chatListType} from "@/indexDB/chat";
export interface ChatListProps {
    data: chatListType;
    isLoading: boolean;
    currentAns: string;
}