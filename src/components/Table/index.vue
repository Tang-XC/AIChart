<template>
    <div class="table-wrapper">
        <div class="overflow-x-auto">
            <table class="table" :style="{ tableLayout: 'auto', width: '100%' }">
                <!-- head -->
                <thead>
                    <tr>
                        <th v-if="isExpand"></th>
                        <th v-for="item in columns" :key="item.dataIndex" :style="getColumnStyle(item)">
                            {{ item.label }}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <template v-for="(item, index) in dataHandled" :key="index">
                        <tr class="hover:bg-base-300">
                            <td v-if="isExpand">
                                <Button effect="ghost" circle @click="item.isCollapsed = !item.isCollapsed">
                                    <SvgIcon :name="item.isCollapsed ? 'down' : 'right'" />
                                </Button>
                            </td>
                            <td v-for="(column, columnIndex) in columns" :key="columnIndex"
                                :style="getColumnStyle(column)">
                                <slot :name="column.dataIndex" v-if="isCustom(column.dataIndex)"
                                    :value="item[column.dataIndex]" :record="item">
                                </slot>
                                <span v-else>
                                    {{ item[column.dataIndex] || '-' }}
                                </span>
                            </td>
                        </tr>
                        <tr v-if="item.isCollapsed && item.children && item.children.length !== 0">
                            <td></td>
                            <td :colspan="columns.length">
                                <Table :columns="childColumns" :data="item.children" />
                            </td>
                        </tr>
                    </template>
                </tbody>
            </table>
        </div>
        <div></div>
    </div>
</template>
<script lang="ts" setup>
import { TableProps } from './type';
import { watch, ref, useSlots } from 'vue';

const props = withDefaults(defineProps<TableProps>(), {
    columns: () => [],
    data: () => [],
    isExpand: false,
    childColumns: () => [],
});
const slots = useSlots();
const dataHandled = ref([])
const isCustom = function (key: string) {
    const slotKeys = Object.entries(slots).map(([name]) => name);
    return slotKeys.includes(key);
};
// 获取列样式，实现自适应宽度
const getColumnStyle = (column: { width?: number }) => {
    if (column.width) {
        return {
            width: `${column.width}px`,
            minWidth: `${column.width}px`,
            maxWidth: `${column.width}px`,
        };
    }
    // 如果没有指定宽度，返回空对象，让浏览器自动计算
    return {};
};
const handleData = (data: any[]) => {
    let temp: any[] = JSON.parse(JSON.stringify(data))
    if (props.isExpand) {
        temp = temp.map(item => ({
            ...item,
            isCollapsed: false
        }))
    }
    return temp
}
watch(() => props.data, (newVal) => {
    dataHandled.value = handleData(newVal)
}, {
    immediate: true,
    deep: true
})
</script>
<style scoped>
.table-wrapper {
    width: 100%;
}

.table {
    table-layout: auto;
    width: 100%;
}

.table th,
.table td {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* 对于没有指定宽度的列，允许内容换行（可选） */
.table th:not([style*='width']),
.table td:not([style*='width']) {
    white-space: normal;
    word-break: break-word;
}
</style>
