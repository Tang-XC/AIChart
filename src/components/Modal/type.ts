export interface ModalProps {
    title: string;
    content: string;
    modelValue: boolean;
    mountToBody: boolean;
    width: string | number;
}
export interface ModalEmits {
    (e: "confirm"): void;
    (e: "cancel"): void;
}
