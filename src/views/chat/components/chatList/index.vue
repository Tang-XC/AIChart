<template>
    <div ref="_ref">
        <!-- 消息列表 -->
        <div class="mb-4" v-for="(item, index) in handledData" :key="index">
            <div
                :class="[
                    'chat',
                    item.role === 'user' ? 'chat-end' : 'chat-start',
                ]"
            >
                <!-- 头像 -->
                <div class="chat-image avatar">
                    <div class="w-10 rounded-full">
                        <img
                            v-if="
                                item.role === 'user' && appStore.userInfo.avatar
                            "
                            :src="appStore.userInfo.avatar"
                        />
                        <SvgIcon v-else class="!w-full !h-full" name="avatar" />
                    </div>
                </div>

                <!-- 消息头部 -->
                <div class="chat-header">
                    {{ getName(item.role) }}
                    <time v-if="item.time" class="text-xs opacity-50">
                        {{ item.time }}
                    </time>
                </div>

                <!-- 消息内容 -->
                <div class="chat-bubble">
                    <!-- 优先显示处理后的图片和文本 -->
                    <template v-if="item.imageUrl || item.textContent">
                        <div v-if="item.imageUrl" class="max-w-[20rem] mb-2">
                            <img
                                class="w-full h-full rounded"
                                :src="item.imageUrl"
                            />
                        </div>
                        <div
                            v-if="item.textContent"
                            class="prose"
                            v-html="renderMarkdown(item.textContent)"
                        ></div>
                    </template>

                    <!-- 回退到原始内容显示 -->
                    <template v-else>
                        <div
                            v-if="isBase64Image(item.content)"
                            class="max-w-[20rem]"
                        >
                            <img
                                class="w-full h-full rounded"
                                :src="String(item.content)"
                            />
                        </div>
                        <div
                            v-else
                            class="prose"
                            v-html="renderMarkdown(item.content)"
                        ></div>
                    </template>
                </div>
            </div>
        </div>

        <!-- 加载中的消息 -->
        <div v-if="isLoading" class="chat chat-start">
            <div class="chat-image avatar">
                <div class="w-10 rounded-full">
                    <SvgIcon class="!w-full !h-full" name="avatar" />
                </div>
            </div>
            <div class="chat-header">AI助手</div>
            <div class="chat-bubble mr-4">
                <div class="prose" v-html="renderMarkdown(currentAns)"></div>
                <span
                    class="loading loading-bars loading-sm bg-gray-500 ml-2"
                ></span>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ChatListProps } from '../../type';
import { useAppStore } from '@/store';
import markdownit from 'markdown-it';
import { computed, ref } from 'vue';
import { ChatItem } from '@/indexDB';
import type {
    ChatCompletionContentPartImage,
    ChatCompletionContentPart,
} from 'openai/resources/chat/completions';
import { SvgIcon } from '@/components/SvgIcon';

export interface ChatListRef {
    ref: HTMLElement | null;
}

// 常量
const BASE64_IMAGE_REGEX = /^data:[a-zA-Z\/\+\.]+;base64,[a-zA-Z0-9\+\/=]+$/;

// Props
const props = withDefaults(defineProps<ChatListProps>(), {
    data: () => [],
    isLoading: false,
    currentAns: '',
});

// Refs
const _ref = ref<HTMLElement | null>(null);
const appStore = useAppStore();
const md = markdownit();

// 类型定义
type ExtendedChatItem = ChatItem & {
    imageUrl?: string;
    textContent?: string;
};

// 处理消息数据
const handledData = computed(() => {
    return props.data.map(processChatItem);
});

// 处理单个消息项
function processChatItem(item: ChatItem): ExtendedChatItem {
    if (Array.isArray(item.content)) {
        return processArrayContent(item);
    }

    if (typeof item.content === 'string') {
        return { ...item, imageUrl: undefined, textContent: item.content };
    }

    // 处理其他类型
    const contentStr = String(item.content || '');
    return {
        ...item,
        content: contentStr,
        imageUrl: undefined,
        textContent: contentStr,
    };
}

// 处理数组类型的内容（包含图片和文本）
function processArrayContent(item: ChatItem): ExtendedChatItem {
    const textParts: string[] = [];
    let imageUrl: string | undefined;

    if (Array.isArray(item.content)) {
        (item.content as ChatCompletionContentPart[]).forEach(
            (part: ChatCompletionContentPart) => {
                if (part.type === 'text') {
                    textParts.push(part.text);
                } else if (part.type === 'image_url') {
                    imageUrl = (
                        part as unknown as ChatCompletionContentPartImage
                    ).image_url.url;
                }
            }
        );
    }

    return {
        ...item,
        content: item.content as any,
        imageUrl,
        textContent: textParts.length > 0 ? textParts.join('\n') : undefined,
    };
}

// 获取用户名
function getName(role: string): string {
    return role === 'user' ? appStore.userInfo.nickname : 'AI助手';
}

// 渲染 Markdown
function renderMarkdown(content: unknown): string {
    const contentStr =
        typeof content === 'string' ? content : String(content || '');
    return md.render(contentStr);
}

// 判断是否为 Base64 图片
function isBase64Image(content: unknown): boolean {
    return BASE64_IMAGE_REGEX.test(String(content));
}

defineExpose({
    ref: _ref,
});
</script>
