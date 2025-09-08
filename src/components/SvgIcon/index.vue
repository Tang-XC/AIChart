<template>
    <div
        :class="[customClass]"
        :style="iconStyle"
        v-html="svgContent"
        @load="handleLoad"
        @error="handleError"></div>
</template>

<script setup lang="ts">
import { computed, ref, watch, onMounted } from "vue";
import type { SvgIconProps, SvgIconEmits } from "./type";

// 定义组件属性
const props = withDefaults(defineProps<SvgIconProps>(), {
    color: "",
    size: "1em",
    class: "",
    style: () => ({}),
});

// 定义组件事件
const emit = defineEmits<SvgIconEmits>();

// 响应式数据
const svgContent = ref<string>("");
const isLoading = ref(false);
const hasError = ref(false);

// 计算属性
const customClass = computed(() => {
    const classes = ["svg-icon"];
    if (props.class) classes.push(props.class);
    if (isLoading.value) classes.push("svg-icon--loading");
    if (hasError.value) classes.push("svg-icon--error");
    return classes.join(" ");
});

const iconStyle = computed(() => {
    const style: Record<string, any> = {
        width: typeof props.size === "number" ? `${props.size}px` : props.size,
        height: typeof props.size === "number" ? `${props.size}px` : props.size,
        ...props.style,
    };

    if (props.color) {
        style.color = props.color;
    }

    return style;
});

// 方法
const loadSvgIcon = async (iconName: string) => {
    if (!iconName) {
        svgContent.value = "";
        return;
    }

    try {
        isLoading.value = true;
        hasError.value = false;

        const svg = await loadSvgFromAssets(iconName);
        // 处理SVG内容，将固定的fill颜色替换为currentColor
        const processedSvg = processSvgContent(svg);
        svgContent.value = processedSvg;
        handleLoad();
    } catch (error) {
        console.error(`Failed to load SVG icon: ${iconName}`, error);
        hasError.value = true;
        svgContent.value = "";
        handleError();
    } finally {
        isLoading.value = false;
    }
};

// 从静态资源加载SVG（示例实现）
const loadSvgFromAssets = async (iconName: string): Promise<string> => {
    try {
        // 这里假设SVG文件存放在 public/icons 目录下
        const response = await fetch(`/icons/${iconName}.svg`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.text();
    } catch (error) {
        // 如果加载失败，返回一个默认的占位图标
        return getDefaultSvg(iconName);
    }
};

// 处理SVG内容，将固定的fill颜色替换为currentColor
const processSvgContent = (svgContent: string): string => {
    // 将固定的fill颜色值替换为currentColor，以便通过CSS控制颜色
    return props.color !== '' ? svgContent.replace(/fill="[^"]*"/g, 'fill="currentColor"') : svgContent;
};

// 获取默认SVG（当图标加载失败时显示）
const getDefaultSvg = (iconName: string): string => {
    return `
    <svg viewBox="0 0 24 24" fill="currentColor">
        <rect x="2" y="2" width="20" height="20" rx="2" ry="2" fill="none" stroke="currentColor" stroke-width="2"/>
        <text x="12" y="16" text-anchor="middle" font-size="12" fill="currentColor">?</text>
    </svg>
`;
};

// 事件处理
const handleLoad = () => {
    emit("loaded");
};

const handleError = () => {
    hasError.value = true;
    emit("error");
};

// 监听器
watch(
    () => props.name,
    (newName) => {
        if (newName) {
            loadSvgIcon(newName);
        }
    },
    { immediate: true }
);

// 生命周期
onMounted(() => {
    if (props.name) {
        loadSvgIcon(props.name);
    }
});
</script>

<style scoped>
.svg-icon {
    position: relative;
    line-height: 1;
    display: inline-block;
    vertical-align: middle;
}

.svg-icon--loading::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 16px;
    height: 16px;
    margin: -8px 0 0 -8px;
    border: 2px solid #f3f3f3;
    border-top: 2px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

.svg-icon--error {
    opacity: 0.5;
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }
    100% {
        transform: rotate(360deg);
    }
}

/* 确保SVG内容正确显示 */
.svg-icon :deep(svg) {
    width: 100%;
    height: 100%;
    fill: currentColor;
}
</style>
