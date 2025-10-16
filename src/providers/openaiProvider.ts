import { BaseProvider } from "./baseProvider";
import { chatMessage, UniversalChunk } from "./type";
import { OpenAI } from "openai";
export interface OpenAIConfig {
    apiKey: string;
    baseUrl: string;
}
export class OpenaiProvider extends BaseProvider {
    private client: OpenAI;
    constructor(config: OpenAIConfig) {
        super();
        try {
            this.client = new OpenAI({
                apiKey: config.apiKey,
                baseURL: config.baseUrl,
                dangerouslyAllowBrowser: true,
            });
        } catch (error) {
            console.error("Provider初始化失败", error);
            throw new Error("Provider初始化失败");
        }
    }
    async chat(messages: chatMessage[], model: string): Promise<AsyncIterable<UniversalChunk>> {
        try {
            const stream = await this.client.chat.completions.create({
                model: model,
                messages: messages,
                stream: true,
            });
            const self = this;
            return {
                async *[Symbol.asyncIterator]() {
                    for await (const chunk of stream) {
                        yield self.transformResponse(chunk);
                    }
                },
            };
        } catch (error) {
            console.error("Provider调用chat失败", error);
            throw new Error("Provider调用chat失败");
        }
    }
    protected transformResponse(
        chunk: OpenAI.Chat.Completions.ChatCompletionChunk
    ): UniversalChunk {
        const choice = chunk.choices[0];
        return {
            is_end: choice.finish_reason === "stop",
            result: choice.delta.content || "",
        };
    }
}
