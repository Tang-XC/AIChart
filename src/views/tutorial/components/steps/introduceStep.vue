<template>
    <div>
        <div class="text-center">
            <div class="avatar placeholder mb-6">
                <div
                    class="bg-gradient-to-r from-primary to-secondary text-primary-content rounded-full w-20"
                    style="display: grid; place-content: center"
                >
                    <SvgIcon :name="'logo'" :size="44" />
                </div>
            </div>
            <h2
                class="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary"
            >
                欢迎使用 AIChat
            </h2>
            <p class="text-lg text-base-content/80 mb-6">
                您的智能聊天助手，让对话变得更加智能和有趣
            </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div
                v-for="feature in features"
                :key="feature.title"
                class="flex items-start space-x-3 p-4 bg-base-200 rounded-lg"
            >
                <div class="avatar placeholder">
                    <div>
                        <SvgIcon :name="feature.icon" :size="32" />
                    </div>
                </div>
                <div>
                    <h3 class="font-semibold mb-1">{{ feature.title }}</h3>
                    <p class="text-sm text-base-content/70">
                        {{ feature.description }}
                    </p>
                </div>
            </div>
        </div>

        <div class="text-center pt-4">
            <p class="text-base-content/60 text-sm">
                让我们开始设置您的个人资料，以便为您提供更好的服务
            </p>
        </div>
    </div>
</template>

<script setup lang="ts">
import { SvgIcon } from '@/components/SvgIcon';

interface Feature {
    title: string;
    description: string;
    icon: string;
}

const features: Feature[] = [
    {
        title: '智能对话',
        description: '提供自然流畅的对话体验',
        icon: 'dialog',
    },
    {
        title: '精准理解',
        description: '准确理解您的需求',
        icon: 'target',
    },
    {
        title: '快速响应',
        description: '毫秒级响应速度，让对话更加流畅',
        icon: 'speed',
    },
    {
        title: '安全可靠',
        description: '保护您的隐私，确保对话内容安全',
        icon: 'security',
    },
];
</script>
