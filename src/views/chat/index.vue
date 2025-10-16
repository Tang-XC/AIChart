<template>
    <div class="chat-container w-full h-full flex">
        <aside class="w-1/4 h-full p-4 flex flex-col justify-between">
            <div class="overflow-y-auto mb-4">
                <ChatHistory @change="scrollToBottom" />
                <button
                    class="btn btn-neutral btn-dash w-full !mt-2 border-primary"
                    @click="appendNewChat">
                    <SvgIcon name="add" color="var(--color-primary)" />新对话
                </button>
            </div>
            <div>
                <SvgIcon
                    name="settings"
                    size="1.4rem"
                    class="cursor-pointer"
                    @click="handleShowSetting" />
                <Modal
                    v-model="isShowSetting"
                    title="系统设置"
                    width="38rem"
                    :showCloseButton="false"
                    :showOkButton="false">
                    <Setting />
                </Modal>
            </div>
        </aside>
        <div class="divider divider-horizontal mx-0 !w-0"></div>
        <section class="w-full h-full flex-1 p-4 flex flex-col justify-center items-center">
            <div
                class="w-full flex-1 overflow-y-auto"
                v-if="isShowChatList"
                ref="chatListWrapRef"
                @scroll="handleScroll">
                <ChatList
                    ref="chatListRef"
                    :data="chatStore.chat.content"
                    :isLoading="isAnswering"
                    :currentAns="currentAns" />
            </div>
            <h1 v-if="!isShowChatList">今天有什么可以帮到你？</h1>

            <div class="w-full">
                <ChatInput
                    v-model="content"
                    :image="image"
                    :isLoading="isAnswering"
                    @send="handleSend"
                    @setImage="setImage" />
            </div>
        </section>
    </div>
</template>
<script setup lang="ts">
import { computed, onMounted, nextTick, ref, toRaw } from "vue";
import ChatList, { ChatListRef } from "./components/chatList/index.vue";
import ChatInput from "./components/chatInput/index.vue";
import ChatHistory from "./components/chatHistory/index.vue";
import Setting from "./components/setting/index.vue";
import { SvgIcon } from "@/components/SvgIcon";
import { useOpenAIStore } from "@/store/index";
import { useAppStore } from "@/store/app";
import { useChatStore } from "@/store/chat";
import { ChatType } from "@/indexDB";
import { Stream } from "openai/core/streaming";
import { ChatCompletionChunk } from "openai/resources/chat/completions";

const content = ref("");
const image = ref("");
const isShowSetting = ref(false);
const chatListWrapRef = ref<HTMLElement | null>(null);
const chatListRef = ref<ChatListRef | null>(null);
const isAutoScroll = ref(true);
const isAnswering = ref(false);
const currentAns = ref("");
const openAIStore = useOpenAIStore();
const appStore = useAppStore();
const chatStore = useChatStore();
const isShowChatList = computed(() => chatStore.chat.content.length > 0);
const completion = ref<Stream<ChatCompletionChunk> | null>(null);
let currentChatListHeight = 0;
let currentScrollTop = 0;

const setImage = (val: string) => {
    image.value = val;
};
const handleShowSetting = () => {
    isShowSetting.value = true;
};
const handleScroll = () => {
    const scrollTop = chatListWrapRef.value?.scrollTop || 0;
    const scrollHeight = chatListWrapRef.value?.clientHeight || 0;
    if (scrollTop + scrollHeight - chatListRef.value.ref.clientHeight > 30) {
        isAutoScroll.value = true;
    } else {
        isAutoScroll.value = false;
    }
};
const handleSend = async (content: string) => {
    if (isAnswering.value) {
        completion.value.controller.abort();
        return;
    }
    isAutoScroll.value = true;
    isAnswering.value = true;
    // 定义发送内容
    const sendContent: ChatType = {
        ...chatStore.chat,
        content: [
            ...toRaw(chatStore.chat.content),
            {
                role: "user",
                content:
                    image.value === ""
                        ? content
                        : [
                              {
                                  type: "image_url",
                                  image_url: image.value,
                              },
                              {
                                  type: "text",
                                  text: content,
                              },
                          ],
                time: new Date().toISOString(),
                index: chatStore.chat.content.length,
            },
        ],
    };
    // 存储发送内容
    await chatStore.setChat(sendContent);
    scrollToBottom();
    image.value = "";

    // 发送内容
    completion.value = await openAIStore.createCompletion(content, chatStore.chat.content, true);
    if (completion) {
        for await (const chunk of completion.value) {
            if (chunk.choices && chunk.choices.length > 0) {
                const contenet = chunk.choices[0]?.delta?.content || "";
                currentAns.value += contenet;
            }
            scrollToBottom();
        }
        // 定义返回内容
        const resp: ChatType = {
            ...chatStore.chat,
            content: [
                ...toRaw(chatStore.chat.content),
                {
                    role: "system",
                    content: currentAns.value,
                    time: new Date().toISOString(),
                    index: chatStore.chat.content.length,
                },
            ],
        };
        // 存储返回内容
        await chatStore.setChat(resp);
        currentAns.value = "";
        chatStore.getChatHistory();
    }
    isAnswering.value = false;
};
const scrollToBottom = () => {
    if (!isAutoScroll.value) return;
    nextTick(() => {
        if (chatListRef.value) {
            const newHeight = chatListRef.value.ref.clientHeight;
            if (newHeight >= currentChatListHeight) {
                chatListRef.value.ref.scrollIntoView({
                    block: "end",
                    behavior: "smooth",
                });
            }
            currentChatListHeight = newHeight;
        }
    });
};
const appendNewChat = () => {
    chatStore.addChat({
        userId: appStore.userInfo.id,
        content: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    });
};
onMounted(() => {
    scrollToBottom();
});
</script>
