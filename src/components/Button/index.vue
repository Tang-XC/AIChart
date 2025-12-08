<template>
    <div class="inline-block">
        <button :class="classes" @click="handleClick">
            <span class="loading loading-spinner" v-if="loading"></span>
            <slot v-else></slot>
        </button>
    </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import {
    ButtonProps,
    ButtonEmits,
    BUTTON_TYPE_CLASS_MAP,
    BUTTON_SIZE_CLASS_MAP,
    BUTTON_EFFECT_CLASS_MAP,
} from './type';
const props = defineProps<ButtonProps>();
const emits = defineEmits<ButtonEmits>();
const handleClick = (evt: MouseEvent) => {
    emits('click', evt);
};
const classes = computed(() => {
    const classes = ['btn', 'w-full', 'min-w-[40px]'];
    if (props.type) classes.push(BUTTON_TYPE_CLASS_MAP[props.type]);
    if (props.size) classes.push(BUTTON_SIZE_CLASS_MAP[props.size]);
    if (props.effect) classes.push(BUTTON_EFFECT_CLASS_MAP[props.effect]);
    if (props.disabled) classes.push('btn-disabled');
    if (props.active) classes.push('btn-active');
    if (props.circle) classes.push('btn-circle');
    return classes.join(' ');
});
</script>
