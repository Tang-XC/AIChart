export interface ModalProps {
    title: string;
    content: string;
    modelValue: boolean;
    mountToBody: boolean;
    width: string | number;
    showCloseButton: boolean;
    showOkButton: boolean;
}
export interface ModalEmits {
    (e: "confirm"): void;
    (e: "cancel"): void;
}
