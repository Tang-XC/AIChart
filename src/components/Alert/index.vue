<template>
    <transition name="down" @after-leave="closeAlert">
        <div role="alert" :class="classes" v-if="isVisible">
            <SvgIcon :name="AlertStateIcon[props.state]" />
            <span>{{ props.message }}</span>
        </div>
    </transition>
</template>
<script setup lang="ts">
import { computed, onMounted, ref } from "vue";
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
const isVisible = ref(false);
const classes = computed(() => {
    const classes = [
        "alert",
        "fixed",
        "left-1/2",
        "-translate-x-1/2",
        "top-[8%]",
        "z-9999",
        "w-1/3",
    ];
    classes.push(ALERT_STATE_CLASS_MAP[props.state]);
    if (props.soft) {
        classes.push("alert-soft");
    }
    return classes;
});
onMounted(() => {
    isVisible.value = true;
    if (props.duration && props.duration > 0) {
        setTimeout(() => {
            isVisible.value = false;
        }, props.duration);
    }
});

const closeAlert = () => {
    emit("close");
};
</script>
