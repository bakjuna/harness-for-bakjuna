// @ts-check
import tseslint from 'typescript-eslint'
import neverthrow from './rules/must-use-result.js'

/**
 * bakjuna harness ESLint flat config.
 * @param {{ tsconfigRootDir: string, adapterGlobs?: string[], envGlobs?: string[], hotPathGlobs?: string[], ignores?: string[] }} opts
 */
const coreSyntax = [
  { selector: "VariableDeclaration[kind='let']", message: 'let 대신 const와 reduce를 쓴다. (coding/functional.md)' },
  { selector: 'IfStatement', message: 'if 대신 switch를 쓴다. (coding/branching.md)' },
  { selector: 'ConditionalExpression', message: '삼항 대신 switch를 쓴다. (coding/branching.md)' },
  { selector: ":matches(JSXElement, JSXFragment) > JSXExpressionContainer > LogicalExpression[operator='&&']", message: 'JSX 조건부 렌더링은 switch를 담은 함수로 쓴다.' },
  { selector: ":matches(JSXElement, JSXFragment) > JSXExpressionContainer > LogicalExpression[operator='||']", message: 'JSX 조건부 렌더링은 switch를 담은 함수로 쓴다.' },
  {
    selector:
      "SwitchStatement:not(:has(SwitchCase > Literal[raw='null'])):not(:has(SwitchCase > Identifier[name='undefined'])):not(:has(SwitchCase:not([test]) TSSatisfiesExpression > TSNeverKeyword))",
    message: 'switch의 default는 `x satisfies never`로 닫는다. (coding/branching.md)',
  },
  {
    selector: 'SwitchCase > ReturnStatement[argument=null], SwitchCase > BlockStatement > ReturnStatement[argument=null]',
    message: 'switch 안의 빈 return은 조기 반환이다. break로 끝내고 뒤 코드는 case 안으로 옮긴다. (coding/branching.md)',
  },
  { selector: "NewExpression[callee.name='Date']", message: 'Date 대신 luxon DateTime을 쓴다.' },
  { selector: "CallExpression[callee.object.name='Date'][callee.property.name='now']", message: 'clock()이나 DateTime.now()를 쓴다.' },
  { selector: "MemberExpression[property.name=/^_unsafeUnwrap/]", message: '_unsafeUnwrap은 테스트 전용이다.' },
  { selector: 'TSInterfaceDeclaration:not(TSModuleDeclaration TSInterfaceDeclaration)', message: 'interface 대신 zod 스키마와 z.infer를 쓴다. (coding/types.md)' },
  { selector: "ClassDeclaration[id.name=/(Service|Manager|Helper|Util|Utils)$/]", message: '클래스 이름은 하는 일을 드러낸다. (coding/architecture.md)' },
  {
    selector:
      "Program:has(ClassDeclaration) > :matches(VariableDeclaration, FunctionDeclaration, TSTypeAliasDeclaration, TSEnumDeclaration, ExportNamedDeclaration[declaration.type!='ClassDeclaration'][declaration])",
    message: '클래스 파일에는 클래스 하나만 둔다. 타입, 상수, 함수는 옆 파일로 분리한다. (coding/architecture.md)',
  },
]
const exceptionSyntax = [
  { selector: 'ThrowStatement', message: 'throw 대신 err(...)를 반환한다. (coding/errors.md)' },
  { selector: 'TryStatement', message: 'try/catch는 adapters 경계에서만 쓴다. (coding/errors.md)' },
]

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
        'no-restricted-syntax': ['error', ...coreSyntax, ...exceptionSyntax],
        'no-restricted-properties': ['error', { object: 'process', property: 'env', message: 'env 모듈을 통해 읽는다.' }],
        '@typescript-eslint/only-throw-error': 'error',
        '@typescript-eslint/switch-exhaustiveness-check': ['error', { considerDefaultExhaustiveForUnions: false, requireDefaultForNonUnion: true }],
        '@typescript-eslint/no-deprecated': 'error',
        'max-classes-per-file': ['error', 1],
        '@typescript-eslint/no-extraneous-class': ['error', { allowWithDecorator: true, allowStaticOnly: false }],
        '@typescript-eslint/no-floating-promises': 'error',
        '@typescript-eslint/consistent-type-imports': 'error',
        '@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
      },
    },
    // ESLint는 files가 빈 배열인 블록을 설정 오류로 처리한다. 경로가 하나 이상인 예외 블록만 넣는다.
    ...[
      { files: adapterGlobs, rules: { 'no-restricted-syntax': ['error', ...coreSyntax] } },
      { files: envGlobs, rules: { 'no-restricted-properties': 'off' } },
      { files: hotPathGlobs, rules: { 'no-param-reassign': 'off' } },
    ].filter((block) => block.files.length > 0),
    {
      files: ['**/*.test.ts', '**/*.spec.ts', '**/*.test.tsx', '**/test/**/*.ts'],
      rules: {
        'no-restricted-syntax': ['error', ...coreSyntax.filter((r) => !r.selector.includes('_unsafeUnwrap')), ...exceptionSyntax],
      },
    },
    { files: ['**/*.js', '**/*.mjs', '**/*.cjs'], ...tseslint.configs.disableTypeChecked },
  )
