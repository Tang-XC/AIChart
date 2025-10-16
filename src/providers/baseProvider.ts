import { chatMessage, UniversalChunk } from "./type";
export abstract class BaseProvider {
    abstract chat(messages: chatMessage[], model: string): Promise<any>;
    protected abstract transformResponse(chunk:any): UniversalChunk
}