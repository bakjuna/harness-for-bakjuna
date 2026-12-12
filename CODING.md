# 코딩 규칙

규칙 끝의 `[lint]`는 ESLint, `[type]`은 타입 검사, `[review]`는 리뷰어(사람 또는 에이전트)가 잡는다.

## 1. 스택

그 시점의 최신 LTS 또는 stable을 쓴다. 버전을 올릴 때는 `pnpm view <pkg> version`으로 확인하고 lockfile을 같이 커밋한다.

| 영역 | 선택 |
|---|---|
| 런타임 | Node.js 최신 LTS (`mise.toml`로 고정), pnpm workspace |
| 언어 | TypeScript, `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes` |
| 서버 | NestJS |
| DB | PostgreSQL + drizzle-orm / drizzle-kit |
| 클라이언트 | Vite, React, TanStack Router / Query / Form |
| 3D | three.js + @react-three/fiber + drei |
| 시간 | luxon `DateTime` [lint: `new Date`, `Date.now` 차단] |
| 에러 | neverthrow |
| 검증 | zod |
| API 클라이언트 | hey-api (`@hey-api/openapi-ts`) 생성 + Result 래핑 |
| 모션 | motion (framer-motion 후속), View Transitions API |
| 테스트 | vitest |

## 2. 에러는 Result로 반환

실패할 수 있는 함수는 `Result<T, E>` 또는 `ResultAsync<T, E>`를 반환한다. 실패 경로가 없는 순수 함수는 Result 체인에 섞을 때 `ok()`로 감싼다.

- 실패는 `err(...)`로 반환한다 [lint: throw 차단]. 예외를 던지는 외부 라이브러리는 경계에서 `Result.fromThrowable` / `ResultAsync.fromPromise`로 감싼다.
- `try/catch`는 `src/**/adapters/**` 경계 파일에 둔다 [lint].
- 반환된 Result는 소비한다 (`eslint-plugin-neverthrow`의 `must-use-result`) [lint].
- `_unsafeUnwrap`은 테스트에서만 쓴다 [lint].
- 에러는 판별 유니온으로 정의한다. `kind` 필드로 구분하고, 사람이 읽을 메시지는 `message`에 둔다.

```ts
type DeviceError =
  | { kind: 'device.not_found'; deviceId: string; message: string }
  | { kind: 'device.unreachable'; deviceId: string; message: string }

const findDevice = (id: string): ResultAsync<Device, DeviceError> =>
  repo.byId(id).andThen((row) =>
    row ? ok(toDevice(row)) : err({ kind: 'device.not_found', deviceId: id, message: `${id} 없음` }),
  )
```

React 컴포넌트는 JSX를 반환한다. 컴포넌트가 호출하는 데이터·계산 함수가 Result를 반환하고, 컴포넌트는 `match`로 화면을 고른다.

## 3. 함수형 규칙

- 변수는 `const`로 선언한다 [lint: let/var 차단]. 누적은 `reduce`, 분기는 삼항·`match`·조기 반환 함수로 표현한다.
- 갱신은 스프레드로 새 값을 만든다 [lint: 매개변수 변형 차단]. three.js 객체처럼 성능 때문에 변형해야 하면 §7을 따른다.
- `class`는 NestJS provider, controller, module과 three.js 확장에 쓴다. 도메인 로직은 함수와 타입으로 쓴다 [review].
- 반복은 `map`, `filter`, `reduce`, `flatMap`으로 쓴다. `for`문은 측정으로 확인한 hot path에 쓴다 [review].
- 인자가 3개 이상이면 객체 하나로 받는다 [review].

### Fluent DSL

여러 단계로 조립하는 값은 체이닝 빌더로 만든다. 빌더 메서드는 새 빌더를 반환하고, 마지막 `build()`가 `Result`를 반환한다.

```ts
const command = commandOf('home.set_light')
  .target('living_room_main')
  .args({ state: 'off' })
  .expiresIn({ seconds: 30 })
  .dryRun()
  .build() // Result<Command, CommandBuildError>
```

## 4. Reactive

- 서버: 이벤트·상태 스트림은 RxJS `Observable`로 노출한다. HA 상태 동기화, 작업 큐 진행률, SSE가 해당한다. Observable 경계에서 값은 `Result`를 담아 흘린다 (`Observable<Result<T, E>>`).
- 클라이언트: 서버 상태는 TanStack Query, 로컬 상태는 `useSyncExternalStore` 기반 스토어에 둔다. 다른 상태에서 나오는 값은 렌더 중에 계산한다 [review].
- 실시간 갱신은 SSE를 Query 캐시에 `setQueryData`로 흘려 넣는다.

## 5. API 계약

### 응답 봉투

HTTP 응답 본문은 모두 이 형태다.

```ts
type Envelope<T, E> = { result: T | null; error: E | null }
```

성공이면 `{ result, error: null }`, 실패면 `{ result: null, error }`. HTTP 상태 코드는 에러 `kind`에서 결정한다. 컨트롤러는 `ResultAsync`를 반환하고, 전역 인터셉터가 봉투로 변환한다.

### 컨트롤러 입력도 monad

컨트롤러 인자는 `Result<Input, ValidationError>`로 받는다. zod 스키마를 받는 커스텀 파라미터 데코레이터(`@Input(schema)`)가 검증 결과를 Result로 넘긴다. 컨트롤러는 `andThen`으로 서비스에 이어 붙인다.

```ts
@Post()
create(@Input(createCommandSchema) input: Result<CreateCommand, ValidationError>) {
  return input.asyncAndThen(this.commands.create)
}
```

### 클라이언트

- OpenAPI 스펙은 서버(`@nestjs/swagger`)에서 생성해 커밋한다.
- `@hey-api/openapi-ts`로 SDK를 생성하고, 같은 생성 단계에서 모든 SDK 함수를 `ResultAsync<T, ApiError>`로 래핑한 모듈을 내보낸다. 앱 코드는 래핑된 모듈만 import한다 [lint: no-restricted-imports].
- 봉투의 `error`는 `ApiError`의 `server` 분기로, 네트워크 실패는 `network` 분기로 매핑한다.

## 6. UI 모션

- 상태가 바뀌는 곳에는 전환 애니메이션을 넣는다. 레이아웃 변화는 `motion`의 `layout` / `layoutId`로 morph하고, 라우트 전환은 View Transitions API를 쓴다.
- 기본 지속시간 180–320ms, 스프링 우선. `prefers-reduced-motion`에서는 opacity 전환만 남긴다.
- 애니메이션은 `transform`과 `opacity`로 만든다. 크기와 위치 변화는 `layout` 애니메이션으로 처리한다.

## 7. 성능

- 3D는 `frameloop="demand"`를 기본으로 하고 `invalidate()`로 갱신한다.
- 재질별 지오메트리 병합, 반복 메시는 `InstancedMesh`, 텍스처는 KTX2.
- `useFrame` 안처럼 매 프레임 도는 코드는 미리 만든 `Vector3` 등을 재사용한다. 이 구간은 변형을 허용하고, 함수 위에 `// hot-path:` 주석으로 이유를 쓴다 [review].
- 번들: 라우트 단위 lazy, 3D 씬은 별도 chunk.
- 서버: 연관 데이터는 drizzle `with` 관계 쿼리나 조인으로 한 번에 읽는다 [review].

## 8. 비밀값

- `.env*`, `*.pem`, `*.key`, `secrets/`, DB 덤프, HA `.storage`는 `.gitignore`에 넣는다. 커밋하는 env 파일은 `.env.example` 하나다.
- pre-commit 훅에서 gitleaks로 스테이징 영역을 검사한다.
- 런타임 비밀값은 zod로 검증하는 `env` 모듈에서 읽는다. `process.env`는 그 모듈에서만 접근한다 [lint].
- 로거에 redact 경로를 설정해 토큰, 세션, 자격증명을 가린다.

## 9. 테스트와 검증

- 도메인 함수는 단위 테스트, 컨트롤러는 Nest testing module로 봉투 형태까지 검증한다.
- `pnpm check`(typecheck, lint, test, build)가 통과하면 완료다. CI와 pre-push 훅이 같은 명령을 실행한다.
