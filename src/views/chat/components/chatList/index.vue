<template>
    <div>
        <div class="mb-4" v-for="item in data" :key="item.id">
            <div
                :class="['chat', item.speaker !== currentUser ? 'chat-start' : 'chat-end']"
                >
                <div class="chat-image avatar">
                    <div class="w-10 rounded-full">
                        <img :src="getAvatar(item.role)" v-if="item.avatar"/>
                        <SvgIcon class="!w-full !h-full" name="avatar" v-else/>
                    </div>
                </div>
                <div class="chat-header">
                    {{ getName(item.role) }}
                    <time class="text-xs opacity-50" v-if="item.time">{{ item.time }}</time>
                </div>
                <div class="chat-bubble">{{ item.content }}</div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ChatListProps } from "../../type";
import { useAppStore } from "@/store";
withDefaults(defineProps<ChatListProps>(), {
    data: () => [],
});
const appStore = useAppStore();
const currentUser = "Anakin";
const getName = (role: string) => {
    return role === "user" ? appStore.userInfo.nickname : "AI助手";
}
const getAvatar = (role: string) => {
    return role === "user" ? appStore.userInfo.avatar : "https://via.placeholder.com/150";
}
</script>
