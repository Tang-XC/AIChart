<template>
    <div>
        <div class="flex items-center gap-2">
            <FileInput @change="handleImage">
                <Button :circle="true" effect="ghost">
                    <SvgIcon name="image" />
                </Button>
            </FileInput>
            <Button :circle="true" effect="ghost">
                <SvgIcon name="attachment" />
            </Button>
            <Button :circle="true" effect="ghost" @click="deleteModelOn">
                <SvgIcon name="delete" />
            </Button>
            <SelectInput
                v-model="model"
                width="120px"
                placeholder="选择模型"
                size="sm"
                ghost
                :options="providerStore.models"
                :defaultKey="{
                    label: 'name',
                    value: 'name',
                }"
                @change="handleChange"
            />
        </div>
        <Modal
            v-model="isShowModal"
            title="删除聊天记录"
            content="确定要删除聊天记录吗？"
            width="18rem"
            @confirm="handleDeleteConfirm"
        >
        </Modal>
        <Modal
            v-model="isShowSetting"
            title="设置"
            width="30rem"
            @confirm="handleSettingConfirm"
            @cancel="handleSettingCancel"
        >
            <Message type="warning" content="该模型还未配置apiKey，请配置后再使用" style="margin-bottom: 12px" />
            <FieldInput
                v-model="apiKey"
                label="apiKey"
                placeholder="请输入apiKey"
                style="width: 100%"
                :allowBlank="false"
            />
        </Modal>
    </div>
</template>
<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAppStore, useProviderStore, useChatStore, useSettingStore } from '@/store';

const emits = defineEmits<{
    (e: 'setImage', value: string): void;
}>();
const appStore = useAppStore();
const chatStore = useChatStore();
const providerStore = useProviderStore();
const settingStore = useSettingStore();

const model = ref(settingStore.setting.model);
const apiKey = ref('');
const isShowModal = ref(false);
const isShowSetting = ref(false);
const handleImage = (files: FileList) => {
    const image = files[0];
    const reader = new FileReader();
    reader.readAsDataURL(image);
    reader.onloadend = (val) => {
        emits('setImage', val.target.result as string);
    };
};
const deleteModelOn = () => {
    isShowModal.value = true;
};
const deleteModelOff = () => {
    isShowModal.value = false;
};
const handleDeleteConfirm = () => {
    chatStore.setChat({
        ...chatStore.chat,
        content: [],
    });
    deleteModelOff();
};
const handleChange = async (val: string) => {
    const currentProvider = await providerStore.getProviderById(val);
    if (currentProvider.apiKey === '') {
        isShowSetting.value = true;
        return;
    }
    await settingStore.setSetting({
        ...settingStore.setting,
        model: val,
        apiKey: currentProvider.apiKey,
    });
};
const handleSettingConfirm = async () => {
    const currentProvider = await providerStore.getProviderById(model.value);
    await providerStore.updateSameProvidersApiKey(currentProvider.provider, apiKey.value, appStore.userInfo.id);
    await settingStore.setSetting({
        ...settingStore.setting,
        model: model.value,
        apiKey: apiKey.value,
    });
};
const handleSettingCancel = () => {
    model.value = settingStore.setting.model;
};
</script>
