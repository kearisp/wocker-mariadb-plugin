# @wocker/mariadb-plugin

###### Docker workspace for web projects

> ⚠️ **This plugin is deprecated.** It is replaced by the [db plugin](https://www.npmjs.com/package/@wocker/db-plugin) (provider `mariadb`). It still works, but it gets no new features or fixes.
>
> To migrate your MariaDB services:
>
> ```shell
> ws plugin:install db
> ws db:migrate --provider mariadb
> ws plugin:remove mariadb
> ```
>
> The migration copies only the configs: the containers and the data stay where they are and are shared with the db plugin. After it, don't run `ws mariadb:destroy` — it removes the data the migrated instance uses.
>
> If you don't need the db plugin, run `ws mariadb:destroy <name>` for each MariaDB service before `ws plugin:remove mariadb`: removing the plugin leaves the containers and the data in place.

## Installation

**Note:** It is recommended to install Wocker globally to ensure accessibility from any directory in your terminal.

```shell
npm i -g @wocker/ws
```

```shell
ws plugin:install mariadb
```


### Completion

Wocker comes with shell completion support to enhance your development workflow. To enable shell completion, run the following command:

```bash
source <(ws completion script)
```

This will enable tab completion for `ws` commands, providing a more convenient and efficient way to interact with the tool.


## Documentation

Wocker is a powerful tool for managing your web project's Docker workspace. It provides a convenient and efficient way to set up and manage your Docker containers.

For more information and detailed usage, please refer to the [documentation](https://kearisp.github.io/wocker).
