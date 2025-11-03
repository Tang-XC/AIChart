import { StoreConfig } from './type';
export const Provider: StoreConfig = {
    name: 'provider',
    keyPath: 'id',
    indexes: [
        {
            name: 'id',
            keyPath: 'id',
            unique: true,
        },
        {
            name: 'userId',
            keyPath: 'userId',
            unique: false,
        },
        {
            name: 'avatar',
            keyPath: 'avatar',
            unique: false,
        },
        {
            name: 'provider',
            keyPath: 'provider',
            unique: false,
        },
        {
            name: 'model',
            keyPath: 'model',
            unique: false,
        },
        {
            name: 'apiKey',
            keyPath: 'apiKey',
            unique: false,
        },
        {
            name: 'desc',
            keyPath: 'desc',
            unique: false,
        },
        {
            name: 'baseUrl',
            keyPath: 'baseUrl',
            unique: false,
        }
    ],
};
export interface ProviderType {
    id?: string;
    userId: string;
    avatar: string;
    provider: string;
    model: string;
    apiKey: string;
    desc: string;
    baseUrl: string;
}
