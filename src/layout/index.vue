<template>
    <div class="layout w-[100vw] h-[100vh] overflow-hidden flex flex-col">
        <div class="layout-header w-full flex justify-between items-center px-4 py-2 shadow-md z-10 title-bar">
            <div class="header-logo">
                <!-- <Logo /> -->
            </div>
            <div class="header-nav flex-1 text-center">
                <Menu :items="navList" :activeKey="activeKey" @select="handleMenuSelect"></Menu>
            </div>
            <div class="header-avatar">
                <UserTag />
            </div>
        </div>
        <main class="h-full layout-content flex-1 bg-main-bg bg-[var(--color-base-200)] overflow-y-auto">
            <router-view />
        </main>
    </div>
</template>
<script setup
    lang="ts">
    import { ref, computed } from "vue";
    import { useRouter, useRoute } from "vue-router";
    import { MenuItems, MenuItem } from "../components/Menu";
    import UserTag from "./components/UserTag.vue";
    import Logo from "./components/Logo.vue";

    const router = useRouter();
    const route = useRoute();

    const navList = ref<MenuItems>([
        {
            key: "/chat",
            label: "聊天",
        },
        {
            key: "/task",
            label: "任务",
        },
        {
            key: "/playground",
            label: "实验",
        },
    ]);

    // 根据当前路由计算活跃的导航项
    const activeKey = computed(() => {
        return route.path;
    });

    // 处理导航点击
    const handleMenuSelect = (item: MenuItem) => {
        router.push(item.key);
    };
</script>
<style>
.title-bar {
    app-region: drag
}
</style>