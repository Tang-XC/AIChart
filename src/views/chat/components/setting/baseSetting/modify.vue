<template>
    <div class="flex flex-col h-[28rem] overflow-hidden">
        <div class="shadow-bottom">
            <Button @click="goBack" effect="ghost" icon="back">
                <SvgIcon name="back" />返回
            </Button>
        </div>
        <div class="px-8 pt-3 pb-6 flex-1 overflow-y-auto">
            <div class="py-4">
                基本信息
            </div>
            <div class="flex flex-col gap-4 mt-4">
                <div class="flex gap-4">
                    <FieldInput label="供应商名称" v-model="formData.title" />
                    <FieldInput label="供应商英文名称" v-model="formData.name" />
                </div>
                <div class="flex gap-4">
                    <FieldInput label="图标" v-model="formData.avatar" />
                    <FieldInput label="baseUrl" v-model="formData.baseUrl" />
                </div>
                <div class="flex gap-4">
                    <FieldInput label="描述" v-model="formData.desc" type="textarea" />
                    <FieldInput label="ApiKey" v-model="formData.apiKey" type="textarea" />
                </div>
            </div>
            <div class="py-4 flex justify-between items-center">
                <div>模型</div>
                <div>
                    <Button effect="ghost" @click="handleAdd">
                        <SvgIcon name="add" />
                    </Button>
                </div>
            </div>
            <div class="flex flex-wrap gap-4 mt-4 mb-4">
                <ModelCard v-for="item in children" :data="item" @remove="handleRemove(item.index)" />
                <div class="w-full text-center font-bold text-neutral-400" v-if="children.length === 0">
                    <SvgIcon name="circle-information" class="mr-2" />暂无模型，点击 + 进行添加
                </div>
            </div>
        </div>
        <div class="pt-3 flex justify-end gap-2 shadow-top">
            <Button effect="ghost" @click="handleCancel">取消</Button>
            <Button type="primary" @click="handleSubmit">确定</Button>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, toRaw } from 'vue';
import { useAppStore, useProviderStore } from '@/store';
import { ProviderType } from '@/indexDB';
import ModelCard from './modelCard.vue';

const appStore = useAppStore();
const providerStore = useProviderStore();
const props = defineProps({
    data: {
        type: Object,
        default: () => ({})
    }
})
const emits = defineEmits(['callback'])
const formData = ref(props.data);
const children = ref([])
const updateIndex = () => {
    let temp = formData.value.children || [];
    temp = temp.map((item: any, index: number) => ({
        ...item,
        index
    }))
    children.value = temp;
}
const goBack = function () {
    emits('callback')
}
const handleAdd = () => {
    const newModel = {
        name: '模型名称',
        desc: '模型描述',
    };
    formData.value.children.push(newModel);
    updateIndex();
}
const handleRemove = (index: number) => {
    formData.value.children = formData.value.children.filter((_: any, i: number) => i !== index);
    updateIndex();
}
const handleCancel = () => {
    goBack();
}
const handleSubmit = async () => {
    const { children, ...rest } = formData.value
    const params = {
        userId: appStore.userInfo.id,
        ...rest,
        models: toRaw(children)
    } as ProviderType
    await providerStore.setProvider(params)
    await providerStore.getProvidersByUserId(appStore.userInfo.id)
    goBack()
}
onMounted(() => {
    updateIndex();
})
</script>
<style scoped>
.shadow-top {
    box-shadow: 0 -24px 24px 0 rgb(255, 255, 255);
    z-index: 9;
}

.shadow-bottom {
    box-shadow: 0 24px 24px 0 rgb(255, 255, 255);
    z-index: 9;
}
</style>
