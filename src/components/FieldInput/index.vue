<template>
    <div class="inline-block">
        <legend class="fieldset-legend mb-2" v-if="isLabel">{{ label }}</legend>
        <input
            type="text"
            v-model="model"
            :placeholder="placeholder"
            :class="classes"
            :style="{ width: inputWidth }"
            @change="handleChange"
            @focus="handleFocus"
            @blur="handleBlur" />
        <p class="text-left mt-1 text-red-500" v-if="isError">{{ getError }}</p>
    </div>
</template>
<script setup lang="ts">
import { computed, useModel, ref } from "vue";
import { FieldInputProps, FieldInputEmits } from "./type";
const props = withDefaults(defineProps<FieldInputProps>(), {
    label: "",
    placeholder: "",
    rules: () => [],
    modelValue: "",
    allowBlank: true,
    type: "text",
    width: "300px",
    size: "md"
});
const emits = defineEmits<FieldInputEmits>();
const error = ref<Set<string>>(new Set());
const model = useModel(props, "modelValue");
const isLabel = computed(() => {
    return props.label !== "";
});
const isError = computed(() => {
    return error.value.size > 0;
});
const classes = computed(() => {
    return `input input-${props.size} !outline-0`;
});
const inputWidth = computed(() => {
    if (typeof props.width === "number") {
        return `${props.width}px`;
    }
    return props.width;
});
const getError = computed(() => {
    return error.value.values().next().value;
});
const checkRules = function () {
    if (!props.allowBlank && model.value === "") {
        error.value.add("该字段不能为空");
    }
    props.rules.forEach((rule) => {
        if (!rule.validator(model.value)) {
            error.value.add(rule.error);
        } else {
            error.value.delete(rule.error);
        }
    });
};
const clearError = function () {
    error.value.clear();
};
const handleBlur = function () {
    emits("blur", model.value);
    checkRules();
};
const handleFocus = function () {
    emits("focus", model.value);
    clearError();
};
const handleChange = function (e: Event) {
    emits("change", (e.target as HTMLInputElement).value);
};
</script>
