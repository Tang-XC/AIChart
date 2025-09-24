<template>
    <div>
        <button :class="classes" @click="handleClick">
            <slot></slot>
        </button>
    </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { ButtonProps, ButtonEmits } from './typs';
const props = defineProps<ButtonProps>();
const emits = defineEmits<ButtonEmits>();
const handleClick = (evt: MouseEvent) => {
    emits('click',evt);
}
const classes = computed(() => {
    const classes = ['btn'];
    if (props.type) classes.push(`btn-${props.type}`);
    if (props.size) classes.push(`btn-${props.size}`);
    if (props.effect) classes.push(`btn-${props.effect}`);
    if (props.disabled) classes.push('btn-disabled');
    if (props.active) classes.push('btn-active');
    if (props.circle) classes.push('btn-circle');
    if (props.loading) classes.push('loading-spinner');
    return classes.join(' ');
})
</script>
<style scoped>
.btn-primary {
    background-color: var(--color-primary);
    color: var(--color-white);
}

</style>