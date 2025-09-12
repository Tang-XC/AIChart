export type AlertState = "success" | "error" | "warning" | "info";
export enum AlertStateIcon {
    success = "circle-check",
    error = "circle-error",
    warning = "circle-warning",
    info = "circle-information",
}
export interface AlertProps {
    state: AlertState;
    soft?: boolean;
    message: string;
    duration?: number;
    closable?: boolean;
}
export interface AlertEmits {
    (e: "close"): void;
}