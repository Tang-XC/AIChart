<template>
    <div>
        <StepHeader
            icon="🖼️"
            title="选择您的头像"
            description="选择一个您喜欢的头像，或者使用默认头像"
            avatar-class="bg-secondary text-secondary-content rounded-full w-16" />
        <div class="flex flex-col items-center space-y-4">
            <div class="avatar">
                <div class="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    <img :src="selectedAvatar" :alt="altText" />
                </div>
            </div>

            <div class="grid grid-cols-4 gap-3 w-full max-w-md">
                <div
                    v-for="avatar in avatarOptions"
                    :key="avatar"
                    class="avatar cursor-pointer hover:scale-110 transition-transform"
                    :class="{
                        'ring-2 ring-primary': selectedAvatar === avatar,
                    }"
                    @click="$emit('update:selectedAvatar', avatar)">
                    <div class="w-12 rounded-full">
                        <img :src="avatar" :alt="`头像${avatar}`" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import StepHeader from "../StepHeader.vue";
withDefaults(
    defineProps<{
        selectedAvatar: string;
        avatarOptions: string[];
        altText?: string;
    }>(),
    {
        altText: "用户头像",
    }
);

defineEmits<{ (e: "update:selectedAvatar", value: string): void }>();
</script>
