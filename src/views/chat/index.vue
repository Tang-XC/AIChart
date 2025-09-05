<template>
    <div class="chat-container w-full h-full flex">
        <aside class="w-1/4 h-full border-r border-gray-300"></aside>
        <section class="flex-1 h-full">
            <div class="chat-withList" v-if="isShowChatList">
                <ChatList />
            </div>
            <div class="chat-withoutList" v-else>
                <ChatInput />
            </div>
        </section>
    </div>
</template>
<script setup>
import { computed, ref } from 'vue';
import ChatList from './components/chatList/index.vue';
import ChatInput from './components/chatInput/index.vue';
const chatList = ref([]);
const isShowChatList = computed(() => {
    return !chatList.value.length > 0;
});
</script>