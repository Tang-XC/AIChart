import { h, render, reactive, nextTick } from "vue";
import { AlertState, AlertStack } from "./type";
import { generateRandomString } from "@/utils/tools";
import Container from "./container.vue";

class AlertManager {
    private alertStack = reactive<AlertStack[]>([]);
    private isRendered = false;

    constructor() {
        this.renderContainer();
    }

    private renderContainer() {
        if (this.isRendered) return;
        
        const vnodeContainer = h(Container, {
            alertStack: this.alertStack,
            onClose: this.handleContainerClose.bind(this),
        });

        render(vnodeContainer, document.body);
        this.isRendered = true;
    }

    private handleContainerClose(alertId?: string) {
        if (alertId) {
            // 移除特定的alert
            this.removeAlert(alertId);
        } else {
            // 当所有alert都关闭时，清理container
            if (this.alertStack.length === 0) {
                render(null, document.body);
                this.isRendered = false;
            }
        }
    }

    public addAlert(
        state: AlertState,
        message: string,
        duration?: number,
        soft?: boolean,
        closable?: boolean
    ): string {
        const alertId = generateRandomString(10);
        
        const newAlert: AlertStack = {
            id: alertId,
            state,
            message,
            duration,
            soft,
            closable,
            time: Date.now(),
        };

        this.alertStack.push(newAlert);
        
        // 确保container已渲染
        this.renderContainer();
        
        return alertId;
    }

    public removeAlert(alertId: string) {
        const index = this.alertStack.findIndex(alert => alert.id === alertId);
        if (index > -1) {
            this.alertStack.splice(index, 1);
        }
    }

    public clearAll() {
        this.alertStack.splice(0, this.alertStack.length);
    }

    public getAlertCount(): number {
        return this.alertStack.length;
    }
}

// 单例模式
const alertManager = new AlertManager();

export const message = (
    state: AlertState,
    message: string,
    duration?: number,
    soft?: boolean,
    closable?: boolean
): string => {
    return alertManager.addAlert(state, message, duration, soft, closable);
};

export const removeAlert = (alertId: string) => {
    alertManager.removeAlert(alertId);
};

export const clearAllAlerts = () => {
    alertManager.clearAll();
};

export default alertManager;
