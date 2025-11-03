export type size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export interface option {
    label: string;
    value: string;
}
export interface SelectInputProps {
    width?: string | number;
    modelValue?: string;
    label?: string;
    options: option[];
    size?: size;
    placeholder?: string;
    allowBlank?: boolean;
    ghost?: boolean;
}
export interface SelectInputEmits {
    (e: 'update:modelValue', value: string): void;
    (e: 'change', value: string): void;
    (e: 'blur', value: string): void;
    (e: 'focus', value: string): void;
}
