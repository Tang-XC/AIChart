import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import { ProviderProps } from '@/providers/type';

import {
    DatabaseManager,
    ProviderType,
    Provider as ProviderSchema,
} from '../indexDB';
import { Providers as baseProviders } from '@/providers/providers';
import { generateRandomString } from '@/utils/tools';

export const useProviderStore = defineStore('provider', () => {
    const providers = ref<ProviderType[]>([]);
    const instance = ref<DatabaseManager | null>(null);
    const models = computed(() => {
        return providers.value.map(item => ({
            label: item.model,
            value: item.id
        }))
    })
    const getModel = (id: string) => {
        const model = providers.value.find(item => item.id === id);
        return model ? model.model : '';
    }
    const getProvidersByUserId = async (
        userId: string
    ): Promise<ProviderType[] | null> => {
        const result = await instance.value.getByFields(ProviderSchema.name, [
            {
                fieldName: 'userId',
                fieldValue: userId,
            },
        ]);
        providers.value = result as ProviderType[];
        return providers.value;
    };
    const getProviderById = async (
        id: string
    ): Promise<ProviderType | null> => {
        const provider: ProviderType = await instance.value.getByField(
            ProviderSchema.name,
            'id',
            id
        );
        return provider || null;
    };
    const addProvider = async (providerParams: ProviderType, callback?: () => void) => {
        const params = {
            id: generateRandomString(6),
            ...providerParams,
        };
        await instance.value.add(ProviderSchema.name, params);
        callback();
    };
    const updateProvider = async (providerParams: ProviderType) => {
        if (!providerParams.id) {
            const existingProvider = await getProviderById(providerParams.id);
            if (!existingProvider) {
                await addProvider(providerParams);
                return;
            }
            await instance.value.update(ProviderSchema.name, providerParams);
            return;
        } else {
            await addProvider(providerParams);
        }
    };
    const updateSameProvidersApiKey = (provider: string, apiKey: string, userId: string) => {
        const sameProviders = providers.value.filter(item => item.provider === provider);
        instance.value.bulkUpdate<ProviderType>(ProviderSchema.name, sameProviders.map(item => ({
            ...item,
            apiKey: apiKey,
        })));
        getProvidersByUserId(userId);
    }
    const init = async (db: DatabaseManager, userId: string) => {
        instance.value = db;
        await getProvidersByUserId(userId);
        // 查询是否存在初始化provider，如果没有则初始化
        baseProviders.forEach((itemP: ProviderProps) => {
            itemP.models.forEach((itemM) => {
                if (
                    providers.value.findIndex(
                        (item) => item.model === itemM
                    ) === -1
                ) {
                    addProvider({
                        userId: userId,
                        avatar: itemP.avatar,
                        provider: itemP.name,
                        model: itemM,
                        apiKey: '',
                        desc: '',
                        baseUrl: itemP.baseUrl,
                    }, () => getProvidersByUserId(userId));
                }
            });
        });
    };
    return {
        providers,
        models,
        init,
        getModel,
        getProviderById,
        getProvidersByUserId,
        addProvider,
        updateProvider,
        updateSameProvidersApiKey,
    };
});
