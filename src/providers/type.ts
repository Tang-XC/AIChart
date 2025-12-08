export interface ProviderModel {
    name: string;
    desc: string;
    apiKey?: string;
}
export interface ProviderProps {
    id?: string;
    name: string;
    title: string;
    desc: string;
    apiKey?: string;
    models: ProviderModel[];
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
