<template>
    <div class="chat-container w-full h-full flex">
        <aside class="w-1/4 h-full p-4 flex flex-col justify-between">
            <div class="overflow-y-auto mb-4">
                <ChatHistory @change="scrollToBottom" />
                <button
                    class="btn btn-neutral btn-dash w-full !mt-2 border-primary"
                    @click="appendNewChat"
                >
                    <SvgIcon name="add" color="var(--color-primary)" />新对话
                </button>
            </div>
            <div>
                <SvgIcon
                    name="settings"
                    size="1.4rem"
                    class="cursor-pointer"
                    @click="handleShowSetting"
                />
                <Modal
                    v-model="isShowSetting"
                    title="系统设置"
                    width="38rem"
                    :showCloseButton="false"
                    :showOkButton="false"
                >
                    <Setting />
                </Modal>
            </div>
        </aside>
        <div class="divider divider-horizontal mx-0 !w-0"></div>
        <section
            class="w-full h-full flex-1 p-4 flex flex-col justify-center items-center"
        >
            <div
                class="w-full flex-1 overflow-y-auto"
                v-if="isShowChatList"
                ref="chatListWrapRef"
                @scroll="handleScroll"
            >
                <ChatList
                    ref="chatListRef"
                    :data="chatStore.chat.content"
                    :isLoading="isAnswering"
                    :currentAns="currentAns"
                />
            </div>
            <h1 v-if="!isShowChatList">今天有什么可以帮到你？</h1>

            <div class="w-full">
                <ChatInput
                    v-model="content"
                    :image="image"
                    :isLoading="isAnswering"
                    @send="handleSend"
                    @setImage="setImage"
                />
            </div>
        </section>
    </div>
</template>
<script setup lang="ts">
import { computed, onMounted, nextTick, ref, toRaw } from 'vue';
import ChatList, { ChatListRef } from './components/chatList/index.vue';
import ChatInput from './components/chatInput/index.vue';
import ChatHistory from './components/chatHistory/index.vue';
import Setting from './components/setting/index.vue';
import { SvgIcon } from '@/components/SvgIcon';
import {
    useSettingStore,
    useAppStore,
    useChatStore,
    useProviderStore,
} from '@/store';
import { ProviderType } from '@/indexDB/provider';
import { ChatItem } from '@/indexDB/chat';
import type { ChatCompletionContentPart } from 'openai/resources/chat/completions';

const content = ref('');
const image = ref('');
const isShowSetting = ref(false);
const chatListWrapRef = ref<HTMLElement | null>(null);
const chatListRef = ref<ChatListRef | null>(null);
const isAutoScroll = ref(true);
const isAnswering = ref(false);
const currentAns = ref('');
const appStore = useAppStore();
const chatStore = useChatStore();
const settingStore = useSettingStore();
const providerStore = useProviderStore();
const isShowChatList = computed(() => chatStore.chat.content.length > 0);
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
const handleSend = async (words: string) => {
    isAnswering.value = true;
    const providerInfo = getProvider();
    const model = getModel();
    const contentDetail: string | Array<ChatCompletionContentPart> = image.value
        ? [
              {
                  type: 'image_url',
                  image_url: {
                      url: image.value,
                  },
              },
              {
                  type: 'text',
                  text: words,
              },
          ]
        : words;
    const content: ChatItem = {
        role: 'user',
        content: contentDetail,
        time: new Date().toISOString(),
    };
    chatStore.appendChatContent(content);
    window.electronAPI.startChat({
        provider: providerInfo.provider,
        apiKey: settingStore.setting.apiKey,
        baseUrl: providerInfo.baseUrl,
        model: model,
        messages: [...toRaw(chatStore.chat.content), content],
    });
    image.value = '';
};
const getModel = (): string => {
    const modelId = settingStore.setting.model;
    const model = providerStore.getModel(modelId);
    return model;
};
const getProvider = (): ProviderType => {
    const model = getModel();
    const provider = providerStore.providers.find(
        (item) => item.model === model
    );
    if (provider) {
        return provider;
    }
    return null;
};
const scrollToBottom = () => {
    if (!isAutoScroll.value) return;
    nextTick(() => {
        if (chatListRef.value) {
            const newHeight = chatListRef.value.ref.clientHeight;
            if (newHeight >= currentChatListHeight) {
                chatListRef.value.ref.scrollIntoView({
                    block: 'end',
                    behavior: 'smooth',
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
    window.electronAPI.onUpdateMessage((message) => {
        currentAns.value = currentAns.value + message.result;
        if (message.is_end) {
            isAnswering.value = false;
            const content: ChatItem = {
                role: 'assistant',
                content: currentAns.value,
                time: new Date().toISOString(),
            };
            chatStore.appendChatContent(content);
            currentAns.value = '';
        }
    });
});
</script>
