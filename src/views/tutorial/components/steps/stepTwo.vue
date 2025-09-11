<template>
    <div>
        <StepHeader
            icon="🖼️"
            title="设置您的昵称"
            description="请输入一个您喜欢的昵称，这将作为您在系统中的显示名称"
            avatar-class="bg-secondary text-secondary-content rounded-full w-16" />
        <div class="mt-10 w-full text-center">
            <!-- <input v-model="modelValue" type="text" placeholder="请输入您的昵称" class="input input-md" @click="handleInput" @blur="handleBlur"/> -->
            <FieldInput v-model="modelValue" label="昵称" type="text" placeholder="请输入您的昵称" :allowBlank="false" :rules="rules"/>
        </div>
    </div>
</template>
<script setup lang="ts">
import { useModel } from 'vue';
import StepHeader from '../StepHeader.vue'
import FieldInput from '@/components/FieldInput/index.vue';
const props = defineProps<{
    modelValue: string,
    error?: string
}>()
const modelValue = useModel(props, 'modelValue');
const rules = [
    {
        validator: (value: string) => value.length > 2 && value.length < 8,
        error: '昵称长度不能小于2个字符，不能大于8个字符'
    }
]
</script>