<template>
    <div class="w-full h-full flex">
        <aside class="mr-8">
            <Menu
                class="bg-base-300 rounded-box"
                :items="items"
                :activeKey="activeKey"
                direction="vertical"
                size="lg"
                @select="handleMenuSelect" />
        </aside>
        <main>
            <Base />
        </main>
    </div>
</template>
<script setup lang="ts">
import Base from "./base.vue";
import { MenuItem } from "@/components/Menu";
import { ref } from "vue";
const activeKey = ref("base");
const items: MenuItem[] = [
    {
        key: "base",
        label: "基础设置",
    },
    {
        key: "data",
        label: "数据管理",
    },
    {
        key: "theme",
        label: "主题设置",
    },
];
const handleMenuSelect = (item: MenuItem) => {
    activeKey.value = item.key;
};
</script>
