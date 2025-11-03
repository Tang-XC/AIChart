<template>
    <div class="w-full h-full grid place-items-center text-center">
        <div>
            <div class="mb-4 inline-block">
                <div ref="celebrateRef"
                    class="bg-success text-success-content rounded-full w-20 h-20 grid place-items-center transition-all">
                    <SvgIcon :name="'celebrate'" :size="80" />
                </div>
            </div>
            <h2 class="text-2xl font-semibold mb-2">设置完成！</h2>
            <p class="text-base-content/70 mb-6">
                恭喜您完成了所有设置，现在可以开始使用 AIChat 了
            </p>
        </div>
    </div>
</template>
<script setup lang="ts">
import '@/utils/celebrate.js';
import { ref, onMounted, onUnmounted, watch } from 'vue';
const celebrateRef = ref(null);
const props = withDefaults(defineProps<{
    currentStep: number;
}>(), {
    currentStep: 1,
})
const animation = () => {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.5 }
    });
    celebrateRef.value.style.transform = 'scale(0.5)';
    setTimeout(() => {
        celebrateRef.value.style.transform = 'scale(1)';
    }, 100)

}
onMounted(() => {
    celebrateRef.value.addEventListener('click', animation);
})
onUnmounted(() => {
    if (celebrateRef.value) {
        celebrateRef.value.removeEventListener('click', animation);
    }
})
watch(() => props.currentStep, (val) => {
    if (val === 5) {
        setTimeout(() => {
            celebrateRef.value.click();
        }, 500);
    }
})
</script>
<style scoped>
.cont {
    text-align: center;
}

.celebrate-btn {
    background-color: var(--primary-color);
    color: white;
    border: none;
    padding: 15px 30px;
    font-size: 18px;
    font-weight: 600;
    border-radius: 8px;
    cursor: pointer;
    transition:
        background-color 0.3s ease,
        transform 0.1s ease;
}

.celebrate-btn:hover {
    background-color: #c71729;
}

.celebrate-btn:active {
    transform: scale(0.98);
}
</style>
