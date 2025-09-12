import { StoreConfig } from "../types/database";
export const User:StoreConfig = {
    name: 'users',
    keyPath: 'id',
    indexes: [
        {
            name:'nickname',
            keyPath: 'nickname',
            unique: false
        },
        {
            name:'phone',
            keyPath: 'phone',
            unique: true
        },
        {
            name:'email',
            keyPath: 'email',
            unique: true
        },
        {
            name:'avatar',
            keyPath: 'avatar',
            unique: false
        }
    ]
}
export interface UserType {
    id: string;
    nickname: string;
    phone: string;
    email: string;
    avatar?: string;
}
export interface UserInput {
    nickname: string;
    phone: string;
    email: string;
    avatar?: string;
}