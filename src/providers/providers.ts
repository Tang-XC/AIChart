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
        avatar: 'https://assets.alicdn.com/g/qwenweb/qwen-webui-fe/0.0.248/static/qwen_icon_light_84.png',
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
        avatar: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACRElEQVRYhe3WS4iOURgH8J/raEqhmJSVy5iSWbiklIUViyk2LospSSZsLBSRbFiZDQvGihRCxoShRNm4pJFyv5SQUhZCiJI+i/N8zfH6Rr7PJ5v5b85z/ud5zvN/zznPeQ+DGMR/xpAaYtqwEk14ii7cr6eogdCA1yjhCo7gcfRPYSbWoR3j/oWAr7hRge8MESV8yexL9Uy+HZ8LXAteRbIdhbHZ+IQP9UjeFJNtiP4o9ETic9LWlDGsEFvCvr9Jflz/ki4I7g7eSitQRivehN/OjF8bXE04G8FTCgIeSVtCWo2yXw9WZYIXozHssdUmn5slVxDwIARsyZKdLsTvCf5JtCOrFXDMzyc+F3ArS7wUS7J+WxYzBleDn1GtgPtSeeUC5od9F70VYs6E30NMyvgDfnMOhg7Av8OEAteaxfRViLmFF3gmlef+4NdFu3kgEZWwyc+qy3t6OZIU615wD8NuL8QfwrVqBIgJDmb9iVIJlnC+gv8F3At7TkFApxr+F80xSR/GZ/wifIux5Vih/xDeDp95BQE3cbRaAQ0xyaNouwrj3VnijdgavkUB08KeVa2AMRHYiIX6v7pDWu6SdFOWr99t0t8xF9ASbXe1ycsoYU3WL18+zzE141vxXjojuYASDteaHPb6/V3eiIvhcwIjgu/AR3V6F7yV3gLzC/yuSPwMkwtjn6QtqRt69S/p98zeXcG3z69vh7pgNJZhNaZLZVU+DydxPfovMfxPJ63lUZqjGeulUnsjVUVdn2KDGMQ/xw/hZKtMGA891gAAAABJRU5ErkJggg==',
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
