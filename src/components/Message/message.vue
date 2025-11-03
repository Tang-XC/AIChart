<template>
    <div role="alert" :class="classes">
        <SvgIcon :name="MessageTypeIcon[type]" :size="24" :color="MessageTypeIconColor[type]" />
        <span>{{ content }}</span>
    </div>
</template>
<script setup lang="ts">
import { computed, onMounted } from "vue";
import { MessageItemProps, MessageItemEmits, MessageTypeIcon, MessageTypeIconColor, MESSAGE_TYPE_CLASS_MAP } from "./type";
import { SvgIcon } from "../SvgIcon";
const props = withDefaults(defineProps<MessageItemProps>(), {
    type: "info",
    content: "This is a message!",
    duration: 3000,
    scale: 1,
});
const emit = defineEmits<MessageItemEmits>();
const classes = computed(() => {
    const classes = ["alert"];
    if (props.type) classes.push(MESSAGE_TYPE_CLASS_MAP[props.type]);
    return classes.join(" ");
});
onMounted(() => {
    setTimeout(() => {
        emit("close");
    }, props.duration);
});
</script>
