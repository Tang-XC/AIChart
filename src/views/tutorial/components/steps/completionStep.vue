<template>
        <div class="text-center space-y-6">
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

            <div class="bg-base-200 rounded-lg p-4 text-left">
                <h3 class="font-medium mb-2">您的信息：</h3>
                <div class="space-y-1 text-sm">
                    <div class="flex items-center space-x-2">
                        <span class="text-base-content/70">昵称：</span>
                        <span>{{ userInfo.nickname }}</span>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="text-base-content/70">手机：</span>
                        <span>{{ userInfo.phone }}</span>
                    </div>
                    <div class="flex items-center space-x-2">
                        <span class="text-base-content/70">邮箱：</span>
                        <span>{{ userInfo.apiKey }}</span>
                    </div>
                </div>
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
