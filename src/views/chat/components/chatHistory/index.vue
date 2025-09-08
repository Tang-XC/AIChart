<template>
    <div>
        <ul class="list bg-base-100 rounded-box shadow-md">
            <li class="p-4 pb-2 text-xs opacity-60 tracking-wide">历史讨论</li>
            <li class="list-row" v-for="item in historyList" :key="item.key">
                <div class="list-col-grow truncate">
                    <div class="text-nowrap truncate">{{ item.title }}</div>
                    <div class="text-xs uppercase font-semibold opacity-60 truncate">{{ item.ans }}</div>
                </div>
                <button class="btn btn-square btn-ghost w-auto h-auto">
                    <SvgIcon name="more"/>
                </button>
            </li>
        </ul>
    </div>
</template>
<script setup>
import { ref } from "vue";
const historyList = ref([{
    title:"地球自转一圈需要多久",
    ans:"1天，23小时，56分钟，4秒",
    time:"2025-01-01 12:00:00",
    key:"1"
},{
    title:"太阳距离地球有多远",
    ans:"150000000公里",
    time:"2025-01-01 12:00:00",
    key:"2"
},{
    title:"地球的直径有多大",
    ans:"12742公里",
    time:"2025-01-01 12:00:00",
    key:"3"
}]);

</script>
<style scoped>
</style>