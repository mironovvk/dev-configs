import js from '@eslint/js';
import eslintReact from '@eslint-react/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import importX from 'eslint-plugin-import-x';
import jsxA11y from 'eslint-plugin-jsx-a11y-x';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig(
  // Папки и файлы, которые не проверяются
  globalIgnores(['**/dist/**', '**/build/**', '**/coverage/**', '**/*.gen.*']),

  // Готовый набор базовых правил JavaScript
  js.configs.recommended,

  {
    plugins: { 'import-x': importX },
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      // Требует return внутри map, filter, reduce
      'array-callback-return': 'error',
      // Запрещает сравнение значения с самим собой
      'no-self-compare': 'error',
      // Находит ${...} в обычных кавычках
      'no-template-curly-in-string': 'error',
      // Только === и !==, кроме сравнения с null
      eqeqeq: ['error', 'always', { null: 'ignore' }],
      // Предупреждает о забытых console.log
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      // Запрещает eval
      'no-eval': 'error',
      // Запрещает var
      'no-var': 'error',
      // Требует const, если переменная не переприсваивается
      'prefer-const': 'error',
      // Шаблонные строки вместо склейки через +
      'prefer-template': 'error',
      // Сокращённая запись { a } вместо { a: a }
      'object-shorthand': 'error',
      // Запрещает вложенные тернарные операторы
      'no-nested-ternary': 'warn',
      // Убирает лишние тернарники вида x ? true : false
      'no-unneeded-ternary': 'error',

      // Импорты должны стоять в начале файла
      'import-x/first': 'error',
      // Пустая строка после блока импортов
      'import-x/newline-after-import': 'error',
      // Один модуль импортируется один раз
      'import-x/no-duplicates': 'error',
      // Порядок импортов: Node, пакеты, алиасы, относительные
      'import-x/order': [
        'error',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
    },
  },

  // ---------- TypeScript ----------
  {
    files: ['**/*.{ts,tsx}'],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: { parserOptions: { projectService: true } },
    rules: {
      // import type для импортов, которые нужны только как типы
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      // Запрещает any
      '@typescript-eslint/no-explicit-any': 'warn',
      // Промис должен быть обработан: await, catch или void
      '@typescript-eslint/no-floating-promises': 'error',
      // Запрещает async-функцию там, где ждут обычную
      '@typescript-eslint/no-misused-promises': 'error',
      // Неиспользуемые переменные; имена с _ разрешены
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
      ],
      // Все варианты union должны быть обработаны в switch
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
    },
  },

  // ---------- React ----------
  {
    files: ['**/*.{jsx,tsx}'],
    extends: [eslintReact.configs['recommended-typescript']],
    plugins: { 'react-hooks': reactHooks, 'jsx-a11y-x': jsxA11y },
    rules: {
      // Хуки вызываются только на верхнем уровне
      'react-hooks/rules-of-hooks': 'error',
      // Все зависимости хука должны быть перечислены
      'react-hooks/exhaustive-deps': 'warn',
      // Отключены дубли двух правил выше
      '@eslint-react/rules-of-hooks': 'off',
      '@eslint-react/exhaustive-deps': 'off',
      // У элементов списка должен быть key
      '@eslint-react/no-missing-key': 'error',
      // Не использовать индекс массива как key
      '@eslint-react/no-array-index-key': 'warn',
      // Не объявлять компонент внутри другого компонента
      '@eslint-react/no-nested-component-definitions': 'error',
      // У картинок должен быть alt
      'jsx-a11y-x/alt-text': 'error',
      // Ловит опечатки в aria-атрибутах
      'jsx-a11y-x/aria-props': 'error',
      // Поле формы должно быть связано с label
      'jsx-a11y-x/label-has-associated-control': 'warn',
      // Обработчик клика должен работать и с клавиатуры
      'jsx-a11y-x/click-events-have-key-events': 'warn',
    },
  },

  // Отключает правила, которые спорят с Prettier (всегда в конце)
  prettier,
);
