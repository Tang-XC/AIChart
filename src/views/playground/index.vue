<template>
    <div class="experiment p-4 w-full h-full">
        <Button type="primary" @click="handleClick">测试Message</Button>
    </div>
</template>
<script setup lang="ts">
import { message } from "@/components/Message";
const handleClick = () => {
    message("success", "操作成功");
};
</script>
<style scoped>
.experiment {
    background: url("https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop")
        center/cover no-repeat fixed;
}
</style>
