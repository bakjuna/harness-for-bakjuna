# 스택

새 의존성은 그 시점의 최신 LTS 또는 stable로 추가한다. 버전은 `pnpm view <pkg> version`으로 확인하고, 정확한 버전을 `package.json`에 고정하고, lockfile을 같이 커밋한다.

| 영역 | 선택 |
|---|---|
| 런타임 | Node.js 최신 LTS, `mise.toml`로 고정 |
| 패키지 | pnpm workspace |
| 언어 | TypeScript. 상위 도구(typescript-eslint, Nest CLI)가 지원하는 최신 버전 |
| 서버 | NestJS |
| DB | PostgreSQL, drizzle-orm, drizzle-kit |
| 클라이언트 | Vite, React, TanStack Router, TanStack Query |
| 3D | three.js, @react-three/fiber, drei |
| 시간 | luxon `DateTime` |
| 에러 | neverthrow |
| 스키마 | zod |
| API 클라이언트 | hey-api 생성 SDK를 Result로 감싼 모듈 |
| 모션 | motion, View Transitions API |
| 정적분석 | biome, ESLint(typescript-eslint), archlint, tsc |
| 테스트 | vitest |

TypeScript 버전을 상위 도구가 따라오지 못해 한 단계 낮췄다면, 그 결정을 저장소의 `docs/decisions.md`에 ADR로 남기고 재검토 조건을 쓴다.
