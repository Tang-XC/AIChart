import { ref } from "vue";
import { defineStore } from "pinia";
import { UserType, UserInput, DatabaseManager, User as userSchema } from "../indexDB";
import { generateRandomString } from "@/utils/tools";
export const useAppStore = defineStore("app", () => {
    const userInfo = ref<UserType | null>(null);
    const instance = ref<DatabaseManager | null>(null);
    const init = async ()=>{
        instance.value = new DatabaseManager({
            name: "AIChatDB",
            version: 1,
            stores: [userSchema],
        })
        await instance.value.init();
    }
    const getUserInfo = async (): Promise<UserType | null> => {
        if (!instance.value) {
            await init();
        }
        const users: UserType[] = await instance.value.getAll(userSchema.name);
        userInfo.value = users[0] || null;
        return userInfo.value;
    };
    const setUserInfo = async (user: UserInput) => {
        const existingUser = await getUserInfo();
        const userParams = {...user,id:generateRandomString(6)}
        if (!existingUser) {
            await instance.value.add(userSchema.name, userParams);
            return userParams;
        }
        await instance.value.update(userSchema.name, userParams);
        return existingUser;
    };
    return {
        userInfo,
        init,
        getUserInfo,
        setUserInfo,
    };
});


