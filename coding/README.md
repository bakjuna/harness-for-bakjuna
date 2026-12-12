# 코딩 규칙

규칙 끝 대괄호에는 그 규칙을 검사하는 도구를 적었다. `[biome]`, `[eslint]`, `[archlint]`, `[tsc]`는 `pnpm check`를 실패시키고, `[review]`는 리뷰어(사람 또는 에이전트)가 리뷰에서 잡는다.

| 문서 | 다루는 주제 |
|---|---|
| [stack.md](stack.md) | 라이브러리 선택과 버전 정책 |
| [architecture.md](architecture.md) | 레이어, 이름, 파일당 클래스 하나 |
| [types.md](types.md) | zod 스키마로 타입 만들기 |
| [branching.md](branching.md) | switch 분기와 `satisfies never` |
| [errors.md](errors.md) | neverthrow Result로 실패 반환 |
| [functional.md](functional.md) | const, 불변 갱신, fluent DSL, 시간 |
| [reactive.md](reactive.md) | 서버 Observable, 클라이언트 상태 |
| [api-contract.md](api-contract.md) | 응답 봉투, Result로 받는 컨트롤러 입력, hey-api 클라이언트 |
| [durable-workflows.md](durable-workflows.md) | DBOS 워크플로와 스텝 |
| [migrations.md](migrations.md) | 확장, 전환, 정리 릴리스로 나눠 내보내는 변경 절차 |
| [ui-motion.md](ui-motion.md) | morph와 전환 애니메이션 |
| [performance.md](performance.md) | 3D, 번들, 쿼리 성능 |
| [static-analysis.md](static-analysis.md) | tsc, biome, ESLint, archlint 구성 |
| [testing.md](testing.md) | vitest 테스트 범위 |
| [secrets.md](secrets.md) | 비밀값 보관과 주입 |
