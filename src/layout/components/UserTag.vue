<template>
    <div class="flex items-center gap-2">
        <div class="avatar">
            <div class="w-10 h-10 rounded-full bg-primary">
                <img v-if="userInfo.avatar" :src="userInfo.avatar" />
                <div v-else>
                    <span class="text-sm">{{ userInfo.nickname.slice(0, 1) }}</span>
                </div>
            </div>
        </div>
        <div class="bg-primary-content rounded-full pl-6 pr-4 py-1 ml-[-1.5rem]">
            <span class="text-sm">{{ userInfo.nickname }}</span>
        </div>
    </div>
</template>
<script setup lang="ts">
import { computed } from "vue";
import { useAppStore } from "@/store";
const appStore = useAppStore();
const userInfo = computed(() => appStore.userInfo);
</script>
