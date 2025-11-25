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
            name: 'name',
            keyPath: 'name',
            unique: false,
        },
        {
            name: 'title',
            keyPath: 'title',
            unique: false,
        },
        {
            name: 'desc',
            keyPath: 'desc',
            unique: false,
        },
        {
            name: 'models',
            keyPath: 'models',
            unique: false,
        },
        {
            name: 'avatar',
            keyPath: 'avatar',
            unique: false,
        },
        {
            name: 'baseUrl',
            keyPath: 'baseUrl',
            unique: false,
        },
        {
            name: 'apiKey',
            keyPath: 'apiKey',
            unique: false,
        },
    ],
};
export interface ProviderModel {
    name: string;
    desc: string;
    apiKey?: string;
}
export interface ProviderType {
    id?: string;
    userId: string;
    name: string;
    title: string;
    desc: string;
    models: ProviderModel[];
    avatar: string;
    baseUrl: string;
    apiKey: string;
}
