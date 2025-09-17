<template>
    <dialog class="modal" ref="elRef">
        <div class="modal-box max-w-full" :style="{ width: width }">
            <div class="flex justify-between items-center mt-[-24px] mx-[-24px] p-4">
                <h3 class="text-lg font-bold">{{ title }}</h3>
                <button class="btn btn-sm btn-circle btn-ghost" @click="handleCancel">✕</button>
            </div>
            
            <p class="py-4" v-if="!hasDefaultSlot">{{ content }}</p>
            <slot></slot>
            <div class="mt-4">
                <div  class="w-full flex justify-end" v-if="!hasFooterSlot">
                    <Button type="primary" @click="handleConfirm">确定</Button>
                    <Button effect="ghost" class="ml-2" @click="handleCancel">取消</Button>
                </div>
                <slot name="footer">
                </slot>
            </div>
        </div>
    </dialog>
</template>
<script setup lang="ts">
import { watch,useModel,useSlots,ref,computed } from "vue";
import { ModalProps, ModalEmits } from "./type";

const props = withDefaults(defineProps<ModalProps>(),{
    title: "标题",
    content: "内容",
    modelValue: false,
    mountToBody: true,
    width: "512px",
});
const emits = defineEmits<ModalEmits>();
const slots = useSlots();
const model = useModel(props, 'modelValue');
const elRef = ref<HTMLDialogElement | null>(null);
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
const open = ()=>{
    elRef.value?.showModal();
    model.value = true;
}
const close = ()=>{
    elRef.value?.close();
    model.value = false;
}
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
