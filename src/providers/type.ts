export interface ProviderProps {
    id: string;
    name: string;
    title: string;
    desc: string;
    models: string[];
    avatar: string;
    baseUrl: string;
}
export interface chatMessage {
    role: 'user' | 'assistant' | 'system';
    content: string;
    image?: string;
}
export interface UniversalChunk {
    is_end: boolean;
    result: string;
}
export interface StartChatProps {
    provider: string;
    apiKey: string;
    baseUrl: string;
    model: string;
    messages: chatMessage[];
}
export type OnUpdateCallback = (data: UniversalChunk) => void;
