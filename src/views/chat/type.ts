export interface ChatItemType {
    id: string;
    avatar?: string;
    speaker: string;
    content: string;
    time: string;
}
export type ChatListType = ChatItemType[];
export interface ChatListProps {
    data: ChatListType;
}