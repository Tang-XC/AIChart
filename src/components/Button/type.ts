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

export const BUTTON_TYPE_CLASS_MAP:Record<ButtonType,string> = {
    neutral: "btn-neutral",
    primary: "btn-primary",
    secondary: "btn-secondary",
    success: "btn-success",
    accent: "btn-accent",
    warning: "btn-warning",
    error: "btn-error",
    info: "btn-info",
}
export const BUTTON_SIZE_CLASS_MAP:Record<ButtonSize,string> = {
    xs: "btn-xs",
    sm: "btn-sm",
    lg: "btn-lg",
    xl: "btn-xl",
}
export const BUTTON_EFFECT_CLASS_MAP:Record<ButtonEffect,string> = {
    soft: "btn-soft",
    outline: "btn-outline",
    dash: "btn-dash",
    ghost: "btn-ghost",
    link: "btn-link",
}