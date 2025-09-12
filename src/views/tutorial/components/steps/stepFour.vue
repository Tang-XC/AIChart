<template>
    <div>
        <StepHeader
            icon="📱"
            title="绑定手机号"
            description="请输入您的手机号码，用于账户安全验证"
            avatar-class="bg-accent text-accent-content rounded-full w-16" />
        <div class="mt-10 w-full text-center">
            <FieldInput v-model="modelValue" label="手机号码" type="text" placeholder="请输入您的手机号码" :allowBlank="false" :rules="rules"/>
        </div>
    </div>
</template>
<script setup lang="ts">
import { Rule } from '@/components/FieldInput/type';
import StepHeader from "../StepHeader.vue";
import { useModel } from "vue";
import { validatePhone } from '@/utils/validate';
const props = defineProps<{
    modelValue: string;
    error?: string;
}>();
const modelValue = useModel(props, "modelValue");
const rules: Rule[] = [
    {
        validator: validatePhone,
        error: '手机号码格式不正确'
    }
]
</script>
