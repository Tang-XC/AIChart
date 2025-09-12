<template>
    <div>
        <StepHeader
            icon="📧"
            title="绑定邮箱"
            description="请输入您的邮箱地址，用于接收重要通知"
            avatar-class="bg-info text-info-content rounded-full w-16" />
        <div class="mt-10 w-full text-center">
            <FieldInput
                v-model="modelValue"
                label="邮箱地址"
                type="email"
                placeholder="请输入您的邮箱地址"
                :allowBlank="false"
                :rules="rules" />
        </div>
    </div>
</template>
<script setup lang="ts">
import StepHeader from "../StepHeader.vue";
import { Rule } from "@/components/FieldInput/type";
import { validateEmail } from "@/utils/validate";
import { useModel } from "vue";
const props = defineProps<{
    modelValue: string;
    error?: string;
}>();
const modelValue = useModel(props, "modelValue");
const rules: Rule[] = [
    {
        validator: validateEmail,
        error: '邮箱地址格式不正确'
    }
]
</script>
