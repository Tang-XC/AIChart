export type size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type Primitive = string | number | boolean;
export type SelectOption = Record<string, Primitive | undefined>;
export interface SelectInputProps {
    width?: string | number;
    modelValue?: string;
    label?: string;
    options: SelectOption[];
    size?: size;
    placeholder?: string;
    allowBlank?: boolean;
    ghost?: boolean;
    defaultKey?: {
        label: string;
        value: string;
    };
}
export interface SelectInputEmits {
    (e: 'update:modelValue', value: string): void;
    (e: 'change', value: string): void;
    (e: 'blur', value: string): void;
    (e: 'focus', value: string): void;
}
