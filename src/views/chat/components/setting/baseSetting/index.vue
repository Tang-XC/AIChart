<template>
    <div class="flex flex-col gap-4 items-center">
        <SelectInput
            v-model="formData.model"
            label="模型"
            :options="MODEL_OPTIONS"
            placeholder="请选择模型"
            :allowBlank="false"
            @change="handleModelChange" />
        <FieldInput
            v-model="formData.apiKey"
            type="text"
            placeholder="请输入apiKey"
            label="APIKey"
            :allowBlank="false"
            @blur="handleApiKeyChange" />
    </div>
</template>
<script setup lang="ts">
import { onMounted, ref } from "vue";
import { MODEL_OPTIONS } from "@/constants";
import { useAppStore } from "@/store";
import { useSettingStore } from "@/store";
import { message } from "@/components/Message";
const settingStore = useSettingStore();
const appStore = useAppStore();
const formData = ref({
    model: "",
    apiKey: "",
});
const getData = async () => {
    const data = await settingStore.getSettingByUserId(appStore.userInfo.id);
    formData.value.model = data.model;
    formData.value.apiKey = data.apiKey;
};
const handleModelChange = (value: string) => {
    settingStore.setSetting({
        ...settingStore.setting,
        model: value,
    });
    message("success", "模型更改成功");
};
const handleApiKeyChange = (value: string) => {
    settingStore.setSetting({
        ...settingStore.setting,
        apiKey: value,
    });
    message("success", "APIKey更改成功");
};
onMounted(() => {
    getData();
});
</script>
