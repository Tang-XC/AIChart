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
        <div class="text-right">
            <button 
                class="btn btn-square btn-primary" 
                @click="handleSend"
                :disabled="!modelValue.trim()"
            >
                <SvgIcon name="up" color="#FFFFFF"/>
            </button>
        </div>
    </div>
</template>
<script setup lang="ts">
import { useModel } from 'vue';

const props = defineProps<{
    modelValue: string;
}>();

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