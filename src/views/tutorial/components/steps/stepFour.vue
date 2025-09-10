<template>
    <div>
        <StepHeader
            icon="📱"
            title="绑定手机号"
            description="请输入您的手机号码，用于账户安全验证"
            avatar-class="bg-accent text-accent-content rounded-full w-16" />
        <div class="mt-10 w-full text-center">
            <input
                v-model="modelValue"
                type="text"
                placeholder="请输入您的手机号码"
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
