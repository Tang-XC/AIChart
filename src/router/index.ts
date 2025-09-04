import { createRouter, createWebHistory } from "vue-router";
import Layout from "../layout/index.vue";
import Chat from "../views/chat/index.vue";
import Task from "../views/task/index.vue";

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
                        title: "聊天"
                    }
                },
                {
                    path: "task",
                    name: "Task", 
                    component: Task,
                    meta: {
                        title: "任务"
                    }
                }
            ]
        }
    ],
});

export default router;
