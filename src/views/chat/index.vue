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
            <div class="w-full flex-1 overflow-y-auto" v-if="isShowChatList" ref="chatListWrapRef">
                <ChatList :data="chatStore.chat.content" :isLoading="isLoading"/>
            </div>
            <h1 v-if="!isShowChatList">今天有什么可以帮到你？</h1>
            <div class="w-full">
                <ChatInput v-model="content" @send="handleSend"  />
            </div>
        </section>
    </div>
</template>
<script setup lang="ts">
import { computed, ref, onMounted,watch, toRaw } from "vue";
import ChatList from "./components/chatList/index.vue";
import ChatInput from "./components/chatInput/index.vue";
import ChatHistory from "./components/chatHistory/index.vue";
import Setting from "./components/setting/index.vue";
import { SvgIcon } from "@/components/SvgIcon";
import {useOpenAIStore} from '@/store/index'
import { useChatStore } from "@/store/chat";
import { ChatType } from "@/indexDB/chat";
const content = ref("");
const isShowSetting = ref(false);
const chatListWrapRef = ref<HTMLElement | null>(null);
const isLoading = ref(false);
const openAIStore = useOpenAIStore();
const chatStore = useChatStore();
const handleShowSetting = () => {
    isShowSetting.value = true;
};

const isShowChatList = computed(() => chatStore.chat.content.length > 0);
const handleSend = async (content: string) => {
    isLoading.value = true;
    const sendContent: ChatType = {
        ...chatStore.chat,
        content: [...toRaw(chatStore.chat.content),{
            role: "user",
            content: content,
            time: new Date().toISOString(),
            index: chatStore.chat.content.length
        }]
    }
    chatStore.setChat(sendContent)
    scrollToBottom()
    const result = await openAIStore.createCompletion(content,chatStore.chat.content)
    if(result){
        const resp: ChatType = {
            ...chatStore.chat,
            content: [...toRaw(chatStore.chat.content),{
                role: "system",
                content: result,
                time: new Date().toISOString(),
                index: chatStore.chat.content.length
            }]
        }
        chatStore.setChat(resp)
        scrollToBottom()
    }
    isLoading.value = false;
};

const scrollToBottom = () => {
    if (chatListWrapRef.value) {
        setTimeout(()=>{
            chatListWrapRef.value.scrollTop = chatListWrapRef.value.scrollHeight;
        },100)
    }
}
</script>
