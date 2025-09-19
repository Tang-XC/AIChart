<template>
    <div
        class="min-h-screen flex items-center justify-center p-4 relative transition-all duration-[2000ms] ease-in-out"
        :class="currentStepBackground">
        <div class="w-full max-w-2xl relative z-20 relative">
            <div
                class="absolute right-0 top-0 z-0 pointer-events-none translate-x-[50%] translate-y-[-22%]">
                <div class="relative transform transition-all duration-500 ease-out">
                    <!-- 背景阴影 -->
                    <div
                        class="absolute top-6 left-6 text-[24rem] font-black text-black/3 select-none">
                        {{ currentStep }}
                    </div>
                    <!-- 背景数字 -->
                    <div class="text-[24rem] font-black text-base-content/1 select-none">
                        {{ currentStep }}
                    </div>
                    <!-- 主数字 -->
                    <div
                        class="absolute top-0 left-0 text-[24rem] font-black text-transparent bg-clip-text bg-gradient-to-br from-primary/50 to-secondary/50 select-none transition-all duration-500">
                        {{ currentStep }}
                    </div>
                </div>
            </div>
            <div class="mb-8">
                <div class="flex justify-between items-center mb-4">
                    <h1 class="text-3xl font-bold text-base-content">欢迎使用 AIChat</h1>
                </div>
                <Progress :current-step="currentStep" :total-steps="totalSteps" />
            </div>

            <div class="card bg-base-100 shadow-xl overflow-hidden">
                <div class="card-body p-8 relative">
                    <div class="relative overflow-hidden">
                        <div
                            class="flex transition-transform duration-500 ease-in-out"
                            :style="{ transform: `translateX(-${(currentStep - 1) * 100}%)` }">
                            <div class="w-full flex-shrink-0 px-2">
                                <IntroduceStep />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <StepTwo v-model="userInfo.nickname" />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <StepThree
                                    v-model:selected-avatar="userInfo.avatar"
                                    :avatar-options="avatarOptions"
                                    :alt-text="userInfo.nickname" />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <StepFour v-model="userInfo.phone" />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <StepFive v-model="settingInfo" />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <CompletionStep :user-info="userInfo" />
                            </div>
                        </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div class="flex justify-between mt-8">
                        <Button v-if="currentStep > 1" @click="prevStep" effect="outline"
                            >上一步</Button
                        >
                        <div v-else></div>
                        <Button
                            v-if="currentStep < totalSteps"
                            @click="nextStep"
                            type="primary"
                            :disabled="!canProceed"
                            >下一步</Button
                        >
                        <Button :loading="btnLoading" v-else @click="completeSetup" type="success"
                            >开始使用</Button
                        >
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from "vue";
import { useRouter } from "vue-router";
import { useAppStore,useSettingStore,useOpenAIStore,useDatabaseStore } from "@/store";
import Progress from "./components/Progress.vue";
import CompletionStep from "./components/steps/completionStep.vue";
import IntroduceStep from "./components/steps/introduceStep.vue";
import StepTwo from "./components/steps/stepTwo.vue";
import StepThree from "./components/steps/stepThree.vue";
import StepFour from "./components/steps/stepFour.vue";
import StepFive from "./components/steps/stepFive.vue";
import { validatePhone } from "@/utils/validate";
import { initializeApp } from "@/init";
const router = useRouter();
const appStore = useAppStore();
const settingStore = useSettingStore();
const openAIStore = useOpenAIStore();
const dbStore = useDatabaseStore();
const currentStep = ref(1);
const totalSteps = 6;
const btnLoading = ref(false);
const userInfo = ref({
    nickname: "",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=default",
    phone: "",
});
const settingInfo = ref({
    apiKey: "",
    model: "",
});

// 头像选项
const avatarOptions = [
    "https://api.dicebear.com/7.x/avataaars/svg?seed=default",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user1",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user2",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user3",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user4",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user5",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user6",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user7",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user8",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user9",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user10",
    "https://api.dicebear.com/7.x/avataaars/svg?seed=user11",
];

// 计算属性：当前步骤的背景颜色
const currentStepBackground = computed(() => {
    switch (currentStep.value) {
        case 1:
            return "bg-gradient-to-br from-primary/15 via-primary/10 to-secondary/15"; // 介绍步骤 - 蓝紫渐变
        case 2:
            return "bg-gradient-to-br from-secondary/15 via-secondary/10 to-accent/15"; // 昵称设置 - 紫粉渐变
        case 3:
            return "bg-gradient-to-br from-accent/15 via-accent/10 to-info/15"; // 头像选择 - 粉蓝渐变
        case 4:
            return "bg-gradient-to-br from-info/15 via-info/10 to-success/15"; // 手机号设置 - 蓝绿渐变
        case 5:
            return "bg-gradient-to-br from-success/15 via-success/10 to-warning/15"; // 邮箱设置 - 绿黄渐变
        case 6:
            return "bg-gradient-to-br from-warning/15 via-warning/10 to-primary/15"; // 完成步骤 - 黄蓝渐变
        default:
            return "bg-gradient-to-br from-primary/10 to-secondary/10";
    }
});

const canProceed = computed(() => {
    switch (currentStep.value) {
        case 1:
            return true;
        case 2:
            return userInfo.value.nickname.trim().length >= 2;
        case 3:
            return true;
        case 4:
            return validatePhone(userInfo.value.phone);
        case 5:
            return true;
        default:
            return true;
    }
});

const nextStep = () => {
    if (currentStep.value < totalSteps) {
        currentStep.value++;
    }
};

const prevStep = () => {
    if (currentStep.value > 1) {
        currentStep.value--;
    }
};

const completeSetup = async () => {
    try {
        btnLoading.value = true;
        await appStore.setUserInfo({
            nickname: userInfo.value.nickname,
            phone: userInfo.value.phone,
            avatar: userInfo.value.avatar,
        });
        await initializeApp();
        await settingStore.setSetting({
            apiKey: settingInfo.value.apiKey,
            model: settingInfo.value.model,
            userId: appStore.userInfo.id,
        });
        await openAIStore.init(dbStore.instance, settingStore.setting);
        router.push("/chat");
    } catch (error) {
        console.error(error);
    } finally {
        btnLoading.value = false;
    }
};
</script>
