<template>
        <div class="w-full h-full grid place-items-center text-center">
            <div>
                <div class="avatar placeholder mb-4">
                <div
                    class="bg-success text-success-content rounded-full w-20">
                    <span class="text-3xl">🎉</span>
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
interface UserInfo {
    nickname: string;
    phone: string;
    apiKey: string;
}

interface Props {
    userInfo: UserInfo;
}

defineProps<Props>();
</script>
