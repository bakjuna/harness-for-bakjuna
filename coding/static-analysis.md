# 정적분석

`pnpm check`가 아래 순서로 실행한다. pre-push 훅과 CI가 같은 명령을 쓴다.

| 순서 | 도구 | 맡는 일 |
|---|---|---|
| 1 | `tsc --noEmit` | 타입. `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` |
| 2 | biome | 포맷, 타입 정보 없이 되는 lint (`useConst`, `noVar`, `noExplicitAny` 등) |
| 3 | ESLint | 타입 정보가 필요한 규칙. `neverthrow/must-use-result`, `no-floating-promises`, `switch-exhaustiveness-check`, `throw`/`try`/`let`/`Date` 차단 |
| 4 | archlint | 구조 smell. 순환 의존, god module, 레이어 위반, dead code |
| 5 | vitest | 단위 테스트, 통합 테스트 |
| 6 | build | 앱 빌드 |

## biome

포맷은 biome가 단독으로 맡는다. 설정은 `config/biome.json`이다. 저장 시 포맷은 에디터의 biome 확장으로 한다.

## ESLint

설정은 `config/eslint.js`의 `harness()`이다. 저장소마다 `hotPathGlobs`, `adapterGlobs`, `envGlobs`로 예외 경로를 지정한다.

## archlint

`@archlinter/cli`를 쓴다. 프레임워크 프리셋이 하나씩이므로 앱마다 `.archlint.yaml`을 둔다.

- NestJS 앱은 `config/archlint.nestjs.yaml`, React 앱은 `config/archlint.react.yaml`에서 시작한다.
- `scripts/arch.ts`가 각 앱을 JSON으로 스캔하고, medium 이상 smell이 하나라도 있으면 실패한다.
- 레이어는 `domain`, `application`, `infrastructure` 순서로 바깥 레이어가 안쪽 레이어를 import한다.
