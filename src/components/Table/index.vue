<template>
    <div class="table-wrapper">
        <div class="overflow-x-auto">
            <table class="table" :style="{ tableLayout: 'auto', width: '100%' }">
                <!-- head -->
                <thead>
                    <tr>
                        <th v-for="item in columns" :key="item.dataIndex" :style="getColumnStyle(item)">
                            {{ item.label }}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="hover:bg-base-300" v-for="(item, index) in data" :key="index">
                        <td v-for="(column, columnIndex) in columns" :key="columnIndex" :style="getColumnStyle(column)">
                            {{ item[column.dataIndex] }}
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div></div>
    </div>
</template>
<script lang="ts" setup>
import { TableProps } from './type';
import { computed } from 'vue';

const props = withDefaults(defineProps<TableProps>(), {
    columns: () => [],
    data: () => [],
});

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
