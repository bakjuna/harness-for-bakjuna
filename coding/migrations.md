# 무중단 변경

배포 중에는 새 버전과 이전 버전이 잠시 함께 돈다. 그래서 호환되지 않는 변경은 확장, 전환, 정리의 세 릴리스로 나눠 내보내고, 이전 로직은 정리 릴리스까지 `@deprecated` 표시를 달아 남긴다.

| 릴리스 | DB | API | DBOS 워크플로 |
|---|---|---|---|
| 1. 확장 | 새 컬럼과 테이블을 nullable로 추가하고 이전 컬럼을 유지 | 새 엔드포인트를 추가하고 이전 엔드포인트에 `Deprecation`, `Sunset` 헤더를 붙임 | 새 분기를 `DBOS.patch('이름')`로 추가 |
| 2. 전환 | 새 컬럼에 쓰고 읽음. 백필 워크플로 실행 | 클라이언트를 새 엔드포인트로 옮김 | 이전 분기 워크플로가 모두 끝나면 `deprecatePatch`로 교체 |
| 3. 정리 | 이전 컬럼 삭제, NOT NULL 적용 | 이전 엔드포인트 삭제 | 분기를 지우고 새 로직만 남김 |

각 릴리스는 직전 릴리스와 동시에 실행돼도 동작해야 한다. 정리 릴리스는 전환 릴리스가 모든 인스턴스에 배포되고, 이전 분기에서 시작한 워크플로가 모두 끝난 뒤에 내보낸다.

## DB

- drizzle-kit 마이그레이션 파일 하나는 릴리스 단계 하나에 속한다. 파일 이름에 `expand_` 또는 `contract_` 접두어를 붙인다.
- 확장 마이그레이션은 서버가 시작하기 전에 적용한다. 이전 버전 코드가 그대로 동작하는 변경만 넣는다.
- 컬럼 삭제, 이름 변경, NOT NULL 추가는 정리 마이그레이션에 넣는다.
- 컬럼 이름을 바꿀 때는 새 컬럼 추가, 양쪽 쓰기, 백필, 읽기 전환, 이전 컬럼 삭제 순서로 릴리스를 나눈다.

## API

- deprecated 엔드포인트에는 `@Deprecated({ sunset: '2027-01-31', replacement: '/v2/...' })` 데코레이터를 단다. 데코레이터는 응답에 `Deprecation`, `Sunset`, `Link` 헤더를 붙이고 호출을 로그에 남긴다.
- OpenAPI 문서에 `deprecated: true`가 들어가서, hey-api로 생성한 클라이언트 함수에도 `@deprecated`가 붙는다.
- 정리 릴리스를 내보내기 전에 deprecated 호출 로그가 0건인지 확인한다.

## 워크플로

1단계 확장 릴리스는 새 로직을 `DBOS.patch`로 추가하고 이전 로직을 남긴다.

```ts
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}
```

2단계 전환 릴리스는 이전 분기로 시작한 워크플로가 모두 끝난 뒤 `DBOS.patch`를 `DBOS.deprecatePatch`로 바꾼다. `switch` 구조는 그대로 둔다.

```ts
const patched = await DBOS.deprecatePatch('verify-state-after-command')
```

3단계 정리 릴리스는 `switch`를 지우고 새 로직만 남긴다.

```ts
return verifyThenReport(cmd)
```

이전 분기에서 시작한 워크플로가 남았는지는 `DBOS.listWorkflows({ status: 'PENDING' })`로 확인한다.

## deprecated 표시와 기록

- 이전 로직에는 `/** @deprecated <정리 릴리스 조건> */` JSDoc을 단다. 새 코드가 그 로직을 부르면 ESLint `@typescript-eslint/no-deprecated`가 실패시킨다.
- 진행 중인 변경은 저장소의 `docs/migrations.md` 표에 기록한다. 열은 이름, 단계, 시작일, 정리 조건이다.
