<template>
    <div class="experiment p-4 w-full h-full">
        <Button type="primary" @click="handleClick">测试Message</Button>
        <div>
            {{ content }}
        </div>
    </div>
</template>
<script setup lang="ts">
import { message } from '@/components/Message';
import { ref } from 'vue';
import { useProviderStore } from '@/store';
const content = ref('');
const handleClick = () => {
    message('success', '操作成功');
    window.electronAPI.startChat({
        provider: 'qwen',
        apiKey: 'sk-ff15352ec53a4c948184740ca104bc4a',
        baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
        model: 'qwen-plus',
        messages: [
            {
                role: 'user',
                content: '你好',
            },
        ],
    });
    window.electronAPI.onUpdateMessage((data) => {
        if (!data.is_end) {
            content.value = content.value + data.result;
        }
    });
};
</script>
<style scoped>
.experiment {}
</style>
