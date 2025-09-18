import { StoreConfig } from "./type";
export const Setting: StoreConfig = {
    name: "setting",
    keyPath: "id",
    indexes: [
        {
            name: "id",
            keyPath: "id",
            unique: true,
        },
        {
            name: "userId",
            keyPath: "userId",
            unique: true,
        },
        {
            name: "apiKey",
            keyPath: "apiKey",
            unique: false,
        },
        ,
        {
            name: "model",
            keyPath: "model",
            unique: false,
        },
    ],
};
export interface SettingType {
    id?: string;
    userId: string;
    apiKey: string;
    model: string;
}