<template>
    <div>
        <StepHeader
            icon="📧"
            title="选用模型"
            description="请选择要使用的模型并输入对应apiKey，以便后续对话交互"
            avatar-class="bg-info text-info-content rounded-full w-16" />
        <div class="mt-10 w-full flex flex-col gap-4 items-center">
            <SelectInput
                v-model="modelValue.model"
                label="模型"
                :options="options"
                placeholder="请选择模型"
                :allowBlank="false" />
            <FieldInput
                v-model="modelValue.apiKey"
                label="apiKey"
                type="text"
                placeholder="请输入apiKey"
                :allowBlank="false" />
        </div>
    </div>
</template>
<script setup lang="ts">
import StepHeader from "../StepHeader.vue";
import { useModel } from "vue";
import { option } from "@/components/SelectInput/type";
const props = defineProps<{
    modelValue: string;
    error?: string;
}>();
const modelValue = useModel(props, "modelValue");
const options: option[] = [
    {
        label: "qwen3-max-preview",
        value: "qwen3-max-preview",
    },
    {
        label: "qwen-plus",
        value: "qwen-plus",
    },
    {
        label: "qwen-flash",
        value: "qwen-flash",
    },
    {
        label: "qwen-turbo",
        value: "qwen-turbo",
    },
    {
        label: "qwq-plus",
        value: "qwq-plus",
    },
    {
        label: 'qwen-long',
        value: 'qwen-long',
    },
    {
        label: "qwen-omni-turbo",
        value: "qwen-omni-turbo",
    },
    {
        label: "qwen-omni-turbo-realtime",
        value: "qwen-omni-turbo-realtime",
    },
];
</script>
