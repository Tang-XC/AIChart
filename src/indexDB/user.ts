import { StoreConfig } from './type';
export const User: StoreConfig = {
    name: 'users',
    keyPath: 'id',
    indexes: [
        {
            name: 'id',
            keyPath: 'id',
            unique: true,
        },
        {
            name: 'nickname',
            keyPath: 'nickname',
            unique: false,
        },
        {
            name: 'avatar',
            keyPath: 'avatar',
            unique: false,
        },
    ],
};
export interface UserType {
    id?: string;
    nickname: string;
    avatar?: string;
}
