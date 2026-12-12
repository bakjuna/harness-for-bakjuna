# 스택

새 의존성은 그 시점의 최신 LTS 또는 stable 버전으로 추가한다. 버전은 `pnpm view <pkg> version`으로 확인해 `package.json`에 정확히 고정하고, lockfile을 같은 커밋에 넣는다.

| 영역 | 선택 |
|---|---|
| 런타임 | Node.js 최신 LTS, `mise.toml`로 고정 |
| 패키지 | pnpm workspace |
| 언어 | TypeScript, typescript-eslint와 Nest CLI가 지원하는 최신 버전 |
| 서버 | NestJS |
| 내구성 실행 | DBOS Transact (`@dbos-inc/dbos-sdk`) |
| DB | PostgreSQL, drizzle-orm, drizzle-kit |
| 클라이언트 | Vite, React, TanStack Router, TanStack Query |
| 3D | three.js, @react-three/fiber, drei |
| 시간 | luxon `DateTime` |
| 데이터 변환 | remeda |
| 에러 | neverthrow |
| 스키마 | zod |
| API 클라이언트 | hey-api 생성 SDK를 Result로 감싼 모듈 |
| 모션 | motion, View Transitions API |
| 정적분석 | tsc, biome, ESLint(typescript-eslint), archlint |
| 테스트 | vitest |

상위 도구의 지원 범위 때문에 TypeScript를 최신보다 낮은 버전으로 고정하면, 저장소의 `docs/decisions.md`에 ADR을 쓰고 재검토 조건(예: typescript-eslint가 7.x 지원)을 적는다.
