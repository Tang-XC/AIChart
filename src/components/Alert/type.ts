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
export const ALERT_STATE_CLASS_MAP:Record<AlertState,string> = {
    success: "alert-success",
    error: "alert-error",
    warning: "alert-warning",
    info: "alert-info",
}
export interface AlertStack extends AlertProps {
    id: string;
    time: number;
}
export interface AlertContainerProps {
    alertStack: AlertStack[];
}
export interface AlertContainerEmits {
    (e: "close", alertId?: string): void;
}