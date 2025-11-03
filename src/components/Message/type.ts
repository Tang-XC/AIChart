export type MessageType = "info" | "success" | "warning" | "error";
export interface MessageInstance {
    type: MessageType;
    content: string;
    duration?: number;
}
export interface MessageBoxProps {
    stack: Array<MessageItemProps>;
}
export interface MessageBoxEmits {
    (e: "closeBox"): void;
    (e: "closeItem", id: number): void;
}
export interface MessageItemProps {
    type: MessageType;
    content: string;
    time?: number;
    duration?: number;
    id?: number;
}
export interface MessageItemEmits {
    (e: "close"): void;
}
export enum MessageTypeIcon {
    success = "circle-check",
    error = "circle-error",
    warning = "circle-warning",
    info = "circle-information",
}
export enum MessageTypeIconColor {
    success = "oklch(38% 0.063 188.416)",
    error = "oklch(27% 0.105 12.094)",
    warning = "oklch(41% 0.112 45.904)",
    info = "oklch(29% 0.066 243.157)",
}
export const MESSAGE_TYPE_CLASS_MAP:Record<MessageType,string> = {
    info: "alert-info",
    success: "alert-success",
    warning: "alert-warning",
    error: "alert-error",
}
