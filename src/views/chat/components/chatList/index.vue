<template>
    <div ref="_ref">
        <div class="mb-4" v-for="(item, index) in handledData" :key="index">
            <div :class="['chat', item.role !== 'user' ? 'chat-start' : 'chat-end']">
                <div class="chat-image avatar">
                    <div class="w-10 rounded-full">
                        <img
                            :src="appStore.userInfo.avatar"
                            v-if="item.role === 'user' && appStore.userInfo.avatar" />
                        <SvgIcon class="!w-full !h-full" name="avatar" v-else />
                    </div>
                </div>
                <div class="chat-header">
                    {{ getName(item.role) }}
                    <time class="text-xs opacity-50" v-if="item.time">{{ item.time }}</time>
                </div>
                <div class="chat-bubble">
                    
                    <div class="max-w-[20rem]" v-if="/^data:[a-zA-Z\/\+\.]+;base64,[a-zA-Z0-9\+\/=]+$/.test(item.content as string)">
                        <img class="w-full h-full" :src="item.content as string"/>
                    </div>
                    <div class="prose" v-html="md.render(item.content as string)" v-else></div>
                </div>
            </div>
        </div>
        <div v-if="isLoading" :class="['chat', 'chat-start']">
            <div class="chat-image avatar">
                <div class="w-10 rounded-full">
                    <SvgIcon class="!w-full !h-full" name="avatar" />
                </div>
            </div>
            <div class="chat-header">
                AI助手
            </div>
            <div class="chat-bubble mr-4">
                <div class="prose" v-html="md.render(currentAns as string)"></div>
                <span class="loading loading-bars loading-sm bg-gray-500 ml-2"></span>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { ChatListProps } from "../../type";
import { useAppStore } from "@/store";
import markdownit from "markdown-it";
import { computed, ref } from "vue";
import { chatListType } from "@/indexDB";
export interface ChatListRef {
    ref: HTMLElement | null;
}
const md = markdownit();
const props = withDefaults(defineProps<ChatListProps>(), {
    data: () => [],
    isLoading: false,
    currentAns: "",
});
const _ref = ref<HTMLElement | null>(null);

const appStore = useAppStore();
const handledData = computed(()=>{
    let result:chatListType = [];
    props.data.forEach(item=>{
        if(typeof item.content === 'object'){
            item.content.forEach(it=>{
                result.push({
                    ...item,
                    content:it[it.type]
                })
            })
        } else {
            result.push(item)
        }
    })
    return result
})
const getName = (role: string) => {
    return role === "user" ? appStore.userInfo.nickname : "AI助手";
};
defineExpose({
    ref: _ref,
})
</script>
