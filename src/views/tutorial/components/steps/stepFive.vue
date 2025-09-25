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
                :options="MODEL_OPTIONS"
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
import { MODEL_OPTIONS } from "@/constants";
const props = defineProps<{
    modelValue: {
        model: string;
        apiKey: string;
    };
    error?: string;
}>();
const modelValue = useModel(props, "modelValue");
</script>
