import OpenAI from "openai";
import { ChatCompletionMessageParam } from "openai/resources/chat/completions";
export interface OpenAIConfig {
    apiKey: string;
    model: string;
    baseURL: string;
    history: ChatCompletionMessageParam[];
}
class OpenAIUtils {
    private static instance: OpenAIUtils;
    private openai: OpenAI;
    private model: string;
    private history: ChatCompletionMessageParam[];
    private constructor(configs: OpenAIConfig) {
        try {
            this.openai = new OpenAI({
                apiKey: configs.apiKey,
                baseURL: configs.baseURL,
            })
            this.model = configs.model;
            this.history = configs.history;
        } catch (error) {
            throw new Error("OpenAIUtils初始化失败");
        }
    }
    public static getInstance(configs: OpenAIConfig): OpenAIUtils {
        if (!OpenAIUtils.instance) {
            OpenAIUtils.instance = new OpenAIUtils(configs);
        }
        return OpenAIUtils.instance;
    }
    public async createCompletion(prompt: string): Promise<string | undefined> {
        try {
            const messages: ChatCompletionMessageParam[] = [...this.history];
            messages.push({ role: "user", content: prompt });
            const completion = await this.openai.chat.completions.create({
                model: this.model,
                messages: messages,
            })
            return completion.choices[0].message.content;
        } catch (error) {
            return undefined;
        } finally {
            this.history.push({ role: "user", content: prompt });
        }
    }
}
export default OpenAIUtils;