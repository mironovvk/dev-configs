export default {
  // Формат Conventional Commits: feat, fix, docs и т.д.
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Длина заголовка не больше 100 символов
    'header-max-length': [2, 'always', 100],
    // Разрешённые префиксы
    'type-enum': [2, 'always', ['feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert',]],
  },
};

