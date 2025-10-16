export interface ProviderProps {
    id: string,
    name: string,
    title: string,
    desc: string,
    models: string[],
    avatar: string,
}
export interface chatMessage {
    role: "user" | "assistant" | "system";
    content: string;
    image?: string;
}
export interface UniversalChunk {
    is_end:boolean;
    result: string;
}