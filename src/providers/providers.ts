import { ProviderProps } from "./type";
export const Providers: ProviderProps[] = [
    {
        id: "1",
        name: "qwen",
        title: "统义千问",
        desc: "统义千问 阿里出品的大模型",
        models: [
            "qwen-plus",
            "qwen-flash",
            "qwen-turbo",
            "qwq-plus",
            "qwen-long",
            "qwen-omni-turbo",
            "qwen-omni-turbo-realtime",
            "qwen3-vl-plus",
        ],
        avatar: "https://img.alicdn.com/imgextra/i4/O1CN01FQhKxQ1Zz-M8M0O_!!6000000001111-2-tps-256-256.png",
        baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
    },
    {
        id: "2",
        name: "gpt",
        title: "GPT",
        desc: "OpenAI 美国公司出品的大模型",
        models: ["gpt-4o-mini", "gpt-4o"],
        avatar: "https://img.alicdn.com/imgextra/i4/O1CN01FQhKxQ1Zz-M8M0O_!!6000000001111-2-tps-256-256.png",
        baseUrl: "",
    },
    {
        id: "3",
        name: "DeepSeek",
        title: "DeepSeek",
        desc: "杭州深度求索开发的大模型",
        models: ["deepseek-chat", "deepseek-reasoner"],
        avatar: "https://cdn.deepseek.com/platform/favicon.png",
        baseUrl: "https://api.deepseek.com",
    },
];
