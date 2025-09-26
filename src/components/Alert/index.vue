<template>
    <div role="alert" :class="classes">
        <SvgIcon :name="AlertStateIcon[props.state]" />
        <span>{{ props.message }}</span>
    </div>
</template>
<script setup lang="ts">
import { computed, onMounted } from "vue";
import { SvgIcon } from "../SvgIcon";
import { AlertStateIcon, AlertProps, AlertEmits,ALERT_STATE_CLASS_MAP } from "./type";
const props = withDefaults(defineProps<AlertProps>(), {
    state: "info",
    soft: false,
    message: "Default Message",
    duration: 3000,
    closable: true,
});
const emit = defineEmits<AlertEmits>();

const classes = computed(() => {
    const classes = [
        "alert",
        "w-full",
        "relative",
    ];
    classes.push(ALERT_STATE_CLASS_MAP[props.state]);
    if (props.soft) {
        classes.push("alert-soft");
    }
    return classes;
});

onMounted(() => {
    if (props.duration && props.duration > 0) {
        setTimeout(() => {
            emit("close");
        }, props.duration);
    }
});
</script>
