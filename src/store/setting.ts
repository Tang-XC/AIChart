import { ref } from "vue";
import { defineStore } from "pinia";
import { SettingType, DatabaseManager, Setting as settingSchema } from "../indexDB";
import { useDatabaseStore } from "./database";
import { generateRandomString } from "@/utils/tools";

export const useSettingStore = defineStore("setting", () => {
    const setting = ref<SettingType | null>(null);
    const instance = ref<DatabaseManager | null>(null);
    const databaseStore = useDatabaseStore();
    const init = async () => {
        instance.value = await databaseStore.getInstance();
    };
    const getSetting = async (userId: string): Promise<SettingType | null> => {
        if (!instance.value) {
            await init();
        }
        const settings: SettingType = await instance.value.getByField(settingSchema.name, "userId", userId);
        setting.value = settings || null;
        return setting.value;
    };
    const addSetting = async (settingParams: SettingType): Promise<void> => {
        const params = {
            id: generateRandomString(6),
            ...settingParams
        }
        await instance.value.add(settingSchema.name, params);
        setting.value = params
    }
    const setSetting = async (settingParams: SettingType): Promise<void> => {
        if (!instance.value) {
            await init();
        }
        if (settingParams.id) {
            const existingSetting = await getSetting(settingParams.id);
            if (!existingSetting) {
                await addSetting(settingParams);
                return;
            }
            await instance.value.update(settingSchema.name, settingParams);
            setting.value = settingParams;
        } else {
            await addSetting(settingParams);
        }
    };
    return {
        setting,
        getSetting,
        setSetting,
    };
});
