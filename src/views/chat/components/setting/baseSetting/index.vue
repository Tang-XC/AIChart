<template>
    <div>
        <div class="text-xl font-bold flex items-center">
            <span>供应商管理</span>
            <Button class="ml-2" effect="ghost" icon="back" @click="clearCurrentItem" v-if="currentItem">
                <SvgIcon name="back" />返回
            </Button>
        </div>
        <div v-if="currentItem">
            <Modify :data="currentItem" @callback="clearCurrentItem" />
        </div>
        <div v-else>
            <div class="flex justify-end items-center gap-2 h-[40px]">
                <div class="cursor-pointer" @click="handleShowSearch">
                    <SvgIcon v-if="!isShowSearch && search === ''" name="search" :size="16" />
                    <FieldInput v-else="isShowSearch" ref="searchRef" placeholder="请输入搜索内容" v-model="search"
                        prefix="search" :ghost="true" @blur="handleSearchBlur" />
                </div>
                <!-- <Button effect="ghost" @click="handleModify(null)" circle>
                    <SvgIcon name="add" />
                </Button> -->
            </div>
            <Table :columns="columns" :data="handledData" :isExpand="true" :childColumns="childColumns">
                <template v-slot:avatar="{ value }">
                    <div class="w-[40px] h[40px]">
                        <img :src="value" alt="avatar" class="h-full rounded-full" />
                    </div>
                </template>
                <template v-slot:action="{ value, record }">
                    <Button effect="ghost" @click="handleModify(record)">编辑</Button>
                    <Popconfirm class="inline-block" title="删除" content="删除之后无法恢复，确定要删除吗？"
                        @confirm="handleDelete(record.id)">
                        <Button effect="ghost">删除</Button>
                    </Popconfirm>
                </template>
            </Table>
        </div>
    </div>
</template>
<script lang="ts" setup>
import { computed, nextTick, ref, watch } from 'vue';
import { useAppStore, useProviderStore } from '@/store';
import Modify from './modify.vue';
const appStore = useAppStore();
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
const isShowSearch = ref(false);
const searchRef = ref();
const currentItem = ref(null)
const convertData = (data: any[]): any[] => {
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
const handledData = computed(() => {
    const data = convertData(providerStore.providers);
    if (!search.value) return data;

    const filterNode = (node: any) => {
        const searchLower = search.value.toLowerCase();
        const matches = [
            node.title?.toLowerCase().includes(searchLower),
            node.desc?.toLowerCase().includes(searchLower),
            node.apiKey?.toLowerCase().includes(searchLower)
        ].some(Boolean);

        if (matches) return true;

        if (node.children) {
            node.children = node.children.filter(filterNode);
            return node.children.length > 0;
        }

        return false;
    };

    return data.filter(filterNode);
})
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
    if (params) {
        currentItem.value = params;
    } else {
        currentItem.value = {
            title: '',
            name: '',
            avatar: '',
            baseUrl: '',
            desc: '',
            apiKey: '',
            children: []
        }
    }
}
const handleDelete = async (id: string) => {
    await providerStore.deleteProvider(id);
    await providerStore.getProvidersByUserId(appStore.userInfo.id)
}
const clearCurrentItem = () => {
    currentItem.value = null;
}
</script>