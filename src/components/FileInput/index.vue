<template>
    <div @click="handleClick">
        <div>
            <input ref="inputRef" type="file" class="hidden" :accept="type" @change="handleChange" />
        </div>
        <slot></slot>
    </div>
</template>
<script setup lang="ts">
import {  ref } from "vue";
import { FileInputProps,FileInputEmits } from "./type";
defineProps<FileInputProps>()
const emits = defineEmits<FileInputEmits>();
const inputRef = ref<HTMLInputElement>(null);
const handleClick = () => {
    inputRef.value.click();
};
const handleChange = (evt:Event) => {
    const target = evt.target as HTMLInputElement
    if(target.files && target.files.length > 0){
        emits('change',target.files)
    }
    inputRef.value.value = null;
};
</script>
