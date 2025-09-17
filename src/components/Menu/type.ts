export interface MenuItem {
    key: string;
    label: string;
}
export type MenuItems = MenuItem[];
export type MenuSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export interface MenuProps {
    activeKey: string;
    items: MenuItems;
    direction?: "horizontal" | "vertical";
    size?: MenuSize
}
export interface MenuEmits {
    (e: 'select', item: MenuItem): void;
}