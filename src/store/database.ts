import { defineStore } from 'pinia';
import { ref } from 'vue';
import {
    DatabaseManager,
    User as userSchema,
    Chat as chatSchema,
    Setting as settingSchema,
    Provider as providerSchema,
} from '../indexDB';

export const useDatabaseStore = defineStore('database', () => {
    const instance = ref<DatabaseManager>(null);
    const isInitialized = ref(false);
    const init = async (): Promise<DatabaseManager> => {
        if (!instance.value || !isInitialized.value) {
            instance.value = new DatabaseManager({
                name: 'AIChatDB',
                version: 1,
                stores: [userSchema, chatSchema, settingSchema, providerSchema],
            });
            await instance.value.init();
            isInitialized.value = true;
        }
        return instance.value;
    };

    const getInstance = async () => {
        if (!instance.value) {
            return await init();
        }
        return instance.value;
    };

    return {
        instance,
        isInitialized,
        init,
        getInstance,
    };
});
