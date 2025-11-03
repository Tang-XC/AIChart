import { DatabaseConfig, FieldConfigs } from './type';
export class DatabaseManager {
    public dbName: string;
    public version: number;
    public db: IDBDatabase | null = null;
    public config: DatabaseConfig;
    constructor(config: DatabaseConfig) {
        this.config = config;
        this.dbName = config.name;
        this.version = config.version;
    }
    // 初始化数据库
    async init(): Promise<void> {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.version);
            // 失败的回调
            request.onerror = () => reject(request.error);
            // 成功的回调
            request.onsuccess = () => {
                this.db = request.result;
                resolve();
            };
            // 数据库升级
            request.onupgradeneeded = (evt) => {
                const db = (evt.target as IDBOpenDBRequest).result;
                this.createStores(db);
            };
        });
    }
    // 创建存储对象
    public createStores(db: IDBDatabase): void {
        this.config.stores.forEach((storeConfig) => {
            // 如果数据库中不存在该存储对象，则创建
            if (!db.objectStoreNames.contains(storeConfig.name)) {
                // 创建存储对象
                const store = db.createObjectStore(storeConfig.name, {
                    keyPath: storeConfig.keyPath,
                    autoIncrement: storeConfig.autoIncrement,
                });
                storeConfig.indexes?.forEach((indexConfig) => {
                    // 创建索引
                    store.createIndex(indexConfig.name, indexConfig.keyPath, {
                        unique: indexConfig.unique,
                    });
                });
            }
        });
    }
    // 通用数据操作方法
    public async withTransaction<T>(
        storeName: string,
        mode: IDBTransactionMode, // 事务模式
        operation: (store: IDBObjectStore) => IDBRequest<T>
    ): Promise<T> {
        if (!this.db) {
            throw new Error('Database not initialized');
        }
        return new Promise((resolve, reject) => {
            // 创建事务,参数1:存储对象,参数2:事务模式
            const transaction = this.db!.transaction([storeName], mode);

            // 获取存储对象
            const store = transaction.objectStore(storeName);
            const request = operation(store);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async add<T>(storeName: string, data: T): Promise<void> {
        await this.withTransaction(storeName, 'readwrite', (store) =>
            store.add(data)
        );
    }
    async get<T>(storeName: string, key: IDBValidKey): Promise<T | undefined> {
        return await this.withTransaction(storeName, 'readonly', (store) =>
            store.get(key)
        );
    }
    async getByField<T>(
        storeName: string,
        fieldName: string,
        fieldValue: any
    ): Promise<T | undefined> {
        return await this.withTransaction(storeName, 'readonly', (store) => {
            const index = store.index(fieldName);
            return index.get(fieldValue);
        });
    }
    async getByFields<T extends Record<string, any>>(
        storeName: string,
        fields: FieldConfigs
    ): Promise<T[] | undefined> {
        const allData = await this.getAll<T>(storeName);
        return allData.filter((item) =>
            fields.every((field) => item[field.fieldName] === field.fieldValue)
        );
    }
    async update<T>(storeName: string, data: T): Promise<void> {
        console.log('storeName', storeName)
        console.log('data', data)
        await this.withTransaction(storeName, 'readwrite', (store) =>
            store.put(data)
        );
    }
    async bulkUpdate<T>(storeName: string, dataList: T[]): Promise<void> {
        dataList.forEach(async (data) => {
            await this.withTransaction(storeName, 'readwrite', (store) =>
                store.put(data)
            );
        })
    }
    async delete(storeName: string, key: IDBValidKey): Promise<void> {
        await this.withTransaction(storeName, 'readwrite', (store) =>
            store.delete(key)
        );
    }
    async getAll<T extends Record<string, any>>(
        storeName: string,
        key?: string
    ): Promise<T[]> {
        const results = await this.withTransaction(
            storeName,
            'readonly',
            (store) => store.getAll()
        );
        // 如果有key，则按照key排序
        if (key) {
            return results.sort(
                (a: T, b: T) =>
                    new Date(a[key]).getTime() - new Date(b[key]).getTime()
            );
        }
        return results;
    }
    async getByIndex<T>(
        storeName: string,
        indexName: string,
        key: IDBValidKey
    ): Promise<T | undefined> {
        if (!this.db) {
            throw new Error('Database not initialized');
        }
        return new Promise((resolve, reject) => {
            // 创建事务
            const transaction = this.db!.transaction([storeName], 'readonly');
            const store = transaction.objectStore(storeName);
            // 获取索引
            const index = store.index(indexName);
            const request = index.get(key);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
}
