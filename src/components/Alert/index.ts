import { h, render } from "vue";
import { AlertState } from "./type";
import { Alert } from ".";

export { default as Alert } from "./index.vue";
export * from "./type";
export const message = (
    state: AlertState,
    message: string,
    duration?: number,
    soft?: boolean,
    closable?: boolean
) => {
    const onDestroy = () => {
        render(null, document.body);
    };
    const vnode = h(Alert, {
        state,
        message,
        duration,
        soft,
        closable,
        onClose: onDestroy,
    });
    render(vnode, document.body);
};
