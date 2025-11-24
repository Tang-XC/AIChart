import type { InjectionKey, Ref } from 'vue';

export type TabKey = string | number;

export interface TabItemMeta {
    key: TabKey;
    label: string;
    disabled?: boolean;
    order: number;
}

export interface TabsContext {
    activeKey: Ref<TabKey | null>;
    registerTab: (meta: TabItemMeta) => void;
    unregisterTab: (key: TabKey) => void;
    switchTab: (key: TabKey) => void;
}

export interface TabsProps {
    modelValue?: TabKey;
    defaultKey?: TabKey;
    type?: 'border' | 'lift' | 'box';
}

export interface TabItemProps {
    name: TabKey;
    label: string;
    disabled?: boolean;
    lazy?: boolean;
}

export const tabsContextKey: InjectionKey<TabsContext> = Symbol('TabsContext');

export const TABS_TYPE_CLASS_MAP = {
    border: 'tabs-border',
    lift: 'tabs-lift',
    box: 'tabs-box',
};
