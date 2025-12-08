<template>
    <div class="w-full max-h-[30rem] flex">
        <Tabs v-model="activeKey" type="box">
            <TabItem name="base" label="基础设置">
                <BaseSetting />
            </TabItem>
            <TabItem name="data" label="用户设置">
                <UserSetting />
            </TabItem>
            <!-- <TabItem name="theme" label="主题设置">
                <h1>Hello Theme</h1>
            </TabItem> -->
        </Tabs>
    </div>
</template>
<script setup lang="ts">
import BaseSetting from './baseSetting/index.vue';
import UserSetting from './userSetting/index.vue';
import { MenuItem } from '@/components/Menu';
import { ref } from 'vue';
const activeKey = ref('base');
const handleMenuSelect = (item: MenuItem) => {
    activeKey.value = item.key;
};
</script>
