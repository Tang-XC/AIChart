import {Menu} from "./Menu/index";
import {SvgIcon} from "./SvgIcon/index";
import { App } from "vue";
export default {
    install: (app: App) => {
        app.component("Menu", Menu);
        app.component("SvgIcon", SvgIcon);
    }
}