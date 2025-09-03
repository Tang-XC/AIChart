export interface SvgIconProps {
    /** SVG图标的名称 */
    name: string;
    /** 图标的颜色 */
    color?: string;
    /** 图标的尺寸 */
    size?: string | number;
    /** 图标的类名 */
    class?: string;
    /** 图标的样式 */
    style?: Record<string, any>;
}

export interface SvgIconEmits {
    /** 图标加载完成事件 */
    (e: "loaded"): void;
    /** 图标加载失败事件 */
    (e: "error"): void;
}
