<template>
  <div class="w-full h-full">
    <div role="tablist" :class="classes">
      <a v-for="tab in sortedTabs" :key="tab.key" role="tab" :class="{
        'tab-active': tab.key === activeKey,
        'tab-disabled': tab.disabled,
        'tab': true
      }" @click="handleNavClick(tab)">
        <span>{{ tab.label }}</span>
      </a>
    </div>
    <div class="mt-3">
      <slot />
    </div>
  </div>
</template>

<script setup
  lang="ts">
  import { computed, provide, ref, watch } from 'vue';
  import type { TabItemMeta, TabKey, TabsContext, TabsProps } from './type';
  import { tabsContextKey } from './type';

  const props = withDefaults(defineProps<TabsProps>(), {
    type: 'border',
  });

  const emit = defineEmits<{
    (e: 'update:modelValue', value: TabKey): void;
    (e: 'change', value: TabKey): void;
  }>();

  const registry = ref<TabItemMeta[]>([]);
  const activeKey = ref<TabKey | null>(props.modelValue ?? props.defaultKey ?? null);
  const commitActive = (key: TabKey, options?: { silent?: boolean }) => {
    emit('update:modelValue', key);
    if (!options?.silent) {
      emit('change', key);
    }
  };


  const classes = computed(() => {
    const classes = ['tabs'];
    if (props.type) classes.push(`tabs-${props.type}`);
    return classes.join(' ')
  });
  const sortedTabs = computed(() =>
    [...registry.value].sort((a, b) => a.order - b.order)
  );

  const ensureActiveTab = () => {
    const list = sortedTabs.value;
    if (!list.length) {
      return;
    }
    const currentExists = list.some((tab) => tab.key === activeKey.value);
    if (!currentExists) {
      const firstEnabled = list.find((tab) => !tab.disabled);
      if (firstEnabled) {
        commitActive(firstEnabled.key, { silent: true });
      }
    }
  };

  const registerTab = (meta: TabItemMeta) => {
    const idx = registry.value.findIndex((tab) => tab.key === meta.key);
    if (idx > -1) {
      registry.value[idx] = meta;
    } else {
      registry.value.push(meta);
    }
    ensureActiveTab();
  };

  const unregisterTab = (key: TabKey) => {
    registry.value = registry.value.filter((tab) => tab.key !== key);
    if (activeKey.value === key) {
      ensureActiveTab();
    }
  };

  const switchTab = (key: TabKey) => {
    const target = registry.value.find((tab) => tab.key === key);
    if (!target || target.disabled || target.key === activeKey.value) {
      return;
    }
    commitActive(target.key);
  };

  const handleNavClick = (tab: TabItemMeta) => {
    switchTab(tab.key);
  };

  const context: TabsContext = {
    activeKey,
    registerTab,
    unregisterTab,
    switchTab,
  };

  provide(tabsContextKey, context);



  watch(
    () => props.modelValue,
    (value) => {
      if (value !== undefined) {
        activeKey.value = value;
      }
    }
  );
  watch(sortedTabs, ensureActiveTab, { immediate: true });
</script>
