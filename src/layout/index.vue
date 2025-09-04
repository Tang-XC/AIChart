<template>
    <div class="layout w-full h-full flex flex-col">
        <div class="w-full h-16 layout-header flex justify-between items-center px-4 overflow-hidden">
            <div class="header-logo"></div>
            <div class="header-nav flex-1">
                <Menu :items="navList"></Menu>
            </div>
            <div class="header-avatar">
                <div class="w-24 rounded-xl">
                    <img
                        src="https://img.daisyui.com/images/profile/demo/yellingwoman@192.webp"
                    />
                </div>
            </div>
        </div>
        <main class="layout-content flex-1">
            <button class="btn">Default</button>
            <router-view />
        </main>
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
import { Menu, MenuItems } from "@/components/index";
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
</script>
