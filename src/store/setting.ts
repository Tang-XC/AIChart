import { ref } from 'vue';
import { defineStore } from 'pinia';
import {
    SettingType,
    DatabaseManager,
    Setting as settingSchema,
} from '../indexDB';
import { generateRandomString } from '@/utils/tools';

export const useSettingStore = defineStore('setting', () => {
    const setting = ref<SettingType | null>(null);
    const instance = ref<DatabaseManager | null>(null);
    const getSettingByUserId = async (
        userId: string
    ): Promise<SettingType | null> => {
        const result: SettingType = await instance.value.getByField(
            settingSchema.name,
            'userId',
            userId
        );
        setting.value = result || null;
        return setting.value;
    };
    const getSettingById = async (id: string): Promise<SettingType | null> => {
        const result: SettingType = await instance.value.getByField(
            settingSchema.name,
            'id',
            id
        );
        setting.value = result || null;
        return result || null;
    };
    const addSetting = async (settingParams: SettingType): Promise<string> => {
        const params = {
            id: generateRandomString(6),
            ...settingParams,
        };
        await instance.value.add(settingSchema.name, params);
        setting.value = params;
        return params.id;
    };
    const setSetting = async (settingParams: SettingType): Promise<string> => {
        if (settingParams.id) {
            const existingSetting = await getSettingById(settingParams.id);
            if (!existingSetting) {
                await addSetting(settingParams);
                return;
            }
            await instance.value.update(settingSchema.name, {
                ...existingSetting,
                ...settingParams
            });
            setting.value = settingParams;
            return settingParams.id;
        } else {
            return await addSetting(settingParams);
        }

    };
    const init = async (db: DatabaseManager, userId: string) => {
        instance.value = db;
        await getSettingByUserId(userId);
    };
    return {
        setting,
        init,
        getSettingByUserId,
        getSettingById,
        setSetting,
    };
});
