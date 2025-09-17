import { StoreConfig } from "./type";
export const User: StoreConfig = {
    name: "users",
    keyPath: "id",
    indexes: [
        {
            name: "id",
            keyPath: "id",
            unique: true,
        },
        {
            name: "nickname",
            keyPath: "nickname",
            unique: false,
        },
        {
            name: "phone",
            keyPath: "phone",
            unique: true,
        },
        {
            name: "apiKey",
            keyPath: "apiKey",
            unique: true,
        },
        {
            name: "avatar",
            keyPath: "avatar",
            unique: false,
        },
    ],
};
export interface UserType {
    id: string;
    nickname: string;
    phone: string;
    avatar?: string;
}
export interface UserInput {
    nickname: string;
    phone: string;
    avatar?: string;
}
