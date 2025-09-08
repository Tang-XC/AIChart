<template>
    <div>
        <div class="mb-4" v-for="item in data" :key="item.id">
            <div
                :class="['chat', item.speaker !== currentUser ? 'chat-start' : 'chat-end']"
                >
                <div class="chat-image avatar">
                    <div class="w-10 rounded-full">
                        <img :src="item.avatar" v-if="item.avatar"/>
                        <SvgIcon class="!w-full !h-full" name="avatar" v-else/>
                    </div>
                </div>
                <div class="chat-header">
                    {{ item.speaker }}
                    <time class="text-xs opacity-50">{{ item.time }}</time>
                </div>
                <div class="chat-bubble">{{ item.content }}</div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ChatListProps } from "../../type";
withDefaults(defineProps<ChatListProps>(), {
    data: () => [],
});
const currentUser = "Anakin";
</script>
