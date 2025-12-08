<template>
  <div class="popconfirm relative inline-block">
    <div @click="handleTriggerClick" ref="triggerRef" class="trigger">
      <slot></slot>
    </div>
    <teleport to="body">
      <div v-if="visible" ref="contentRef" class="popconfirm-content w-64 fixed z-999 bg-white rounded shadow-lg p-4"
        :style="{ top: position.top + 'px', left: position.left + 'px' }">
        <div class="popconfirm-title text-base font-medium mb-2 flex items-center">
          <SvgIcon name="circle-warning" :size="18" class="mr-2" :color="'#f59e0b'" />{{ title }}
        </div>
        <div class="popconfirm-body text-sm text-gray-600 mb-4">
          {{ content }}
        </div>
        <div class="popconfirm-footer flex justify-end gap-2">
          <!-- <button @click="handleCancel" class="text-sm px-3 py-1 hover:bg-gray-100">取消</button>
          <button @click="handleConfirm"
            class="text-sm confirm-button text-white px-3 py-1 rounded hover:bg-red-600">确认</button> -->
          <Button effect="ghost" @click="handleCancel">取消</Button>
          <Button type="error">
            <span class="text-white" @click="handleConfirm">确认</span>
          </Button>
        </div>
        <div class="arrow absolute left-2 top-0 w-2 h-2 bg-white rotate-45 transform -translate-y-1"></div>
      </div>
    </teleport>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'

const props = defineProps<{
  title: string;
  content: string;
}>()

const emit = defineEmits(['confirm', 'cancel'])

const visible = ref(false)
const triggerRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const position = ref({ top: 0, left: 0 })

const calculatePosition = () => {
  if (triggerRef.value) {
    const triggerRect = triggerRef.value.getBoundingClientRect()
    const viewportWidth = window.innerWidth
    const contentWidth = 256 // w-64 = 16rem = 256px

    // Calculate position to ensure content stays within viewport
    let left = triggerRect.left + window.scrollX
    let top = triggerRect.bottom + window.scrollY

    // Adjust if content would go beyond right edge
    if (left + contentWidth > viewportWidth) {
      left = Math.max(viewportWidth - contentWidth, 0)
    }

    position.value = { top, left }
  }
}

const handleTriggerClick = () => {
  visible.value = !visible.value
  if (visible.value) {
    calculatePosition()
    nextTick(() => {
      document.addEventListener('click', handleClickOutside)
    })
  }
}

const handleConfirm = () => {
  emit('confirm')
  visible.value = false
}

const handleCancel = () => {
  emit('cancel')
  visible.value = false
}

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as Node
  const triggerEl = triggerRef.value
  const contentEl = contentRef.value

  if (!triggerEl?.contains(target) && !contentEl?.contains(target)) {
    visible.value = false
    document.removeEventListener('click', handleClickOutside)
  }
}

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>