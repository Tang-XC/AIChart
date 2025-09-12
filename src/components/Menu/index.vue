<template>
    <div>
        <ul class="menu menu-horizontal">
            <li class="mx-2" v-for="item in items" :key="item.key" @click="handleSelect(item)">
                <a :class="liClasses(item)">{{ item.label }}</a>
            </li>
        </ul>
    </div>
</template>
<script setup lang="ts">
import { toRefs, watch } from 'vue';
import { useRouter } from 'vue-router';
import { MenuProps, MenuEmits, MenuItem } from "./index";

const props = defineProps<MenuProps>();
const emit = defineEmits<MenuEmits>();
const { activeKey, items } = toRefs(props);
const router = useRouter();

const liClasses = function(item: MenuItem) {
    let classes = ['menu-item'];
    if (activeKey.value === item.key) {
        classes.push('menu-active');
    }
    return classes.join(' ');
}

const handleSelect = function(item: MenuItem) {
    emit('select', item);
}

watch(() => router.currentRoute.value.path, (newPath) => {
    activeKey.value = newPath;
});
</script>
<style scoped>
.menu-active {
    background-color: var(--color-primary);
}
</style>