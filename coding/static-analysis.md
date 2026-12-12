# 정적분석

`pnpm check`는 tsc, biome, ESLint, md 검사, archlint, vitest, build를 차례로 실행하고 하나라도 실패하면 멈춘다. pre-push 훅과 CI가 같은 명령을 쓴다.

| 도구 | 검사 범위 |
|---|---|
| `tsc --noEmit` | 타입. `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` |
| biome | 포맷, 타입 정보 없이 되는 lint (`useConst`, `noVar`, `noExplicitAny`, `noForEach`, 인지 복잡도 15) |
| ESLint | 타입 정보가 필요한 규칙과 문법 차단. `neverthrow/must-use-result`(`config/rules/must-use-result.js`), `no-floating-promises`, `switch-exhaustiveness-check`, `no-deprecated`, `if`, 삼항, `throw`, `try`, `let`, `Date`, `interface`, 클래스 파일 구성, 클래스 이름 |
| `lint-md.sh` | md 파일의 키보드 밖 문자(실패), AI 문체 단어(실패와 경고). 단어 목록은 `config/lint-md-words.pl` |
| archlint | 구조 smell. 순환 의존, god module, 레이어 위반, dead code, 코드 클론, 긴 인자 목록 |
| vitest | 단위 테스트, 통합 테스트 |

## biome

포맷은 biome가 맡는다. 설정 원본은 `config/biome.json`이고 에디터의 biome 확장이 저장할 때 포맷한다.

## ESLint

설정 원본은 `config/eslint.js`의 `harness()`이다. 저장소마다 `hotPathGlobs`, `adapterGlobs`, `envGlobs`로 예외 경로를 지정한다.

## archlint

`@archlinter/cli`를 쓴다. 프레임워크 프리셋은 설정 파일 하나에 하나만 들어가므로 앱마다 `.archlint.yaml`을 둔다. 저장소의 `scripts/arch.ts`가 각 앱을 JSON으로 스캔하고 medium 이상 smell이 있으면 실패한다.

레이어 import 방향은 `infrastructure`가 `application`과 `domain`을, `application`이 `domain`을 import하는 방향으로 고정한다.
