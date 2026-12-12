# 저장소에 하네스 적용하기

하네스는 저장소 옆 폴더에 clone해 `file:` 의존성으로 설치한다. 저장소는 하네스의 `config/`에서 설정 파일을 복사하거나 import하고 `pnpm check`와 git 훅으로 규칙을 검사한다.

예시 저장소는 `apps/api`(NestJS), `apps/web`(React), `packages/shared`가 있는 pnpm workspace다. 앱이 하나인 저장소는 `apps/<앱>` 대신 저장소 루트를 쓰고 `pnpm add`에서 `-w`를 뺀다.

## 필요한 도구

| 도구 | 확인 명령 | 설치 |
|---|---|---|
| Node.js 26 | `node -v` | `mise.toml`을 복사한 뒤 `mise install` |
| pnpm 10 | `pnpm -v` | `mise use -g pnpm@10` |
| gitleaks | `gitleaks version` | `brew install gitleaks` |
| perl | `perl -v` | macOS에 기본으로 있다 |

gitleaks는 pre-commit 훅이 실행하고 perl은 md 검사(`config/lint-md.sh`)가 실행한다.

## 폴더 배치

```text
dev/
  harness-for-bakjuna/
  my-repo/
```

```bash
git clone git@github.com:bakjuna/harness-for-bakjuna.git ../harness-for-bakjuna
```

저장소의 `package.json`과 `AGENTS.md`가 `../harness-for-bakjuna` 경로를 읽는다. 폴더 이름과 위치는 위 배치대로 둔다.

## 패키지 설치

```bash
pnpm add -w -D harness-for-bakjuna@file:../harness-for-bakjuna
pnpm add -w -D -E eslint typescript-eslint @biomejs/biome @archlinter/cli lefthook typescript vitest @types/node
```

- `file:`로 설치하면 pnpm이 하네스를 `node_modules/.pnpm` 아래에 복사하고 그 사본에 저장소의 eslint, typescript-eslint, biome, archlint를 연결한다. `config/eslint.js`가 `typescript-eslint`를 import하므로 이 연결이 필요하다.
- `link:`로 설치하면 Node가 하네스 폴더에서 `typescript-eslint`를 찾다가 `ERR_MODULE_NOT_FOUND`로 끝난다.
- TypeScript 버전과 런타임 라이브러리(neverthrow, zod, luxon, remeda)는 [stack.md](../coding/stack.md)의 버전 정책으로 고른다. 런타임 라이브러리는 그 라이브러리를 쓰는 앱에 설치한다.

## 설정 파일

| 저장소의 파일 | 만드는 법 | 저장소에서 고치는 곳 |
|---|---|---|
| `mise.toml` | 하네스의 `mise.toml` 복사 | 그대로 쓴다 |
| `biome.json` | `config/biome.json` 복사 | `files.includes`에 생성 파일 경로를 더한다 |
| `tsconfig.base.json` | `config/tsconfig.base.json` 복사 | 그대로 쓴다. 앱의 `tsconfig.json`이 extends한다 |
| `lefthook.yml` | `config/lefthook.yml` 복사 | 그대로 쓴다 |
| `.gitignore` | `config/gitignore.base`를 맨 위에 붙임 | 그 아래에 저장소 항목을 쓴다 |
| `package.json` | 아래 스크립트를 넣음 | 앱 전용 스크립트를 더한다 |
| `eslint.config.js` | `harness()`를 불러 새로 씀 | 예외 경로 옵션 |
| `apps/<앱>/tsconfig.json` | 아래 예로 새로 씀 | 프레임워크 옵션 |
| `apps/<앱>/.archlint.yaml` | `config/archlint.nestjs.yaml` 또는 `config/archlint.react.yaml` 복사 | `entry_points`, `overrides` |
| `scripts/arch.ts` | 아래 코드로 새로 씀 | `targets` |

```bash
H=../harness-for-bakjuna
cp $H/mise.toml $H/config/biome.json $H/config/tsconfig.base.json $H/config/lefthook.yml .
touch .gitignore && cat $H/config/gitignore.base .gitignore > .gitignore.tmp && mv .gitignore.tmp .gitignore
cp $H/config/archlint.nestjs.yaml apps/api/.archlint.yaml
cp $H/config/archlint.react.yaml apps/web/.archlint.yaml
```

### package.json

```json
{
  "type": "module",
  "packageManager": "pnpm@10.33.2",
  "engines": {
    "node": ">=26"
  },
  "scripts": {
    "typecheck": "pnpm -r typecheck",
    "lint": "biome check . && eslint --max-warnings=0 . && pnpm lint:md",
    "lint:md": "bash node_modules/harness-for-bakjuna/config/lint-md.sh .",
    "arch": "node scripts/arch.ts",
    "test": "pnpm -r test",
    "build": "pnpm -r build",
    "check": "pnpm typecheck && pnpm lint && pnpm arch && pnpm test && pnpm build",
    "format": "biome format --write .",
    "prepare": "lefthook install || true"
  },
  "pnpm": {
    "onlyBuiltDependencies": [
      "lefthook",
      "@biomejs/biome",
      "@archlinter/cli"
    ]
  }
}
```

- `"type": "module"`은 `eslint.config.js`와 `scripts/arch.ts`가 ESM import를 쓰므로 넣는다.
- `packageManager`에는 `pnpm -v`가 출력한 버전을 쓴다.
- pnpm 10은 `onlyBuiltDependencies`에 적은 패키지의 설치 스크립트만 실행한다. lefthook, biome, archlint를 이 목록에 넣는다.
- 앱과 패키지의 `package.json`에는 `typecheck`(`tsc --noEmit`), `test`(`vitest run`), `build` 스크립트를 둔다. `pnpm -r`은 그 스크립트가 있는 패키지에서만 실행한다. 테스트 파일을 쓰기 전인 패키지는 `vitest run --passWithNoTests`로 둔다.

### ESLint

```js
// eslint.config.js
import { harness } from 'harness-for-bakjuna/eslint'

export default [
  ...harness({
    tsconfigRootDir: import.meta.dirname,
    hotPathGlobs: ['apps/web/src/scene/**'],
    envGlobs: ['**/env.ts', '**/*.config.ts', '**/*.config.js', 'scripts/**/*.ts'],
    ignores: ['apps/web/public/**', 'apps/api/drizzle/**'],
  }),
  {
    files: ['apps/web/**/*.ts', 'apps/web/**/*.tsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/generated/**'],
              message: 'Result로 감싼 API 클라이언트 모듈을 쓴다.',
            },
          ],
        },
      ],
    },
  },
]
```

| 옵션 | 기본값 | 그 경로에 적용되는 것 |
|---|---|---|
| `tsconfigRootDir` | 필수 | 타입 정보를 찾기 시작하는 폴더. `import.meta.dirname`을 넘긴다 |
| `adapterGlobs` | `['**/adapters/**', '**/*.adapter.ts']` | `throw`와 `try/catch`를 허용한다 |
| `envGlobs` | `['**/env.ts', '**/*.config.ts', '**/*.config.js']` | `process.env` 접근을 허용한다 |
| `hotPathGlobs` | `[]` | 매개변수 변형(`no-param-reassign`)을 허용한다 |
| `ignores` | `[]` | ESLint가 건너뛴다. `dist`, `node_modules`, `*.gen.ts`, `generated`는 기본으로 건너뛴다 |

- 옵션에 배열을 넘기면 기본값 전체가 그 배열로 바뀐다. 기본 경로를 유지하려면 위 예의 `envGlobs`처럼 기본값을 배열에 함께 쓴다.
- 테스트 파일(`**/*.test.ts`, `**/*.spec.ts`, `**/*.test.tsx`, `**/test/**/*.ts`)에서는 `_unsafeUnwrap`을 쓸 수 있다.
- 저장소 전용 규칙은 `harness()` 결과 뒤에 블록으로 더한다. 위 예의 `no-restricted-imports` 블록은 [api-contract.md](../coding/api-contract.md)의 "앱 코드는 감싼 모듈을 import한다"를 검사한다. React 앱의 `eslint-plugin-react-hooks` 블록도 같은 위치에 더한다.

### tsconfig

```json
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": { "noEmit": true, "lib": ["ES2024"], "types": ["node"] },
  "include": ["src"]
}
```

| 대상 | `compilerOptions`에 더하는 값 |
|---|---|
| NestJS 앱 | `module`과 `moduleResolution`을 `NodeNext`로, `experimentalDecorators`, `emitDecoratorMetadata`, `verbatimModuleSyntax: false` |
| React 앱 | `jsx: "react-jsx"`, `lib`에 `DOM`과 `DOM.Iterable`, `types: ["vite/client"]` |
| `scripts/` | `module`과 `moduleResolution`을 `nodenext`로, `allowImportingTsExtensions` |

ESLint는 파일마다 가장 가까운 `tsconfig.json`에서 타입 정보를 읽는다. `.ts` 파일이 있는 폴더(`apps/<앱>`, `packages/<패키지>`, `scripts`)마다 `tsconfig.json`을 두고 `include`에 그 파일을 넣는다. `include` 밖의 파일을 검사하면 ESLint가 `was not found by the project service` 에러로 끝난다.

### archlint

앱마다 `.archlint.yaml`을 두는 이유는 [static-analysis.md](../coding/static-analysis.md)에 있다. 규칙을 끄는 줄 위에는 끄는 이유를 주석으로 쓴다.

```yaml
# apps/web/.archlint.yaml 끝에 더하는 예
overrides:
  # 방 치수 상수를 한 파일에 모은다. 벽과 문이 같은 상수를 서로 참조한다.
  - files: ['**/data/floor-plan.ts']
    rules:
      large_file: off
```

프레임워크가 없는 공유 패키지는 프리셋 없이 쓴다.

```yaml
# packages/shared/.archlint.yaml
ignore: ['**/node_modules/**', '**/dist/**', '**/*.test.ts']
entry_points: ['src/index.ts']
rules:
  cycles: high
  complexity: { max_complexity: 15 }
  # 내보낸 타입은 apps/api와 apps/web이 쓴다. 패키지만 검사하면 쓰는 곳이 0개로 나온다.
  orphan_types: off
  # src/index.ts는 패키지의 공개 진입점이다.
  barrel_file: off
```

`scripts/arch.ts`는 `targets`의 폴더마다 archlint를 실행하고 medium 이상 smell이 있으면 종료 코드 1로 끝난다.

```ts
// scripts/arch.ts
import { spawnSync } from 'node:child_process'

const targets = [
  { dir: 'apps/api', config: ['--config', 'apps/api/.archlint.yaml'] },
  { dir: 'apps/web', config: ['--config', 'apps/web/.archlint.yaml'] },
  { dir: 'packages/shared', config: ['--config', 'packages/shared/.archlint.yaml'] },
] as const
const failing = new Set(['medium', 'high', 'critical'])

type Smell = { severity?: string; smell_type?: string; type?: string; files?: string[]; message?: string }

const scan = (dir: string, config: readonly string[]): Smell[] => {
  // archlint는 smell이 하나라도 있으면 종료 코드 1로 끝난다. JSON 출력에서 medium 이상만 고른다.
  const out = spawnSync(
    'pnpm',
    ['exec', 'archlint', 'scan', dir, '--json', '--quiet', '--no-git', ...config],
    {
      encoding: 'utf8',
      maxBuffer: 64 * 1024 * 1024,
    },
  ).stdout
  const parsed: unknown = JSON.parse(out.slice(out.indexOf('{')))
  const smells = (parsed as { smells?: Smell[] }).smells ?? []
  return smells.filter((s) => failing.has(String(s.severity).toLowerCase()))
}

const results = targets.map((t) => ({ target: t.dir, smells: scan(t.dir, t.config) }))
const describe = (s: Smell): string =>
  `  [${String(s.severity)}] ${String(s.smell_type ?? s.type)}: ${s.message ?? ''} ${(s.files ?? []).join(', ')}`
const lines = results.flatMap(({ target, smells }) => [
  `archlint ${target}: ${smells.length} smell(s) >= medium`,
  ...smells.slice(0, 50).map(describe),
])
console.error(lines.join('\n'))
process.exitCode = Number(results.some((r) => r.smells.length > 0))
```

ESLint가 `scripts/arch.ts`의 타입 정보를 읽도록 `scripts/tsconfig.json`을 둔다.

```json
{
  "extends": "../tsconfig.base.json",
  "compilerOptions": {
    "module": "nodenext",
    "moduleResolution": "nodenext",
    "allowImportingTsExtensions": true,
    "noEmit": true,
    "types": ["node"]
  },
  "include": ["./**/*.ts"]
}
```

## git 훅

`pnpm install`이 `prepare` 스크립트로 `lefthook install`을 실행해 `.git/hooks`에 `pre-commit`, `commit-msg`, `pre-push`를 만든다. 훅마다 실행하는 명령은 [commits.md](commits.md)의 표에 있다.

## 저장소 문서

| 파일 | 쓰는 내용 | 규칙이 있는 문서 |
|---|---|---|
| `AGENTS.md` | 하네스 문서 경로, 스택, 명령, 보호 경로, 현재 단계, 덮어쓴 하네스 규칙과 이유 | [agents.md](agents.md), [README.md](../README.md) |
| `docs/backlog.md` | 현재 단계와 항목별 완료 기준 | [agents.md](agents.md), [units.md](units.md) |
| `docs/adr/` | 결정 하나에 ADR 파일 하나, `README.md`에 목록 표 | [agents.md](agents.md) |
| `docs/migrations.md` | 진행 중인 무중단 변경 | [migrations.md](../coding/migrations.md) |
| `.env.example` | 환경 변수 이름 | [secrets.md](../coding/secrets.md) |

`AGENTS.md`는 아래 틀에서 시작한다.

```markdown
# 코딩 에이전트 안내

공통 규칙은 하네스에 있다. 이 문서에는 이 저장소에만 있는 규칙을 쓴다.

## 먼저 읽는 문서

| 문서 | 내용 |
|---|---|
| `../harness-for-bakjuna/coding/README.md` | 코딩 규칙 |
| `../harness-for-bakjuna/writing/README.md` | 문서와 보고 문체 |
| `../harness-for-bakjuna/workflow/README.md` | 작업 단위, 커밋, 검증, 승인 |

## 스택과 명령

| 항목 | 값 |
|---|---|
| 스택 | NestJS API(`apps/api`), React 웹(`apps/web`) |
| 전체 검사 | `pnpm check` |
| 개발 서버 | `pnpm dev` |
| 보호 경로 | `apps/api/drizzle/`의 적용된 마이그레이션 파일 |
| 현재 단계 | `docs/backlog.md` |

## 덮어쓴 하네스 규칙

| 하네스 규칙 | 이 저장소의 규칙 | 이유 |
|---|---|---|
```

## 적용 확인

| 확인할 것 | 명령 | 기대 결과 |
|---|---|---|
| 훅 설치 | `ls .git/hooks/pre-commit .git/hooks/commit-msg .git/hooks/pre-push` | 경로 3개를 출력한다 |
| 전체 검사 | `pnpm check` | 종료 코드 0 |
| 커밋 메시지 훅 | `git commit --allow-empty -m "Added x"` | `commit-msg: 소문자 동사 원형으로 시작한다.`를 출력하고 커밋을 거부한다 |
| ESLint 규칙 | 아래 명령 | `if 대신 switch를 쓴다. (coding/branching.md)`를 출력하고 종료 코드 1로 끝난다 |

```bash
echo 'export const f = (x: number): number => { if (x > 0) { return 1 } return 0 }' > apps/api/src/probe.ts
pnpm exec eslint apps/api/src/probe.ts
rm apps/api/src/probe.ts
```

## 저장소별 예외를 두는 곳

| 예외 | 두는 곳 |
|---|---|
| 매 프레임 도는 코드의 객체 변형 | `eslint.config.js`의 `hotPathGlobs` |
| 예외를 던지는 외부 라이브러리를 감싸는 파일 | `eslint.config.js`의 `adapterGlobs` |
| `process.env`를 읽는 파일 | `eslint.config.js`의 `envGlobs` |
| 생성 파일 | `eslint.config.js`의 `ignores`, `biome.json`의 `files.includes`, `.archlint.yaml`의 `ignore` |
| archlint 규칙을 끄는 파일 | `.archlint.yaml`의 `overrides`와 이유 주석 |
| 금지어를 예로 드는 md 문서 | [ai-style.md](../writing/ai-style.md)의 `lint-words-off` 표시 |
| 하네스 규칙과 다른 저장소 규칙 | `AGENTS.md`의 "덮어쓴 하네스 규칙" 표 |

## 하네스를 갱신한 뒤

`node_modules`의 하네스는 `pnpm install`을 실행한 시점의 사본이다. 하네스를 pull한 뒤 저장소에서 `pnpm install`을 다시 실행한다.

```bash
git -C ../harness-for-bakjuna pull
pnpm install
diff -rq node_modules/harness-for-bakjuna/config ../harness-for-bakjuna/config
diff biome.json ../harness-for-bakjuna/config/biome.json
diff tsconfig.base.json ../harness-for-bakjuna/config/tsconfig.base.json
diff lefthook.yml ../harness-for-bakjuna/config/lefthook.yml
```

첫 `diff -rq`의 출력이 0줄이면 사본이 최신이다. 나머지 `diff`가 출력한 줄은 하네스에서 바뀐 설정이거나 저장소가 고친 줄이다. 하네스에서 바뀐 줄을 저장소 파일에 옮긴다.

## CI와 배포 빌드

`pnpm install`은 `../harness-for-bakjuna` 폴더를 읽는다. 이 폴더가 저장소 옆에 있어야 설치가 끝난다.

- CI는 하네스를 저장소 옆에 checkout한 뒤 `pnpm install --frozen-lockfile`과 `pnpm check`를 실행한다.
- `pnpm install --prod --frozen-lockfile`은 devDependencies를 건너뛰므로 하네스 폴더 없이 끝난다. 빌드 도구가 devDependencies에 있는 배포 빌드는 CI와 같은 배치를 쓴다.
