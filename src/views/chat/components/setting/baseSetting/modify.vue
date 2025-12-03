<template>
    <div class="flex flex-col h-[28rem] overflow-hidden">
        <div class="shadow-bottom">
            <Button @click="goBack" effect="ghost" icon="back">
                <SvgIcon name="back" />返回
            </Button>
        </div>
        <div class="px-8 pt-3 pb-6 flex-1 overflow-y-auto">
            <div class="py-2">
                基本信息
            </div>
            <div class="flex flex-col gap-4 mt-4">
                <div class="flex gap-4">
                    <FieldInput label="供应商名称" v-model="formData.title" />
                    <FieldInput label="供应商英文名称" v-model="formData.name" />
                </div>
                <div class="flex gap-4">
                    <FieldInput label="描述" v-model="formData.desc" />
                    <FieldInput label="baseUrl" v-model="formData.baseUrl" />
                </div>

                <FieldInput label="图标" v-model="formData.avatar" />
            </div>
            <div class="py-2">
                models
            </div>
            <div class="flex flex-col gap-4 mt-4">
                <div class="flex gap-4 items-end">
                    <FieldInput label="模型名称" v-model="formData.title" />
                    <FieldInput label="描述" v-model="formData.name" />
                    <Button effect="ghost">
                        <SvgIcon name="add" />新增
                    </Button>
                </div>
            </div>
        </div>
        <div class="pt-3 flex justify-end gap-2 shadow-top">
            <Button effect="ghost">取消</Button>
            <Button type="primary">确定</Button>
        </div>
    </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const formData = ref({
    name: '',
    title: '',
    desc: '',
    baseUrl: '',
    avatar: '',
});
const emits = defineEmits(['callback'])
const goBack = function () {
    emits('callback')
}
const handleSubmit = async () => {
    console.log(formData.value)
    goBack()
}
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