<template>
    <div class="fixed left-1/2 -translate-x-1/2 top-[8%] z-9999 w-1/3 space-y-2">
        <TransitionGroup name="alertList" tag="div" class="relative">
            <Alert
                class="mb-2"
                v-for="item in alertStack.sort((a, b) => a.time - b.time)"
                :key="item.id"
                :state="item.state"
                :message="item.message"
                :duration="item.duration"
                :soft="item.soft"
                :closable="item.closable"
                @close="handleClose(item)" />
        </TransitionGroup>
    </div>
</template>
<script setup lang="ts">
import { watch } from "vue";
import { AlertStack, AlertContainerProps, AlertContainerEmits } from "./type";
import Alert from "./index.vue";

const props = withDefaults(defineProps<AlertContainerProps>(), {
    alertStack: () => [],
});

const emit = defineEmits<AlertContainerEmits>();

const handleClose = (item: AlertStack) => {
    emit("close", item.id);
};

watch(
    () => props.alertStack,
    (value) => {
        if (value.length === 0) {
            emit("close");
        }
    },
    { deep: true }
);
</script>