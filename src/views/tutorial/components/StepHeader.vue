<template>
    <div class="text-center">
        <div class="avatar placeholder mb-4" v-if="icon">
            <div :class="avatarClass">
                <span class="text-2xl">{{ icon }}</span>
            </div>
        </div>
        <h2 :class="titleClass">{{ title }}</h2>
        <p class="text-base-content/70">{{ description }}</p>
    </div>
</template>

<script setup lang="ts">
interface Props {
    icon?: string;
    title: string;
    description: string;
    avatarClass?: string;
    titleClass?: string;
}

withDefaults(defineProps<Props>(), {
    avatarClass: 'bg-primary text-primary-content rounded-full w-16',
    titleClass: 'text-2xl font-semibold mb-2',
});
</script>
