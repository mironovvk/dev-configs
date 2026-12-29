# code-configs

Готовые конфиги для копирования в проекты. Комментарии в файлах объясняют настройки и правила.

## Файлы

| Файл | Назначение |
| --- | --- |
| `eslint.config.js` | проверка JavaScript, TypeScript и React |
| `prettier.config.js` | форматирование кода |
| `tsconfig.json` | настройки TypeScript (фронтенд) |
| `stylelint.config.js` | проверка CSS |
| `commitlint.config.js` | формат сообщений коммитов |
| `.editorconfig` | базовые настройки редактора |
| `.prettierignore` | что не форматировать |
| `.gitignore` | что не коммитить |

## Установка

Скопируйте нужные файлы в корень проекта и установите зависимости:

```bash
pnpm add -D eslint@^10.4 @eslint/js typescript@~6.0 typescript-eslint \
  eslint-config-prettier eslint-plugin-import-x eslint-plugin-react-hooks \
  eslint-plugin-jsx-a11y-x @eslint-react/eslint-plugin globals \
  prettier stylelint stylelint-config-standard \
  @commitlint/cli @commitlint/config-conventional
```

## Коммиты

Формат: `тип: описание` или `тип(область): описание`.

Типы: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Чтобы проверка запускалась при коммите:

```bash
pnpm add -D husky
pnpm exec husky init
echo 'pnpm exec commitlint --edit "$1"' > .husky/commit-msg
```

`husky init` создаёт ещё и `.husky/pre-commit` с запуском тестов. Если тестов нет, удалите этот файл.

## Особенности

- Для Node-проекта установите `@types/node` и добавьте в `compilerOptions`: `"types": ["node"]`.
- TypeScript зафиксирован на 6.0, потому что `typescript-eslint` пока не поддерживает 7.
- Алиас `@/` при необходимости добавляется в `tsconfig.json`: `"paths": { "@/*": ["./src/*"] }`.
