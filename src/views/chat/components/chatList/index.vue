<template>
    <div>
        <div class="mb-4" v-for="(item, index) in data" :key="index">
            <div :class="['chat', item.role !== 'user' ? 'chat-start' : 'chat-end']">
                <div class="chat-image avatar">
                    <div class="w-10 rounded-full">
                        <img :src="appStore.userInfo.avatar" v-if="item.role === 'user' && appStore.userInfo.avatar" />
                        <SvgIcon class="!w-full !h-full" name="avatar" v-else />
                    </div>
                </div>
                <div class="chat-header">
                    {{ getName(item.role) }}
                    <time class="text-xs opacity-50" v-if="item.time">{{ item.time }}</time>
                </div>
                <div class="chat-bubble prose">
                    <VueMarkdown :source="item.content as string" />
                </div>
            </div>
        </div>
        <div v-if="isLoading" :class="['chat', 'chat-start']">
            <div class="chat-image avatar">
                <div class="w-10 rounded-full">
                    <SvgIcon class="!w-full !h-full" name="avatar" />
                </div>
            </div>
            <div class="chat-bubble mr-4 prose"><VueMarkdown :source="currentAns" /><span class="loading loading-bars loading-sm bg-gray-500 ml-2"></span></div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ChatListProps } from "../../type";
import { useAppStore } from "@/store";
import VueMarkdown from "vue-markdown-render";
withDefaults(defineProps<ChatListProps>(), {
    data: () => [],
    isLoading: false,
    currentAns: "",
});
const appStore = useAppStore();
const getName = (role: string) => {
    return role === "user" ? appStore.userInfo.nickname : "AI助手";
};
</script>
