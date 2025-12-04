<template>
  <div class="card w-88 bg-base-100 card-sm shadow-sm">
    <div class="card-body">
      <h2 class="card-title mb-2" v-if="!isEditTitle">{{ formData.name }}
        <SvgIcon class="cursor-pointer" name="edit" @click="handleEditTitle" />
      </h2>
      <FieldInput ref="titleInputRef" v-else v-model="formData.name" @blur="handleEditTitleOk" size="sm" />
      <FieldInput type="textarea" v-model="formData.desc" />
      <div class="justify-end card-actions">
        <Button effect="ghost" @click="handleRemove">
          <SvgIcon name="delete" :size="16" />
        </Button>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { nextTick, ref } from 'vue'
const titleInputRef = ref(null)
const isEditTitle = ref(false);
const props = defineProps({
  data: {
    type: Object,
    default: () => ({})
  }
})
const emits = defineEmits(['remove'])
const formData = ref(props.data)
const handleEditTitle = () => {
  isEditTitle.value = true;
  nextTick(() => {
    titleInputRef.value.focus()
  })
}
const handleEditTitleOk = () => {
  isEditTitle.value = false
}
const handleRemove = () => {
  emits('remove')
}
</script>
