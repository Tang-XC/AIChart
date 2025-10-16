import { reactive, h, render } from "vue";
import { MessageItemProps } from "./type";
import { generateRandomString } from "@/utils/tools";
import MessageBox from "./index.vue";
class Message {
    private stack = reactive<Array<MessageItemProps>>([]);
    private isRendered = false;
    constructor() {
        if (!this.isRendered) {
            this.renderMessageBox();
        }
    }
    renderMessageBox() {
        const vnodeContainer = h(MessageBox, {
            stack: this.stack,
            onCloseItem: this.handleItemClose.bind(this),
        });
        render(vnodeContainer, document.body);
        this.isRendered = true;
    }
    handleBoxClose() {
        render(null, document.body);
        this.isRendered = false;
    }
    handleItemClose(id: number) {
        const index = this.stack.findIndex((item) => item.id === id);
        if (index !== -1) {
            this.stack.splice(index, 1);
        }
    }
    addMessage(config: MessageItemProps) {
        this.stack.push(config);
    }
}
const messageInstance = new Message();
export const message = function (
    type: MessageItemProps["type"],
    content: string,
    duration?: number
) {
    messageInstance.addMessage({
        type,
        content,
        duration,
        time: Date.now(),
        id: generateRandomString(5),
    });
};
