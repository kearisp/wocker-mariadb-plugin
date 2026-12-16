import {Plugin, PluginConfigService} from "@wocker/core";
import {MariadbController} from "./controllers/MariadbController";
import {MariadbService} from "./services/MariadbService";


@Plugin({
    name: "mariadb",
    controllers: [
        MariadbController
    ],
    providers: [
        PluginConfigService,
        MariadbService
    ]
})
export default class MariadbPlugin {}
