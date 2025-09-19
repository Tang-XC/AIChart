import { ref } from "vue";
import { defineStore } from "pinia";
import { UserType, DatabaseManager, User as userSchema } from "../indexDB";
import { generateRandomString } from "@/utils/tools";
export const useAppStore = defineStore("app", () => {
    const userInfo = ref<UserType | null>(null);
    const instance = ref<DatabaseManager | null>(null);
    const getUserInfo = async (): Promise<UserType | null> => {
        const users: UserType[] = await instance.value.getAll(userSchema.name);
        userInfo.value = users[0] || null;
        return userInfo.value;
    };
    const setUserInfo = async (user: UserType):Promise<void> => {
        const existingUser = await getUserInfo();
        if (existingUser) {
            await instance.value.update(userSchema.name, {
                id:existingUser.id,
                ...user
            });
            userInfo.value = user;
        } else {
            const userParams = { ...user, id: generateRandomString(6) };
            await instance.value.add(userSchema.name, userParams);
            userInfo.value = userParams;
        }
    };
    const init = async (db: DatabaseManager) => {
        instance.value = db
        userInfo.value = await getUserInfo();
    };
    return {
        userInfo,
        init,
        getUserInfo,
        setUserInfo,
    };
});
