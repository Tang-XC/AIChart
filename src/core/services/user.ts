import { DatabaseManager, User as userSchema, UserType } from "../database";
export class UserService {
    private static instance: UserService;
    private db: DatabaseManager;
    private constructor() {
        this.db = new DatabaseManager({
            name: "AIChatDB",
            version: 1,
            stores: [userSchema],
        });
    }
    static getInstance(): UserService {
        if (!UserService.instance) {
            UserService.instance = new UserService();
        }
        return UserService.instance;
    }
    async init(): Promise<void> {
        await this.db.init();
    }
    async createUser(user: UserType): Promise<UserType | null> {
        // 获取第一条用户，如果不存在就创建，存在就更新
        const existingUser = await this.getUser();
        if (!existingUser) {
            await this.db.add(userSchema.name, user);
            return user;
        }
        await this.db.update(userSchema.name, user);
        return existingUser;
    }

    // 获取第一条用户
    async getUser():Promise<UserType| null>{
        const users: UserType[] = await this.db.getAll(userSchema.name);
        return users[0] || null;
    }
}
