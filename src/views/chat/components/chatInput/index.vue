<template>
    <div class="w-full h-full relative bg-base-300 rounded-lg p-4 shadow-lg border-1 border-gray-300">
        <div>
            <textarea 
                v-model="modelValue"
                class="w-full resize-none outline-none" 
                placeholder="请输入消息..." 
                @keydown.enter.prevent="handleSend"
                rows="3"
            ></textarea>
        </div>
        <div class="flex gap-2 justify-between">
            <ChatTools/>
            <Button type="primary" :circle="true" :disabled="isDisabled">
                <SvgIcon name="up" color="#FFFFFF" v-if="!isLoading"/>
                <SvgIcon name="stop" color="#FFFFFF" v-else/>
            </Button>
        </div>
    </div>
</template>
<script setup lang="ts">
import { useModel, computed } from 'vue';
import ChatTools from "./ChatTools/index.vue";
const props = defineProps<{
    modelValue: string;
    isLoading: boolean;
}>();
const isDisabled = computed(() => {
    return !modelValue.value.trim() && !props.isLoading;
});

const emit = defineEmits<{
    (e: 'update:modelValue', value: string): void;
    (e: 'send', value: string): void;
}>();

const modelValue = useModel(props, 'modelValue');

const handleSend = () => {
    if (modelValue.value.trim()) {
        emit('send', modelValue.value.trim());
        modelValue.value = '';
    }
};
</script>