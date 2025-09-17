<template>
    <div class="flex flex-col">
        <FieldInput class="mb-4" v-model="formData.model" label="模型" />
        <FieldInput v-model="formData.apiKey" label="APIKey" />
    </div>
</template>
<script setup lang="ts">
import { ref } from "vue";
const formData = ref({
    model: "",
    apiKey: "",
});
</script>