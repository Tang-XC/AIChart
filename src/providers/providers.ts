import { ProviderProps } from './type';
export const Providers: ProviderProps[] = [
    {
        name: 'qwen',
        title: '通义千问',
        desc: '通义千问 阿里出品的大模型',
        apiKey: 'sk-ff15352ec53a4c948184740ca104bc4a',
        models: [
            {
                name: 'qwen-plus',
                desc: '通义千问的旗舰均衡版模型，在广泛任务中实现顶级性能，适用于需要高级推理和深刻理解的复杂任务。',
            },
            {
                name: 'qwen-flash',
                desc: '通义千问的轻量极速版模型，在性能与效率间取得了平衡，特点是响应速度快。',
            },
            {
                name: 'qwen-turbo',
                desc: '通义千问系列的轻量级主力模型，响应迅速，定价具有竞争力，适用于对成本敏感的应用场景。',
            },
            {
                name: 'qwq-plus',
                desc: 'qwq-plus 模型',
            },
            {
                name: 'qwen-long',
                desc: '专为处理长文本设计的模型，支持长上下文长度，适合进行长文档分析、总结等任务。',
            },
            {
                name: 'qwen-omni-turbo',
                desc: '通义千问的全模态轻量化模型，能够理解和处理文本、图像、音频等多种信息，并具备快速的响应能力。',
            },
            {
                name: 'qwen-omni-turbo-realtime',
                desc: '支持实时交互的全模态轻量化模型，适用于需要低延迟、多轮次的多模态对话场景。',
            },
            {
                name: 'qwen3-vl-plus',
                desc: '通义千问的增强版视觉-语言模型，专注于视觉理解与感知任务，在处理图像和视频相关的问答、分析等方面能力突出。',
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
                desc: 'OpenAI推出的高效轻量级模型，是GPT-4系列中成本更优的版本，在保持核心能力的同时，响应速度更快，适用于广泛的日常任务。',
            },
            {
                name: 'gpt-4o',
                desc: 'OpenAI当前的主力多模态旗舰模型，在文本、图像、语音等多种模态的理解和生成上均表现出色，具备强大的推理和对话能力。',
            },
        ],
        avatar: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAACRElEQVRYhe3WS4iOURgH8J/raEqhmJSVy5iSWbiklIUViyk2LospSSZsLBSRbFiZDQvGihRCxoShRNm4pJFyv5SQUhZCiJI+i/N8zfH6Rr7PJ5v5b85z/ud5zvN/zznPeQ+DGMR/xpAaYtqwEk14ii7cr6eogdCA1yjhCo7gcfRPYSbWoR3j/oWAr7hRge8MESV8yexL9Uy+HZ8LXAteRbIdhbHZ+IQP9UjeFJNtiP4o9ETic9LWlDGsEFvCvr9Jflz/ki4I7g7eSitQRivehN/OjF8bXE04G8FTCgIeSVtCWo2yXw9WZYIXozHssdUmn5slVxDwIARsyZKdLsTvCf5JtCOrFXDMzyc+F3ArS7wUS7J+WxYzBleDn1GtgPtSeeUC5od9F70VYs6E30NMyvgDfnMOhg7Av8OEAteaxfRViLmFF3gmlef+4NdFu3kgEZWwyc+qy3t6OZIU615wD8NuL8QfwrVqBIgJDmb9iVIJlnC+gv8F3At7TkFApxr+F80xSR/GZ/wifIux5Vih/xDeDp95BQE3cbRaAQ0xyaNouwrj3VnijdgavkUB08KeVa2AMRHYiIX6v7pDWu6SdFOWr99t0t8xF9ASbXe1ycsoYU3WL18+zzE141vxXjojuYASDteaHPb6/V3eiIvhcwIjgu/AR3V6F7yV3gLzC/yuSPwMkwtjn6QtqRt69S/p98zeXcG3z69vh7pgNJZhNaZLZVU+DydxPfovMfxPJ63lUZqjGeulUnsjVUVdn2KDGMQ/xw/hZKtMGA891gAAAABJRU5ErkJggg==',
        baseUrl: '',
    },
    {
        name: 'deepseek',
        title: 'DeepSeek',
        desc: '杭州深度求索开发的大模型',
        apiKey: 'sk-703bd104a2d74d45b072691a610067bb',
        models: [
            {
                name: 'deepseek-chat',
                desc: 'DeepSeek V3.1架构下的通用对话模式，响应快速，适合日常聊天、创意写作、情感表达等需要即时反馈的场景。',
            },
            {
                name: 'deepseek-reasoner',
                desc: 'DeepSeek V3.1架构下的深度推理模式，适合编程、数学、逻辑分析等复杂任务，在推理时会生成完整的思考链条。',
            },
        ],
        avatar: 'https://cdn.deepseek.com/platform/favicon.png',
        baseUrl: 'https://api.deepseek.com',
    },
];