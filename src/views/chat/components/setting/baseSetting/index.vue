<template>
    <div v-if="currentItem">
        <Modify :data="currentItem" @callback="clearCurrentItem" />
    </div>
    <div v-else>
        <div class="flex justify-end items-center gap-2">
            <div class="cursor-pointer" @click="handleShowSearch">
                <SvgIcon v-if="!isShowSearch" name="search" :size="16" />
                <FieldInput v-else="isShowSearch" ref="searchRef" v-model="search" prefix="search" :ghost="true"
                    @blur="handleSearchBlur" />
            </div>
            <Button effect="ghost" @click="handleModify">
                <SvgIcon name="add" />
            </Button>
        </div>
        <Table :columns="columns" :data="data" :isExpand="true" :childColumns="childColumns">
            <template v-slot:avatar="{ value }">
                <div class="w-[40px] h[40px]">
                    <img :src="value" alt="avatar" class="h-full rounded-full" />
                </div>
            </template>
            <template v-slot:action="{ value, record }">
                <Button effect="ghost" @click="handleModify(record)">编辑</Button>
                <Button effect="ghost">删除</Button>
            </template>
        </Table>
    </div>
</template>
<script lang="ts" setup>
import { nextTick, onMounted, ref } from 'vue';
import { useProviderStore } from '@/store';
import Modify from './modify.vue';

const providerStore = useProviderStore();
const columns = [
    {
        label: '图标',
        dataIndex: 'avatar',
    },
    {
        label: '供应商',
        dataIndex: 'title',
    },
    {
        label: '描述',
        dataIndex: 'desc',
        width: 240,
    },
    {
        label: 'apiKey',
        dataIndex: 'apiKey',
        width: 130,
    },
    {
        label: '操作',

        dataIndex: 'action',
    },
];
const childColumns = [{
    label: '模型',
    dataIndex: 'name'
}, {
    label: '描述',
    dataIndex: 'desc'
}]
const search = ref('');
const data = ref([]);
const isShowSearch = ref(false);
const searchRef = ref();
const currentItem = ref(null)
// 转换数据：将 models 属性转换为 children 属性，并递归处理嵌套结构
const convertData = (data: any[]): any[] => {
    // 遍历函数
    const traverse = (arrs: any[]): any[] => {
        return arrs.map((item) => {
            const { models, ...rest } = item;
            const convertedItem: any = {
                ...rest,
                ...(models && models.length > 0 ? { children: traverse(models) } : {}),
            };
            return convertedItem;
        });
    };
    return traverse(data);
};
const handleShowSearch = () => {
    isShowSearch.value = true;
    nextTick(() => {
        searchRef.value.focus();
    });
};
const handleSearchBlur = () => {
    isShowSearch.value = false;
};
const handleModify = (params: any = null) => {
    currentItem.value = params;
}
const clearCurrentItem = () => {
    currentItem.value = null;
}
onMounted(() => {
    data.value = convertData(providerStore.providers);
});
</script>