<template>
    <div>
        <StepHeader
            icon="📧"
            title="绑定邮箱"
            description="请输入您的邮箱地址，用于接收重要通知"
            avatar-class="bg-info text-info-content rounded-full w-16" />
        <div class="mt-10 w-full text-center">
            <input
                v-model="modelValue"
                type="email"
                placeholder="请输入您的邮箱地址"
                class="input input-md"
                @click="handleInput" />
        </div>
    </div>
</template>
<script setup lang="ts">
import StepHeader from "../StepHeader.vue";
import { useModel } from "vue";
const props = defineProps<{
    modelValue: string;
    error?: string;
}>();
const emit = defineEmits<{ (e: "clearError"): void }>();
const modelValue = useModel(props, "modelValue");
const handleInput = function () {
    emit("clearError");
};
</script>
