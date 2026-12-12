// @ts-check
import tseslint from 'typescript-eslint'
import neverthrow from 'eslint-plugin-neverthrow'

/**
 * bakjuna harness ESLint flat config.
 * @param {{ tsconfigRootDir: string, adapterGlobs?: string[], envGlobs?: string[], hotPathGlobs?: string[], ignores?: string[] }} opts
 */
export const harness = ({
  tsconfigRootDir,
  adapterGlobs = ['**/adapters/**', '**/*.adapter.ts'],
  envGlobs = ['**/env.ts', '**/*.config.ts', '**/*.config.js'],
  hotPathGlobs = [],
  ignores = [],
}) =>
  tseslint.config(
    { ignores: ['**/dist/**', '**/node_modules/**', '**/*.gen.ts', '**/generated/**', ...ignores] },
    ...tseslint.configs.strictTypeChecked,
    {
      languageOptions: { parserOptions: { projectService: true, tsconfigRootDir } },
      plugins: { neverthrow },
      rules: {
        'neverthrow/must-use-result': 'error',
        'prefer-const': 'error',
        'no-var': 'error',
        'no-param-reassign': ['error', { props: true }],
        'no-restricted-syntax': [
          'error',
          { selector: "VariableDeclaration[kind='let']", message: 'let 금지: const + 표현식/reduce로 작성한다.' },
          { selector: 'ThrowStatement', message: 'throw 금지: err(...)를 반환한다.' },
          { selector: 'TryStatement', message: 'try/catch는 adapters 경계에서만. Result.fromThrowable/ResultAsync.fromPromise를 쓴다.' },
          { selector: "NewExpression[callee.name='Date']", message: 'Date 대신 luxon DateTime을 쓴다.' },
          { selector: "CallExpression[callee.object.name='Date'][callee.property.name='now']", message: 'DateTime.now()를 쓴다.' },
          { selector: "MemberExpression[property.name='_unsafeUnwrap']", message: '_unsafeUnwrap은 테스트 전용.' },
          { selector: "MemberExpression[property.name='_unsafeUnwrapErr']", message: '_unsafeUnwrapErr은 테스트 전용.' },
        ],
        'no-restricted-properties': ['error', { object: 'process', property: 'env', message: 'env 모듈을 통해 읽는다.' }],
        '@typescript-eslint/only-throw-error': 'error',
        '@typescript-eslint/switch-exhaustiveness-check': 'error',
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/consistent-type-imports': 'error',
        '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      },
    },
    {
      files: adapterGlobs,
      rules: {
        'no-restricted-syntax': [
          'error',
          { selector: "VariableDeclaration[kind='let']", message: 'let 금지.' },
          { selector: 'ThrowStatement', message: 'throw 금지.' },
        ],
      },
    },
    { files: envGlobs, rules: { 'no-restricted-properties': 'off' } },
    { files: hotPathGlobs, rules: { 'no-param-reassign': 'off' } },
    {
      files: ['**/*.test.ts', '**/*.spec.ts', '**/*.test.tsx'],
      rules: { 'no-restricted-syntax': ['error', { selector: "VariableDeclaration[kind='let']", message: 'let 금지.' }] },
    },
    { files: ['**/*.js', '**/*.mjs', '**/*.cjs'], ...tseslint.configs.disableTypeChecked },
  )
