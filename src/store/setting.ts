import { ref } from "vue";
import { defineStore } from "pinia";
import { SettingType, DatabaseManager, Setting as settingSchema } from "../indexDB";
import { generateRandomString } from "@/utils/tools";

export const useSettingStore = defineStore("setting", () => {
    const setting = ref<SettingType | null>(null);
    const instance = ref<DatabaseManager | null>(null);
    const getSetting = async (userId: string): Promise<SettingType | null> => {
        const settings: SettingType = await instance.value.getByField(settingSchema.name, "userId", userId);
        setting.value = settings || null;
        return setting.value;
    };
    const addSetting = async (settingParams: SettingType): Promise<void> => {
        const params = {
            id: generateRandomString(6),
            ...settingParams
        }
        console.log(instance.value)
        await instance.value.add(settingSchema.name, params);
        setting.value = params
    }
    const setSetting = async (settingParams: SettingType): Promise<void> => {
        if (settingParams.id) {
            const existingSetting = await getSetting(settingParams.id);
            if (!existingSetting) {
                await addSetting(settingParams);
                return;
            }
            await instance.value.update(settingSchema.name, settingParams);
            setting.value = settingParams;
            return;
        } else {
            await addSetting(settingParams);
        }
    };
    const init = async (db: DatabaseManager,userId: string) => {
        instance.value = db
        setting.value = await getSetting(userId);
    };
    return {
        setting,
        init,
        getSetting,
        setSetting,
    };
});
