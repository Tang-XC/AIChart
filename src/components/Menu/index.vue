<template>
    <div>
        <ul class="menu menu-horizontal bg-base-200">
            <li :class="liClass(item)" v-for="item in items" :key="item.key" @click="handleSelect(item)">
                <a>{{ item.label }}</a>
            </li>
        </ul>
    </div>
</template>
<script setup lang="ts">
import { ref, toRefs, computed } from 'vue';
import { MenuProps, MenuEmits, MenuItem } from "./index";

const props = defineProps<MenuProps>();
const emit = defineEmits<MenuEmits>();
const { activeKey, items } = toRefs(props);

const liClass = function(item: MenuItem) {
    let classes = ['menu-item'];
    if (activeKey.value === item.key) {
        classes.push('menu-active');
    }
    return classes.join(' ');
}

const handleSelect = function(item: MenuItem) {
    emit('select', item);
}
</script>