<template>
    <div>
        <ul class="chatHistory list bg-base-100 rounded-box shadow-md">
            <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">历史讨论</li>
            <li
                :class="classes(item.key)"
                v-for="item in chatStore.chatHistory"
                :key="item.key"
                @click="handleSwitch(item.key)">
                <div class="list-col-grow truncate">
                    <div class="text-nowrap truncate">{{ item.title }}</div>
                    <div class="text-xs uppercase font-semibold opacity-60 truncate">
                        {{ item.ans }}
                    </div>
                </div>
                <div class="history-item-actions opacity-0">
                    <Button size="small" effect="ghost" circle @click.stop="handleDelete(item.key)">
                        <SvgIcon name="delete"/>
                    </Button>
                </div>
            </li>
        </ul>
    </div>
</template>
<script setup lang="ts">
import { onMounted } from "vue";
import { useChatStore } from "@/store/chat";
const chatStore = useChatStore();
const classes = (id: string) => {
    const classes = ["hover:bg-indigo-100", "list-row", "cursor-pointer", "history-item"];
    if (id === chatStore.activeChatId) {
        classes.push("chatHistory-item-active");
    }
    return classes;
};
const handleSwitch = (id: string) => {
    chatStore.activeChatId = id;
    chatStore.getChat(id);
};
const handleDelete = (id: string) => {
    if(chatStore.chatHistory.length <= 1){
        return
    }
    if(id !== chatStore.activeChatId){
        chatStore.deleteChat(id);
        return
    }
    const index = chatStore.chatHistory.findIndex((item)=>item.key === id);
    let key = "";
    if(chatStore.chatHistory[index + 1]){
        key = chatStore.chatHistory[index + 1].key;
    }else{
        key = chatStore.chatHistory[index - 1].key;
    }
    handleSwitch(key);
    chatStore.deleteChat(id);
    console.log(index)
};
onMounted(() => {
    chatStore.getChatHistory();
});
</script>

<style scoped>
.chatHistory-item-active {
    background-color: var(--color-indigo-400) !important;
    color: var(--color-white);
}
.history-item:hover {
    .history-item-actions {
        opacity: 1;
    }
}
</style>
