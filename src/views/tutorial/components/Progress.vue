<template>
    <div
        class="w-full bg-gradient-to-r from-base-200/80 to-base-300/80 rounded-full h-4 shadow-inner border border-base-300/30 backdrop-blur-sm">
        <div
            class="h-4 rounded-full transition-all duration-700 ease-out shadow-lg relative overflow-hidden group"
            :style="{ width: progressWidth }">
            <!-- 主渐变背景 -->
            <div
                class="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-secondary rounded-full"></div>
            <!-- 底部阴影 -->
            <div
                class="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-black/10 to-black/5 rounded-b-full"></div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { toRefs, computed } from 'vue';
interface ProgressProps {
    currentStep: number;
    totalSteps: number;
}
const props = defineProps<ProgressProps>();
const { currentStep, totalSteps } = toRefs(props);
const progressWidth = computed(() => {
    return `${(currentStep.value / totalSteps.value) * 100}%`;
});
</script>