import { ProviderProps } from './type';
export const Providers: ProviderProps[] = [
    {
        name: 'qwen',
        title: '统义千问',
        desc: '统义千问 阿里出品的大模型',
        models: [
            {
                name: 'qwen-plus',
                desc: 'qwen-plus 模型',
            },
            {
                name: 'qwen-flash',
                desc: 'qwen-flash 模型',
            },
            {
                name: 'qwen-turbo',
                desc: 'qwen-turbo 模型',
            },
            {
                name: 'qwq-plus',
                desc: 'qwq-plus 模型',
            },
            {
                name: 'qwen-long',
                desc: 'qwen-long 模型',
            },
            {
                name: 'qwen-omni-turbo',
                desc: 'qwen-omni-turbo 模型',
            },
            {
                name: 'qwen-omni-turbo-realtime',
                desc: 'qwen-omni-turbo-realtime 模型',
            },
            {
                name: 'qwen3-vl-plus',
                desc: 'qwen3-vl-plus 模型',
            },
        ],
        avatar: 'https://img.alicdn.com/imgextra/i4/O1CN01FQhKxQ1Zz-M8M0O_!!6000000001111-2-tps-256-256.png',
        baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    },
    {
        name: 'gpt',
        title: 'GPT',
        desc: 'OpenAI 美国公司出品的大模型',
        models: [
            {
                name: 'gpt-4o-mini',
                desc: 'gpt-4o-mini 模型',
            },
            {
                name: 'gpt-4o',
                desc: 'gpt-4o 模型',
            },
        ],
        avatar: 'https://img.alicdn.com/imgextra/i4/O1CN01FQhKxQ1Zz-M8M0O_!!6000000001111-2-tps-256-256.png',
        baseUrl: '',
    },
    {
        name: 'DeepSeek',
        title: 'DeepSeek',
        desc: '杭州深度求索开发的大模型',
        models: [
            {
                name: 'deepseek-chat',
                desc: 'deepseek-chat 模型',
            },
            {
                name: 'deepseek-reasoner',
                desc: 'deepseek-reasoner 模型',
            },
        ],
        avatar: 'https://cdn.deepseek.com/platform/favicon.png',
        baseUrl: 'https://api.deepseek.com',
    },
];
