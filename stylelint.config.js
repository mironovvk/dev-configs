export default {
  // Стандартный набор правил CSS
  extends: ['stylelint-config-standard'],
  rules: {
    // Не использовать имена цветов вроде red
    'color-named': 'never',
    // Предупреждает о !important
    'declaration-no-important': [true, { severity: 'warning' }],
    // Ограничивает глубину вложенности
    'max-nesting-depth': 3,
    // Разрешает любые названия классов
    'selector-class-pattern': null,
  },
};
