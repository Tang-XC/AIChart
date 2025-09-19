import { createRouter, createWebHistory } from "vue-router";
import Layout from "@/layout/index.vue";
import Tutorial from "@/views/tutorial/index.vue";
import Chat from "@/views/chat/index.vue";
import Task from "@/views/task/index.vue";
import { useAppStore } from "@/store/app";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            component: Layout,
            redirect: "/chat",
            children: [
                {
                    path: "chat",
                    name: "Chat",
                    component: Chat,
                    meta: {
                        title: "聊天",
                    },
                },
                {
                    path: "task",
                    name: "Task",
                    component: Task,
                    meta: {
                        title: "任务",
                    },
                },
            ],
        },
        {
            path: "/tutorial",
            name: "Tutorial",
            component: Tutorial,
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
        console.error('Router guard error:', error);
        next();
    }
});

export default router;
