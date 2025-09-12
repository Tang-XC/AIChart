<template>
    <div role="alert" :class="classes">
        <SvgIcon :name="AlertStateIcon[props.state]" />
        <span>{{ props.message }}</span>
    </div>
</template>
<script setup lang="ts">
import { computed } from 'vue';
import { SvgIcon } from '../SvgIcon';
import {AlertStateIcon, AlertProps, AlertEmits} from './type';
const props = withDefaults(defineProps<AlertProps>(),{
    state: "info",
    soft: false,
    message: "Default Message",
    duration: 3000,
    closable: true,
});
const emit = defineEmits<AlertEmits>();
const classes = computed(() => {
    const classes = ["alert"];
    classes.push(`alert-${props.state}`);
    if (props.soft) {
        classes.push("alert-soft");
    }
    return classes;
});
</script>