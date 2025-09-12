import { ref } from 'vue';
import { defineStore } from 'pinia';
import { UserType, UserInput } from '../core/database/user';
import { UserService } from "@/core/services";
import { generateRandomString } from '@/utils/tools';
const userInstance = ref<UserService | null>(null)
async function init(){
    try {
        userInstance.value = UserService.getInstance();
        await userInstance.value.init();
    }catch(error){
        console.error('Failed to initialize application:',error);
    }
}
export const useAppStore = defineStore('app', ()=>{
    const userInfo = ref<UserType | null>(null)
    
    const getUserInfo = async ():Promise<UserType | null>=>{
        if (!userInstance.value) {
            await init();
        }
        const user = await userInstance.value!.getUser();
        userInfo.value = user;
        return userInfo.value;
    }
    
    const setUserInfo = async (user: UserInput)=>{
        if (!userInstance.value) {
            await init();
        }
        await userInstance.value!.createUser({
            ...user,
            id: generateRandomString(6)
        });
    }
    
    return {
        userInfo,
        getUserInfo,
        setUserInfo
    }
})