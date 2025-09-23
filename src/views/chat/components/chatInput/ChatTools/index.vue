<template>
    <div>
        <div class="flex items-center gap-2">
            <Button :circle="true" effect="ghost">
                <SvgIcon name="image" />
            </Button>
            <Button :circle="true" effect="ghost">
                <SvgIcon name="attachment" />
            </Button>
            <Button :circle="true" effect="ghost" @click="deleteModelOn">
                <SvgIcon name="delete" />
            </Button>
        </div>
        <Modal
            v-model="isShowModal"
            title="删除聊天记录"
            content="确定要删除聊天记录吗？"
            width="18rem"
            @confirm="handleDeleteConfirm"
            ></Modal>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { useChatStore } from "@/store/chat";
const chatStore = useChatStore();
const isShowModal = ref(false);
const deleteModelOn = () => {
    isShowModal.value = true;
};
const deleteModelOff = () => {
    isShowModal.value = false;
};
const handleDeleteConfirm = () => {
    chatStore.setChat({
        ...chatStore.chat,
        content: [],
    })
    deleteModelOff();
};
</script>
