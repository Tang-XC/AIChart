import OpenAI from "openai";
import { Stream } from "openai/core/streaming";
import {
    ChatCompletion,
    ChatCompletionChunk,
    ChatCompletionMessageParam,
} from "openai/resources/chat/completions";
export interface OpenAIConfig {
    apiKey: string;
    model: string;
}
class OpenAIUtils {
    private static instance: OpenAIUtils;
    private openai: OpenAI;
    private model: string;
    private constructor(configs: OpenAIConfig) {
        try {
            this.openai = new OpenAI({
                apiKey: configs.apiKey,
                baseURL: "https://dashscope.aliyuncs.com/compatible-mode/v1",
                dangerouslyAllowBrowser: true,
            });
            this.model = configs.model;
        } catch (error) {
            console.error("error", error);
            throw new Error("OpenAIUtils初始化失败");
        }
    }
    public static getInstance(configs: OpenAIConfig): OpenAIUtils {
        if (!OpenAIUtils.instance) {
            OpenAIUtils.instance = new OpenAIUtils(configs);
        }
        return OpenAIUtils.instance;
    }
    public async createCompletion(
        prompt: string,
        history: any[] = [],
        stream: boolean = false
    ): Promise<string | Stream<ChatCompletionChunk> | undefined> {
        try {
            const messages: ChatCompletionMessageParam[] = [
                { role: "system", content: "You are a helpful assistant." },
                ...history,
                { role: "user", content: prompt },
            ];
            const completion = await this.openai.chat.completions.create(
                {
                    model: this.model,
                    messages: messages,
                    stream: stream,
                }
            );
            if (stream) {
                return completion as Stream<ChatCompletionChunk>;
            } else {
                return (completion as ChatCompletion).choices[0].message.content;
            }
        } catch (error) {
            console.error("error", error);
            return undefined;
        }
    }
    
}
export default OpenAIUtils;
