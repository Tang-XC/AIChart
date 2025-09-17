<template>
    <div>
        <ul :class="classes">
            <li class="mx-2" v-for="item in items" :key="item.key" @click="handleSelect(item)">
                <a :class="liClasses(item)">{{ item.label }}</a>
            </li>
        </ul>
    </div>
</template>
<script setup lang="ts">
import { toRefs, computed } from 'vue';
import { MenuProps, MenuEmits, MenuItem } from "./index";

const props = withDefaults(defineProps<MenuProps>(),{
    direction: "horizontal",
    activeKey: "",
    items: () => [],
    size: 'md'
});
const emit = defineEmits<MenuEmits>();
const { activeKey, items, direction } = toRefs(props);

const classes = computed(() => {
    const classes = ['menu'];
    if (direction.value === "horizontal") {
        classes.push('menu-horizontal');
    } else {
        classes.push('menu-vertical');
    }

    classes.push(`menu-${props.size}`)
    return classes.join(' ');
});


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
</script>
<style scoped>
.menu-active {
    background-color: var(--color-primary);
}
.menu-vertical {
    > li {
        margin-bottom: 10px;  
    }
}
</style>