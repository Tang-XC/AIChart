<template>
    <div
        class="w-full h-full relative bg-base-300 rounded-lg p-4 shadow-lg border-1 border-gray-300">
        <div
            class="group w-[8rem] rounded-2xl overflow-hidden relative mb-4 cursor-pointer bg-gray-300 grid place-content-center"
            v-if="image !== ''">
            <img :src="image" />
            <div
                class="absolute right-0 top-0 p-1 scale-0 group-hover:scale-[0.7] transition-transform">
                <Button type="error" circle size="xs" @click="handleImage('')"
                    ><SvgIcon name="close" color="#FFF"
                /></Button>
            </div>
        </div>
        <div>
            <textarea
                v-model="modelValue"
                class="w-full resize-none outline-none"
                placeholder="请输入消息..."
                @keydown.enter.prevent="handleSend"
                rows="3"
                :disabled="isLoading"></textarea>
        </div>
        <div class="flex gap-2 justify-between">
            <ChatTools @setImage="handleImage" />
            <Button type="primary" :circle="true" :disabled="isDisabled" @click="handleSend">
                <SvgIcon name="up" color="#FFFFFF" v-if="!isLoading" />
                <SvgIcon name="stop" color="#FFFFFF" v-else />
            </Button>
        </div>
    </div>
</template>
<script setup lang="ts">
import { useModel, computed } from "vue";
import ChatTools from "./ChatTools/index.vue";
import { SvgIcon } from "@/components/SvgIcon";
const props = defineProps<{
    modelValue: string;
    isLoading: boolean;
    image: string;
}>();
const isDisabled = computed(() => {
    return !modelValue.value.trim() && !props.isLoading;
});

const emits = defineEmits<{
    (e: "update:modelValue", value: string): void;
    (e: "send", value: string): void;
    (e: "setImage", value: string): void;
}>();

const modelValue = useModel(props, "modelValue");
const handleImage = (val: string) => {
    emits("setImage", val);
};
const handleSend = () => {
    emits("send", modelValue.value.trim());
    if (modelValue.value.trim()) {
        modelValue.value = "";
    }
};
</script>
