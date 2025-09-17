<template>
    <div class="chat-container w-full h-full flex">
        <aside class="w-1/4 h-full p-4 flex flex-col justify-between">
            <div>
                <ChatHistory />
                <button class="btn btn-neutral btn-dash w-full !mt-2 border-primary">
                    <SvgIcon name="add" color="var(--color-primary)" />新对话
                </button>
            </div>
            <div>
                <SvgIcon
                    name="settings"
                    size="1.4rem"
                    class="cursor-pointer"
                    @click="handleShowSetting" />
                <Modal v-model="isShowSetting" title="系统设置" width="38rem">
                    <Setting/>
                </Modal>
            </div>
        </aside>
        <div class="divider divider-horizontal mx-0 !w-0"></div>
        <section class="w-full h-full flex-1 p-4 flex flex-col justify-center items-center">
            <div class="w-full flex-1 overflow-y-auto" v-if="isShowChatList">
                <ChatList :data="chatList" />
            </div>
            <h1 v-if="!isShowChatList">今天有什么可以帮到你？</h1>
            <div class="w-full">
                <ChatInput v-model="content" />
            </div>
        </section>
    </div>
</template>
<script setup>
import { computed, ref } from "vue";
import ChatList from "./components/chatList/index";
import ChatInput from "./components/chatInput/index";
import ChatHistory from "./components/chatHistory/index";
import Setting from "./components/setting/index";
import { SvgIcon } from "@/components/SvgIcon";
const content = ref("");
const chatList = ref([
    {
        id: "1",
        speaker: "Obi-Wan Kenobi",
        content: "It's Over, Anakin, I Have the High Ground",
        time: "2025-01-01 12:00:00",
    },
    {
        id: "2",
        speaker: "Anakin",
        content: "You underestimate my power!",
        time: "2025-01-01 12:00:00",
    },
    {
        id: "3",
        speaker: "Obi-Wan Kenobi",
        content: "Don't try it!",
        time: "2025-01-01 12:00:00",
    },
    {
        id: "4",
        speaker: "Anakin",
        content: "I will do what I must!",
        time: "2025-01-01 12:01:00",
    },
    {
        id: "5",
        speaker: "Obi-Wan Kenobi",
        content:
            "You were the Chosen One! It was said that you would destroy the Sith, not join them!",
        time: "2025-01-01 12:01:30",
    },
    {
        id: "6",
        speaker: "Anakin",
        content: "I hate you!",
        time: "2025-01-01 12:02:00",
    },
]);
const isShowSetting = ref(false);
const handleShowSetting = () => {
    isShowSetting.value = true;
};

const isShowChatList = computed(() => chatList.value.length > 0);
</script>
