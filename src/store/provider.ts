import { computed, ref, toRaw } from 'vue';
import { defineStore } from 'pinia';

import { DatabaseManager, ProviderType, Provider as ProviderSchema } from '../indexDB';
import { Providers as baseProviders } from '@/providers/providers';
import { generateRandomString } from '@/utils/tools';
import { ProviderModel } from '@/providers/type';

export const useProviderStore = defineStore('provider', () => {
    const providers = ref<ProviderType[]>([]);
    const instance = ref<DatabaseManager | null>(null);
    const models = computed(() => {
        let allModels: ProviderModel[] = [];
        providers.value.forEach((provider) => {
            allModels = allModels.concat(provider.models.map((model) => ({ ...model, apiKey: provider.apiKey })));
        });
        return allModels;
    });
    const getProvidersByUserId = async (userId: string): Promise<ProviderType[] | null> => {
        const result = await instance.value.getByFields(ProviderSchema.name, [
            {
                fieldName: 'userId',
                fieldValue: userId,
            },
        ]);
        providers.value = result as ProviderType[];
        console.log('providers.value', providers.value)
        return providers.value;
    };
    const getProviderById = async (id: string): Promise<ProviderType | null> => {
        console.log('getProviderById', id);
        const result = await instance.value.getByField(ProviderSchema.name, 'id', id);
        return (result as ProviderType) || null;
    };
    const getProviderByModel = (modelName: string): ProviderType | null => {
        let currentProvider = null;
        let allProviders = toRaw(providers.value);
        allProviders.forEach((provider) => {
            provider.models.forEach((model) => {
                if (model.name === modelName) {
                    currentProvider = provider;
                }
            });
        });
        return currentProvider;
    };
    const addProvider = async (providerParams: ProviderType, callback?: () => void) => {
        const params = {
            id: generateRandomString(6),
            ...providerParams,
        };
        await instance.value.add(ProviderSchema.name, params);
        if (callback) { callback() }
    };
    const setProvider = async (providerParams: ProviderType) => {
        if (providerParams.id) {
            const existingProvider = await getProviderById(providerParams.id);
            if (!existingProvider) {
                await addProvider(providerParams);
                return;
            }
            await instance.value.update(ProviderSchema.name, {
                ...existingProvider,
                ...providerParams,
            });
            return providerParams.id;
        } else {
            console.log("到添加了")
            return await addProvider(providerParams);
        }
    };
    const deleteProvider = async (id: string) => {
        await instance.value.delete(ProviderSchema.name, id);
    };
    interface updateApiKeyParams {
        name: string;
        apiKey: string;
    }
    const updateApiKey = async (params: updateApiKeyParams) => {
        let currentProvider = null;
        let allProviders = toRaw(providers.value);
        allProviders.forEach((provider) => {
            provider.models.forEach((model) => {
                if (model.name === params.name) {
                    currentProvider = provider;
                    currentProvider.apiKey = params.apiKey;
                }
            });
        });
        if (currentProvider) {
            await setProvider(currentProvider);
        }
    };
    const init = async (db: DatabaseManager, userId: string) => {
        instance.value = db;
        await getProvidersByUserId(userId);
        if (providers.value.length === 0) {
            baseProviders.forEach((item) => {
                addProvider(
                    {
                        ...item,
                        userId: userId,
                        apiKey: '',
                    },
                    () => getProvidersByUserId(userId)
                );
            });
        }
    };


    return {
        providers,
        models,
        init,
        addProvider,
        updateApiKey,
        setProvider,
        getProviderByModel,
        getProvidersByUserId,
        deleteProvider
    };
});
