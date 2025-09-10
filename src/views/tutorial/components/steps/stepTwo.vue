<template>
    <div>
        <StepHeader
            icon="🖼️"
            title="设置您的昵称"
            description="请输入一个您喜欢的昵称，这将作为您在系统中的显示名称"
            avatar-class="bg-secondary text-secondary-content rounded-full w-16" />
        <div class="mt-10 w-full text-center">
            <input v-model="modelValue" type="text" placeholder="请输入您的昵称" class="input input-md" @click="handleInput"/>
        </div>
    </div>
</template>
<script setup lang="ts">
import StepHeader from '../StepHeader.vue'
import { useModel } from 'vue';
const props = defineProps<{
    modelValue: string,
    error?: string
}>()
const emit = defineEmits<{(e: 'clearError'): void}>();
const modelValue = useModel(props, 'modelValue');
const handleInput = function(){
    emit('clearError')
}
</script>