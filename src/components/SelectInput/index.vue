<template>
    <div class="inline-block">
        <legend class="fieldset-legend mb-2" v-if="isLabel">{{ label }}</legend>
        <select
            :class="classes"
            :style="{ width: inputWidth }"
            @change="handleChange"
            @focus="handleFocus"
            @blur="handleBlur"
        >
            <option disabled selected>{{ placeholder }}</option>
            <option
                v-for="option in options"
                :key="getOptionValue(option)"
                :value="getOptionValue(option)"
                :selected="getOptionValue(option) === modelValue"
            >
                {{ getOptionLabel(option) }}
            </option>
        </select>
        <p class="text-left mt-1 text-red-500" v-if="isError">{{ getError }}</p>
    </div>
</template>
<script setup lang="ts">
import { computed, useModel, ref } from 'vue';
import { SelectInputProps, SelectInputEmits } from './type';
const props = withDefaults(defineProps<SelectInputProps>(), {
    options: () => [],
    label: '',
    placeholder: '',
    modelValue: '',
    allowBlank: true,
    width: '300px',
    size: 'md',
    ghost: false,
    defaultKey: {
        label: 'label',
        value: 'value',
    },
});
const emits = defineEmits<SelectInputEmits>();
const error = ref<Set<string>>(new Set());
const model = useModel(props, 'modelValue');
const isLabel = computed(() => {
    return props.label !== '';
});
const isError = computed(() => {
    return error.value.size > 0;
});
const classes = computed(() => {
    let classes = ['select appearance-none !outline-0'];
    classes.push(`select-${props.size}`);
    if (props.ghost) {
        classes.push('select-ghost');
    }
    return classes.join(' ');
});
const inputWidth = computed(() => {
    if (typeof props.width === 'number') {
        return `${props.width}px`;
    }
    return props.width;
});
const getError = computed(() => {
    return error.value.values().next().value;
});
const checkRules = function () {
    if (!props.allowBlank && model.value === '') {
        error.value.add('该字段不能为空');
    }
};
const clearError = function () {
    error.value.clear();
};
const handleChange = (e: Event) => {
    model.value = (e.target as HTMLSelectElement).value;
    emits('change', (e.target as HTMLSelectElement).value);
};
const handleBlur = function () {
    emits('blur', model.value);
    checkRules();
};
const handleFocus = function () {
    emits('focus', model.value);
    clearError();
};
const getOptionLabel = function (option: any) {
    return option[props.defaultKey.label];
};
const getOptionValue = function (option: any) {
    return option[props.defaultKey.value];
};
</script>
