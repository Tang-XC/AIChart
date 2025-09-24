// 数据库相关类型
export interface DatabaseConfig {
    name: string;
    version: number;
    stores: StoreConfig[];
}

export interface StoreConfig {
    name: string;
    keyPath: string;
    autoIncrement?: boolean;
    indexes?: IndexConfig[];
}

export interface IndexConfig {
    name: string;
    keyPath: string | string[];
    unique?: boolean;
}

export interface Migration {
    version: number;
    up: (db: IDBDatabase) => void;
    down: (db: IDBDatabase) => void;
}
export interface FieldConfig {
    fieldName: string;
    fieldValue: any;
}
export type FieldConfigs = FieldConfig[];