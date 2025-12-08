<template>
    <div class="inline-block" :style="{ width: inputWidth }">
        <fieldset class="fieldset">
            <legend class="fieldset-legend mb-2" v-if="isLabel">{{ label }}</legend>
            <label :class="classes" v-if="type !== 'textarea'">
                <SvgIcon v-if="prefix !== ''" :name="prefix" class="inline-block mr-2" :size="24" />
                <input ref="inputRef" type="text" :class="{
                    'border-b': ghost,
                }" v-model="model" :placeholder="placeholder" style="width: 100%" @change="handleChange"
                    @focus="handleFocus" @blur="handleBlur" @keyup.enter="handleEnter" />
                <SvgIcon v-if="suffix !== ''" :name="suffix" class="inline-block ml-2" />
            </label>
            <textarea ref="inputRef" class="textarea h-24" v-model="model" :placeholder="placeholder"
                style="width: 100%" @change="handleChange" @focus="handleFocus" @blur="handleBlur"
                @keyup.enter="handleEnter" v-else></textarea>
        </fieldset>
        <p class="text-left mt-1 text-red-500" v-if="isError">{{ getError }}</p>
    </div>
</template>
<script setup lang="ts">
import { computed, useModel, ref } from 'vue';
import { FieldInputProps, FieldInputEmits, FIELDINPUT_SIZE_CLASS_MAP } from './type';
const props = withDefaults(defineProps<FieldInputProps>(), {
    label: '',
    prefix: '',
    placeholder: '',
    rules: () => [],
    modelValue: '',
    allowBlank: true,
    type: 'text',
    width: '300px',
    size: 'md',
    ghost: false,
});
const emits = defineEmits<FieldInputEmits>();
const error = ref<Set<string>>(new Set());
const inputRef = ref<HTMLInputElement>();
const model = useModel(props, 'modelValue');
const isLabel = computed(() => {
    return props.label !== '';
});
const isError = computed(() => {
    return error.value.size > 0;
});
const classes = computed(() => {
    let classes = ['input', '!outline-0', 'w-full'];
    if (props.size) classes.push(FIELDINPUT_SIZE_CLASS_MAP[props.size]);
    if (props.ghost) classes.push('input-ghost');
    if (props.suffix || props.prefix) {
        classes.push('p-0')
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
    emits('blur', model.value);
    checkRules();
};
const handleFocus = function () {
    emits('focus', model.value);
    clearError();
};
const handleChange = function (e: Event) {
    emits('change', (e.target as HTMLInputElement).value);
};
const handleEnter = function (e: Event) {
    emits('enter', (e.target as HTMLInputElement).value)
}
const focus = function () {
    inputRef.value?.focus();
};
const blur = function () {
    inputRef.value?.blur();
};
defineExpose({
    focus,
    blur,
});
</script>
