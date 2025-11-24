<template>
  <div v-if="shouldRender" v-show="isActive">
    <slot />
  </div>
</template>

<script setup
  lang="ts">
  import { computed, getCurrentInstance, inject, onBeforeUnmount, ref, watch } from 'vue';
  import type { TabItemMeta, TabItemProps } from './type';
  import { tabsContextKey } from './type';

  const props = defineProps<TabItemProps>();

  const context = inject(tabsContextKey);

  if (!context) {
    console.warn('[Tabs] TabItem 必须作为 <Tabs> 的子组件使用。');
  }

  const instance = getCurrentInstance();
  const order = instance?.uid ?? 0;

  const meta = computed<TabItemMeta>(() => ({
    key: props.name,
    label: props.label,
    disabled: props.disabled ?? false,
    order,
  }));

  watch(
    meta,
    (value, oldValue) => {
      context?.registerTab(value);
      if (oldValue && oldValue.key !== value.key) {
        context?.unregisterTab(oldValue.key);
      }
    },
    { immediate: true }
  );

  onBeforeUnmount(() => {
    context?.unregisterTab(props.name);
  });

  const isActive = computed(() => context?.activeKey.value === props.name);
  const hasRendered = ref(!props.lazy);

  watch(
    isActive,
    (active) => {
      if (active) {
        hasRendered.value = true;
      }
    },
    { immediate: true }
  );

  const shouldRender = computed(() => !props.lazy || hasRendered.value);
</script>
