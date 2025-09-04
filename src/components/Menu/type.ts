export interface MenuItem {
    key: string;
    path: string;
    label: string;
}
export type MenuItems = MenuItem[];
export interface MenuProps {
    activeKey: string;
    items: MenuItems;
}
export interface MenuEmits {
    (e: 'select', item: MenuItem): void;
}