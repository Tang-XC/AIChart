<template>
    <div>
        <ul class="chatHistory list bg-base-100 rounded-box shadow-md pb-2">
            <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">历史讨论</li>
            <li :class="classes(item.key)" v-for="(item, index) in chatStore.chatHistory" :key="item.key"
                @click="handleSwitch(item.key)">
                <div class="list-col-grow truncate">
                    <div class="text-nowrap truncate">{{ item.title }}</div>
                    <div class="text-xs uppercase font-semibold opacity-60 truncate">
                        {{ item.ans }}
                    </div>
                </div>
                <div class="history-item-actions opacity-0">
                    <Button size="small" effect="ghost" circle @click.stop="deleteModelOn(item.key)" v-if="index !== 0">
                        <SvgIcon name="delete-fill" :size="18" :color="'var(--color-error)'" />
                    </Button>
                </div>
            </li>
        </ul>
        <Modal v-model="isShowModal" title="删除讨论" content="确定要删除这条讨论吗？" width="18rem" @confirm="handleDelete"></Modal>
    </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useChatStore } from "@/store/chat";
import { ChatHistory } from "@/indexDB/chat";
const emits = defineEmits(["change"]);
const chatStore = useChatStore();
const isShowModal = ref(false);
const deleteId = ref("");
const classes = (id: string) => {
    const classes = ["hover:bg-indigo-100", "list-row", "cursor-pointer", "history-item", 'transition-all'];
    if (id === chatStore.activeChatId) {
        classes.push("chatHistory-item-active");
    }
    return classes;
};
const deleteModelOn = (id: string) => {
    deleteId.value = id;
    isShowModal.value = true;
};
const deleteModelOff = () => {
    isShowModal.value = false;
};
const handleSwitch = async (id: string) => {
    chatStore.activeChatId = id;
    await chatStore.getChat(id);
    emits("change");
};
const handleDelete = () => {
    const id = deleteId.value;
    if (chatStore.chatHistory.length <= 1) {
        return;
    }
    if (id !== chatStore.activeChatId) {
        chatStore.deleteChat(id);
        return;
    }
    const index = chatStore.chatHistory.findIndex((item: ChatHistory) => item.key === id);
    let key = "";
    if (chatStore.chatHistory[index + 1]) {
        key = chatStore.chatHistory[index + 1].key;
    } else {
        key = chatStore.chatHistory[index - 1].key;
    }
    handleSwitch(key);
    chatStore.deleteChat(id);
    deleteModelOff();
};
onMounted(() => {
    chatStore.getChatHistory();
});
</script>

<style scoped>
.chatHistory-item-active {
    background-color: var(--color-indigo-400) !important;
    color: var(--color-white);
    transform: scale(0.94);
}

.history-item:hover {
    transform: scale(0.94);

    .history-item-actions {
        opacity: 1;
    }
}
</style>
