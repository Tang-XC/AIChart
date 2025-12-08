export interface Rule {
    validator: (value: string) => boolean;
    error: string;
}
export type size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type type = 'text' | 'password' | 'email' | 'number' | 'tel' | 'url' | 'textarea';
export interface FieldInputProps {
    width?: string | number;
    modelValue?: string;
    label?: string;
    type?: type;
    size?: size;
    placeholder?: string;
    rules?: any[];
    allowBlank?: boolean;
    prefix: string;
    suffix: string;
    ghost?: boolean;
}
export interface FieldInputEmits {
    (e: 'update:modelValue', value: string): void;
    (e: 'change', value: string): void;
    (e: 'blur', value: string): void;
    (e: 'focus', value: string): void;
    (e: 'enter', value: string): void;
}
export const FIELDINPUT_SIZE_CLASS_MAP = {
    xs: 'input-xs',
    sm: 'input-sm',
    md: 'input-md',
    lg: 'input-lg',
    xl: 'input-xl',
};
