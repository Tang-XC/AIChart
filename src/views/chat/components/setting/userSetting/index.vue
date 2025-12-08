<template>
    <div class="flex justify-center items-center gap-4 mt-10 h-[208px] relative">
        <div class="avatar" @click="handleClickAvatar">
            <div class="w-16 rounded-full ring ring-4 ring-primary ring-offset-base-100 ring-offset-6 cursor-pointer">
                <img :src="formData.avatar" />
            </div>
        </div>

        <transition name="slide-fade">
            <div class="grid grid-cols-4 gap-8 w-full max-w-md place-items-center absolute left-64 z-10 bg-white border-l-2 "
                v-if="isShowSelector">
                <div v-for="avatar in avatarOptions" :key="avatar"
                    class="avatar cursor-pointer hover:scale-110 transition-transform"
                    @click="handleChangeAvatar(avatar)">
                    <div class="w-12 rounded-full">
                        <img :src="avatar" :alt="`头像${avatar}`" />
                    </div>
                </div>
            </div>
        </transition>
        <div class="">
            <FieldInput label="名称" v-model="formData.nickname" />
            <Button type="primary" class="translate-y-[-1.5px]" @click="handleChangeNickname"
                :disabled="appStore.userInfo.nickname === formData.nickname">
                确定
            </Button>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useAppStore } from '@/store'
import { message } from '@/components/Message'
const appStore = useAppStore();
const isShowSelector = ref(false)
const formData = ref({
    nickname: appStore.userInfo.nickname,
    avatar: appStore.userInfo.avatar
})
const avatarOptions = [
    'https://api.dicebear.com/7.x/avataaars/svg?seed=default',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user2',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user3',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user4',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user5',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user6',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user7',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user8',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user9',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user10',
    'https://api.dicebear.com/7.x/avataaars/svg?seed=user11',
];
const handleClickAvatar = () => {
    isShowSelector.value = !isShowSelector.value
}
const handleChangeAvatar = (val: string) => {
    formData.value.avatar = val;
    appStore.setUserInfo({
        ...appStore.userInfo,
        avatar: formData.value.avatar
    })
    handleClickAvatar()
    message('success', '头像已修改')
}
const handleChangeNickname = () => {
    appStore.setUserInfo({
        ...appStore.userInfo,
        nickname: formData.value.nickname
    })
    message('success', '名称已修改')
}
</script>
<style scoped>
.slide-fade-enter-active {
    transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
    transition: all 0.3s ease-in;
}

.slide-fade-enter-from {
    transform: translateX(40px);
    opacity: 0;
}

.slide-fade-leave-to {
    transform: translateX(40px);
    opacity: 0;
}
</style>