import { createRouter, createWebHistory } from "vue-router";
import { defineAsyncComponent } from "vue";
import loading from "@/views/loading.vue";
import { useAppStore } from "@/store/app";

const lazyLoad = (loader: any) => {
    return defineAsyncComponent({
        loader,
        loadingComponent: loading, // 加载中显示的组件
        delay: 200,
        errorComponent: () => import("@/views/error.vue"), // 可选：加载失败提示
        timeout: 5000,
    });
};
const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            component: lazyLoad(() => import("@/layout/index.vue")),
            redirect: "/chat",
            children: [
                {
                    path: "chat",
                    name: "Chat",
                    component: lazyLoad(() => import("@/views/chat/index.vue")),
                    meta: {
                        title: "聊天",
                    },
                },
                {
                    path: "task",
                    name: "Task",
                    component: lazyLoad(() => import("@/views/task/index.vue")),
                    meta: {
                        title: "任务",
                    },
                },
                {
                    path: "playground",
                    name: "Playground",
                    component: lazyLoad(() => import("@/views/playground/index.vue")),
                    meta: {
                        title: "实验",
                    },
                },
            ],
        },
        {
            path: "/tutorial",
            name: "Tutorial",
            component: lazyLoad(() => import("@/views/tutorial/index.vue")),
            meta: {
                title: "开始",
            },
        },
    ],
});
router.beforeEach(async (to, from, next) => {
    try {
        const appStore = useAppStore();
        const user = await appStore.getUserInfo();

        if (!user && to.path !== "/tutorial") {
            next("/tutorial");
        } else {
            next();
        }
    } catch (error) {
        console.error("Router guard error:", error);
        next();
    }
});

export default router;
