<template>
    <div class="layout w-[100vw] h-[100vh] overflow-hidden flex flex-col">
        <div
            class="layout-header w-full flex justify-between items-center px-4 shadow-md z-10">
            <div class="header-logo">
                <svg
                    width="40"
                    height="40"
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <rect width="40" height="40" rx="8" fill="#4F46E5" />
                    <circle cx="20" cy="20" r="10" fill="white" />
                    <path d="M20 13L24.33 27H15.67L20 13Z" fill="#4F46E5" />
                </svg>
            </div>
            <div class="header-nav flex-1 text-center">
                <Menu :items="navList" :activeKey="activeKey" @select="handleMenuSelect"></Menu>
            </div>
            <div class="header-avatar">
                <div class="avatar">
                    <div class="w-10 rounded-full">
                        <img
                            src="https://img.daisyui.com/images/profile/demo/yellingcat@192.webp" />
                    </div>
                </div>
            </div>
        </div>
        <main class="h-full layout-content flex-1 bg-main-bg bg-[var(--color-base-200)] overflow-y-auto">
            <router-view />
        </main>
    </div>
</template>
<script setup lang="ts">
import { ref, computed, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { MenuItems, MenuItem } from "../components/Menu";

const router = useRouter();
const route = useRoute();

const navList = ref<MenuItems>([
    {
        key: "chat",
        path: "/chat",
        label: "聊天",
    },
    {
        key: "task",
        path: "/task",
        label: "任务",
    },
]);

// 根据当前路由计算活跃的导航项
const activeKey = computed(() => {
    const currentPath = route.path;
    const navItem = navList.value.find(item => item.path === currentPath);
    return navItem?.key || "chat";
});

// 处理导航点击
const handleMenuSelect = (item: MenuItem) => {
    router.push(item.path);
};
</script>
