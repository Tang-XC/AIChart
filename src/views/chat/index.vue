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
                    <Setting />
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
                <ChatInput v-model="content" @send="handleSend" />
            </div>
        </section>
    </div>
</template>
<script setup lang="ts">
import { computed, ref, onMounted } from "vue";
import ChatList from "./components/chatList/index.vue";
import ChatInput from "./components/chatInput/index.vue";
import ChatHistory from "./components/chatHistory/index.vue";
import Setting from "./components/setting/index.vue";
import { SvgIcon } from "@/components/SvgIcon";
import {useOpenAIStore} from '@/store/index'
import { useChatStore } from "@/store/chat";
import { useAppStore } from "@/store/app";
import { chatListType } from "@/indexDB/chat";
const content = ref("");
const chatList = ref([]);
const isShowSetting = ref(false);
const openAIStore = useOpenAIStore();
const chatStore = useChatStore();
const appStore = useAppStore();
const handleShowSetting = () => {
    isShowSetting.value = true;
};

const isShowChatList = computed(() => chatList.value.length > 0);
const handleSend = async (content: string) => {
    const contentList: chatListType = [{
        role: "user",
        content: content,
        time: new Date().toISOString(),
        index: 0
    }]
    chatList.value.push(contentList)
    chatStore.setChat({
        userId: appStore.userInfo.id,
        content: contentList,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    })
    const result = await openAIStore.createCompletion(content,[])
    contentList.push({
        role: "system",
        content: result?.choices[0].message.content,
        time: new Date().toISOString(),
        index: 1
    })

};
</script>
