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
                                <StepTwo
                                    v-model="userInfo.nickname"
                                    :error="errors.nickname"
                                    @clear-error="clearError('nickname')" />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <StepThree
                                    v-model:selected-avatar="userInfo.avatar"
                                    :avatar-options="avatarOptions"
                                    :alt-text="userInfo.nickname" />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <StepFour
                                    v-model="userInfo.phone"
                                    :error="errors.phone"
                                    @clear-error="clearError('phone')" />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <StepFive
                                    v-model="userInfo.email"
                                    :error="errors.email"
                                    @clear-error="clearError('email')" />
                            </div>
                            <div class="w-full flex-shrink-0 px-2">
                                <CompletionStep :user-info="userInfo" />
                            </div>
                        </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div class="flex justify-between mt-8">
                        <button v-if="currentStep > 1" @click="prevStep" class="btn btn-outline">
                            上一步
                        </button>
                        <div v-else></div>

                        <button
                            v-if="currentStep < totalSteps"
                            @click="nextStep"
                            class="btn btn-primary"
                            :disabled="!canProceed">
                            下一步
                        </button>
                        <button v-else @click="completeSetup" class="btn btn-success">
                            开始使用
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from "vue";
import { useRouter } from "vue-router";
import Progress from "./components/Progress.vue";
import CompletionStep from "./components/steps/completionStep.vue";
import IntroduceStep from "./components/steps/introduceStep.vue";
import StepTwo from "./components/steps/stepTwo.vue";
import StepThree from "./components/steps/stepThree.vue";
import StepFour from "./components/steps/stepFour.vue";
import StepFive from "./components/steps/stepFive.vue";
// 路由
const router = useRouter();

// 响应式数据
const currentStep = ref(1);
const totalSteps = 6;

// 用户信息
const userInfo = reactive({
    nickname: "",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=default",
    phone: "",
    email: "",
});

// 错误信息
const errors = reactive({
    nickname: "",
    phone: "",
    email: "",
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

// 计算属性：是否可以进入下一步
const canProceed = computed(() => {
    switch (currentStep.value) {
        case 1:
            return true; // 介绍步骤可以直接进入下一步
        case 2:
            return userInfo.nickname.trim().length >= 2;
        case 3:
            return true; // 头像选择是可选的
        case 4:
            return validatePhone(userInfo.phone);
        case 5:
            return validateEmail(userInfo.email);
        default:
            return true;
    }
});

// 验证函数
const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
};

const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// 清除错误信息
const clearError = (field: keyof typeof errors) => {
    errors[field] = "";
};

// 验证当前步骤
const validateCurrentStep = (): boolean => {
    switch (currentStep.value) {
        case 1:
            return true; // 介绍步骤不需要验证
        case 2:
            if (!userInfo.nickname.trim()) {
                errors.nickname = "请输入昵称";
                return false;
            }
            if (userInfo.nickname.trim().length < 2) {
                errors.nickname = "昵称至少需要2个字符";
                return false;
            }
            if (userInfo.nickname.trim().length > 20) {
                errors.nickname = "昵称不能超过20个字符";
                return false;
            }
            return true;
        case 4:
            if (!userInfo.phone.trim()) {
                errors.phone = "请输入手机号";
                return false;
            }
            if (!validatePhone(userInfo.phone)) {
                errors.phone = "请输入正确的手机号格式";
                return false;
            }
            return true;
        case 5:
            if (!userInfo.email.trim()) {
                errors.email = "请输入邮箱地址";
                return false;
            }
            if (!validateEmail(userInfo.email)) {
                errors.email = "请输入正确的邮箱格式";
                return false;
            }
            return true;
        default:
            return true;
    }
};

// 下一步
const nextStep = () => {
    if (validateCurrentStep()) {
        if (currentStep.value < totalSteps) {
            currentStep.value++;
        }
    }
};

// 上一步
const prevStep = () => {
    if (currentStep.value > 1) {
        currentStep.value--;
    }
};

// 完成设置
const completeSetup = async () => {
    try {
        // 这里可以调用API保存用户信息
        console.log("用户信息:", userInfo);

        // 模拟保存过程
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // 跳转到主页面
        router.push("/chat");
    } catch (error) {
        console.error("保存用户信息失败:", error);
        // 这里可以显示错误提示
    }
};
</script>
