<template>
    <div>
        <Table :columns="columns" :data="data" />
    </div>
</template>
<script lang="ts" setup>
import { onMounted, ref } from 'vue';
import { useProviderStore } from '@/store';
import { ProviderProps } from '@/providers/type';
import { Providers as baseProviders } from '@/providers/providers';

// 定义具有 models 属性的输入类型（支持递归嵌套）
type ItemWithModels<T> = T & {
    models?: (ItemWithModels<T> | any)[];
};
// 定义转换后的数据类型（将 models 转换为 children）
type ConvertedItem<T> = Omit<T, 'models'> & {
    children?: ConvertedItem<T>[];
};

const providerStore = useProviderStore();
const columns = [
    {
        label: '图标',
        dataIndex: 'avatar',
        width: 200,
    },
    {
        label: '模型',
        dataIndex: 'title',
    },
    {
        label: '描述',
        dataIndex: 'desc',
    },
    {
        label: 'apiKey',
        dataIndex: 'apiKey',
    },
    {
        label: '操作',
        dataIndex: 'action',
    },
];
const data = ref<ConvertedItem<ProviderProps>[]>([]);
// 转换数据：将 models 属性转换为 children 属性，并递归处理嵌套结构
const convertData = <T,>(data: ItemWithModels<T>[]): ConvertedItem<T>[] => {
    // 遍历函数
    const traverse = (arrs: ItemWithModels<T>[]): ConvertedItem<T>[] => {
        return arrs.map((item) => {
            const { models, ...rest } = item;
            const convertedItem: ConvertedItem<T> = {
                ...rest,
                ...(models && models.length > 0 ? { children: traverse(models) } : {}),
            } as ConvertedItem<T>;
            return convertedItem;
        });
    };
    return traverse(data);
};
onMounted(() => {
    data.value = convertData<ProviderProps>(baseProviders);
});
</script>
