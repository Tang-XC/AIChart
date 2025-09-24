export type ButtonType =
    | "neutral"
    | "primary"
    | "secondary"
    | "success"
    | "accent"
    | "warning"
    | "error"
    | "info";
export type ButtonSize = "xs" | "sm" | "lg" | "xl";
export type ButtonEffect = "soft" | "outline" | "dash" | 'ghost' | 'link';
export interface ButtonProps {
    type: ButtonType;
    size: ButtonSize;
    effect: ButtonEffect;
    loading: boolean;
    active: boolean;
    disabled: boolean;
    circle: boolean;
}
export interface ButtonEmits {
    (e: "click", event: MouseEvent): void;
}
