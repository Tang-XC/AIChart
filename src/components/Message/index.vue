<template>
    <div
        class="fixed left-1/2 -translate-x-1/2 top-[8%] z-9999 w-1/3 space-y-2"
        @mouseenter="disableStacked"
        @mouseleave="enableStacked">
        <TransitionGroup name="alertList" tag="div" :class="classes">
            <div
                class="w-full"
                v-for="(item, index) in sortedStack"
                :key="item.id"
                :style="
                    isStacked
                        ? {
                              top: index * (10 - index) + 'px',
                              'z-index': 1000 - index,
                          }
                        : {}
                ">
                <Message
                    class="mb-2 shadow-2xl w-full"
                    :type="item.type"
                    :content="item.content"
                    :duration="item.duration"
                    @close="handleItemClose(item.id)"
                    :style="{
                        transform: `scale(${isStacked ? 1 - index * 0.04 : 1})`,
                    }" />
            </div>
        </TransitionGroup>
    </div>
</template>
<script setup lang="ts">
import { computed, ref } from "vue";
import { MessageBoxProps, MessageBoxEmits, MessageItemProps } from "./type";
import Message from "./message.vue";
const isStacked = ref(true);
const props = withDefaults(defineProps<MessageBoxProps>(), {
    stack: (): MessageItemProps[] => [],
});
const emits = defineEmits<MessageBoxEmits>();
const classes = computed(() => {
    const classes = ["relative"];
    if (isStacked.value) classes.push("message-box-stacked");
    return classes.join(" ");
});
const sortedStack = computed(() => {
    return [...props.stack].sort((a, b) => b.time - a.time);
});
const handleItemClose = (id: number) => {
    emits("closeItem", id);
};
const enableStacked = () => {
    isStacked.value = true;
};
const disableStacked = () => {
    isStacked.value = false;
};
</script>
<style scoped>
.message-box-stacked {
    > div {
        position: absolute;
        left: 0;
        top: 0;
    }
}
</style>
