export interface Rule {
    validator: (value: string) => boolean;
    error: string;
}
export type size = "xs"| "sm" | "md" | "lg" | "xl";
export interface FieldInputProps {
    width?: string | number;
    modelValue?: string;
    label?: string;
    type?: string;
    size?: size;
    placeholder?: string;
    rules?: any[];
    allowBlank?: boolean;
}
export interface FieldInputEmits {
    (e: "update:modelValue", value: string): void;
    (e: "blur",value: string): void;
}