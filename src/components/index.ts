import { Menu } from './Menu/index';
import { SvgIcon } from './SvgIcon/index';
import { FieldInput } from './FieldInput/index';
import { Button } from './Button/index';
import { Liquid } from './Liquid';
import { Message } from './Message/index';
import { Modal } from './Modal/index';
import { SelectInput } from './SelectInput/index';
import { FileInput } from './FileInput';
import { Tabs, TabItem } from './Tabs';
import { Table } from './Table';
import { Popconfirm } from './Popconfirm';
import { App } from 'vue';
export default {
    install: (app: App) => {
        app.component('Menu', Menu);
        app.component('SvgIcon', SvgIcon);
        app.component('FieldInput', FieldInput);
        app.component('Button', Button);
        app.component('Modal', Modal);
        app.component('SelectInput', SelectInput);
        app.component('FileInput', FileInput);
        app.component('Liquid', Liquid);
        app.component('Message', Message);
        app.component('Tabs', Tabs);
        app.component('TabItem', TabItem);
        app.component('Table', Table);
        app.component('Popconfirm', Popconfirm)
    },
};
