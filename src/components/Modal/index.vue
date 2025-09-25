<template>
    <div>
        <input type="checkbox" id="my_modal_6" class="modal-toggle" v-model="model" />
        <div class="modal" role="dialog">
            <div class="modal-box" :style="{ width: width, 'max-width': width }">
                <div class="flex justify-between items-center mt-[-24px] mx-[-24px] p-4">
                    <h3 class="text-lg font-bold">{{ title }}</h3>
                    <Button effect="ghost" circle @click="handleCancel">✕</Button>
                </div>

                <p class="py-4" v-if="!hasDefaultSlot">
                    {{ content }}
                </p>
                <slot></slot>
                <div class="modal-action">
                    <div class="w-full flex justify-end" v-if="!hasFooterSlot">
                        <Button type="primary" @click="handleConfirm" v-if="showOkButton"
                            >确定</Button
                        >
                        <Button
                            effect="ghost"
                            class="ml-2"
                            @click="handleCancel"
                            v-if="showCloseButton"
                            >取消</Button
                        >
                    </div>
                    <slot name="footer"></slot>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { watch, useModel, useSlots, computed } from "vue";
import { ModalProps, ModalEmits } from "./type";

const props = withDefaults(defineProps<ModalProps>(), {
    title: "标题",
    content: "内容",
    modelValue: false,
    mountToBody: true,
    width: "512px",
    showCloseButton: true,
    showOkButton: true,
});
const emits = defineEmits<ModalEmits>();
const slots = useSlots();
const model = useModel(props, "modelValue");
const hasDefaultSlot = computed(() => {
    return !!slots.default;
});
const hasFooterSlot = computed(() => {
    return !!slots.footer;
});
const width = computed(() => {
    if (typeof props.width === "number") {
        return `${props.width}px`;
    }
    return props.width;
});
const open = () => {
    model.value = true;
};
const close = () => {
    model.value = false;
};
const handleCancel = () => {
    emits("cancel");
    close();
};
const handleConfirm = () => {
    emits("confirm");
    close();
};
watch(model, (newVal: boolean) => {
    if (newVal) {
        open();
    } else {
        close();
    }
});
</script>
