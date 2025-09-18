import { ref } from "vue";
import { defineStore } from "pinia";
import { UserType, DatabaseManager, User as userSchema } from "../indexDB";
import { generateRandomString } from "@/utils/tools";
import { useDatabaseStore } from "./database";
export const useAppStore = defineStore("app", () => {
    const userInfo = ref<UserType | null>(null);
    const instance = ref<DatabaseManager | null>(null);
    const databaseStore = useDatabaseStore();
    const init = async () => {
        instance.value = await databaseStore.getInstance();
    };
    const getUserInfo = async (): Promise<UserType | null> => {
        if (!instance.value) {
            await init();
        }
        const users: UserType[] = await instance.value.getAll(userSchema.name);
        userInfo.value = users[0] || null;
        return userInfo.value;
    };
    const setUserInfo = async (user: UserType):Promise<void> => {
        if (!instance.value) {
            await init();
        }
        const existingUser = await getUserInfo();
        if (existingUser) {
            await instance.value.update(userSchema.name, user);
            userInfo.value = user;
        } else {
            const userParams = { ...user, id: generateRandomString(6) };
            await instance.value.add(userSchema.name, userParams);
            userInfo.value = userParams;
        }
    };
    return {
        userInfo,
        init,
        getUserInfo,
        setUserInfo,
    };
});
