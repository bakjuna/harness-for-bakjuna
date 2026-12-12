# 코딩 규칙

강제 수준은 세 단계다. **[lint]** 는 ESLint가 막고, **[type]** 은 타입 검사가 막고, **[review]** 는 리뷰어(사람 또는 에이전트)가 막는다.

## 1. 스택

항상 그 시점의 최신 LTS 또는 최신 stable을 쓴다. 버전을 올릴 때는 `pnpm view <pkg> version`으로 확인하고 lockfile을 같이 커밋한다.

| 영역 | 선택 |
|---|---|
| 런타임 | Node.js 최신 LTS (`mise.toml`로 고정), pnpm workspace |
| 언어 | TypeScript, `strict` + `noUncheckedIndexedAccess` + `exactOptionalPropertyTypes` |
| 서버 | NestJS |
| DB | PostgreSQL + drizzle-orm / drizzle-kit |
| 클라이언트 | Vite, React, TanStack Router / Query / Form |
| 3D | three.js + @react-three/fiber + drei |
| 시간 | luxon. `Date` 산술과 `Date.now()` 직접 호출은 금지 [lint] |
| 에러 | neverthrow |
| 검증 | zod |
| API 클라이언트 | hey-api (`@hey-api/openapi-ts`) 생성 + Result 래핑 |
| 모션 | motion (framer-motion 후속), View Transitions API |
| 테스트 | vitest |

## 2. 에러 모델: 모든 함수는 Result를 돌려준다

실패할 수 있는 모든 함수는 `Result<T, E>` 또는 `ResultAsync<T, E>`를 반환한다. 실패 경로가 없는 순수 함수도 다른 Result와 조합될 때는 `ok()`로 감싸 체인에 올린다.

- `throw`를 금지한다 [lint]. 예외를 던지는 외부 라이브러리는 경계에서 `Result.fromThrowable` / `ResultAsync.fromPromise`로 한 번 감싼다.
- `try/catch`는 `src/**/adapters/**` 경계 파일에만 둔다 [lint].
- 반환된 Result는 반드시 소비한다 (`eslint-plugin-neverthrow`의 `must-use-result`) [lint].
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

React 컴포넌트는 JSX를 반환하는 React의 계약을 따른다. 컴포넌트 안에서 호출하는 데이터·계산 함수는 Result를 반환하고, 컴포넌트는 `match`로 화면 분기만 한다.

## 3. 함수형 규칙

- `let`과 `var`를 금지한다 [lint]. 누적은 `reduce`, 분기는 삼항·`match`·조기 반환 함수로 표현한다.
- 매개변수 재할당과 객체 변형을 금지한다 [lint]. 갱신은 스프레드 또는 `structuredClone` 이후 새 값으로 만든다. three.js 객체처럼 변형이 성능상 필요한 경우는 §7을 따른다.
- `class`는 NestJS의 provider·controller·module과 three.js 확장에만 쓴다. 도메인 로직은 함수와 타입으로 작성한다 [review].
- 루프는 `map / filter / reduce / flatMap`을 쓴다. `for`문은 프레임 루프 등 측정으로 증명된 hot path에만 쓴다 [review].
- 인자 3개 이상은 객체 하나로 받는다 [review].

### Fluent DSL

여러 단계를 거치는 구성은 체이닝 빌더로 표현한다. 빌더는 불변이다. 메서드마다 새 빌더를 반환하고, 마지막 `build()`가 `Result`를 반환한다.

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
- 클라이언트: 서버 상태는 TanStack Query, 로컬 파생 상태는 `useSyncExternalStore` 기반 스토어로 둔다. `useEffect`로 상태를 동기화하는 대신 파생값을 계산한다 [review].
- 실시간 갱신은 SSE를 Query 캐시에 `setQueryData`로 흘려 넣는다.

## 5. API 계약

### 응답 봉투

모든 HTTP 응답 본문은 하나의 형태다.

```ts
type Envelope<T, E> = { result: T | null; error: E | null }
```

성공이면 `{ result, error: null }`, 실패면 `{ result: null, error }`. HTTP 상태 코드는 에러 `kind`에서 결정한다. 컨트롤러는 `ResultAsync`를 반환하고, 전역 인터셉터가 봉투로 변환한다.

### 컨트롤러 입력도 monad

컨트롤러 인자는 원시 DTO가 아니라 `Result<Input, ValidationError>`로 받는다. zod 스키마를 받는 커스텀 파라미터 데코레이터(`@Input(schema)`)가 검증 결과를 Result로 넘긴다. 컨트롤러는 `andThen`으로 서비스에 이어 붙인다.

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

- 상태 전환은 모두 애니메이션한다. 레이아웃 변화는 `motion`의 `layout` / `layoutId`로 morph하고, 라우트 전환은 View Transitions API를 쓴다.
- 기본 지속시간 180–320ms, 스프링 우선. `prefers-reduced-motion`에서는 opacity 전환만 남긴다.
- 애니메이션은 `transform`과 `opacity`만 건드린다. `width/height/top/left`는 `layout` 애니메이션으로 대체한다.

## 7. 성능

- 3D는 `frameloop="demand"`를 기본으로 하고 `invalidate()`로 갱신한다.
- 재질별 지오메트리 병합, 반복 메시는 `InstancedMesh`, 텍스처는 KTX2.
- `useFrame` 내부와 프레임마다 도는 코드는 할당을 피한다. 이 구간은 미리 만든 `Vector3` 등을 재사용하는 변형을 허용하고, 해당 함수 위에 `// hot-path:` 주석으로 이유를 적는다 [review].
- 번들: 라우트 단위 lazy, 3D 씬은 별도 chunk.
- 서버: N+1 쿼리 금지 [review], drizzle의 `with` 관계 쿼리 또는 조인 사용.

## 8. 비밀값

- `.env*`, `*.pem`, `*.key`, `secrets/`, DB 덤프, HA `.storage`는 `.gitignore`로 막는다. `.env.example`만 커밋한다.
- pre-commit 훅에서 gitleaks로 스테이징 영역을 검사한다.
- 런타임 비밀값은 zod로 검증한 `env` 모듈 하나를 통해서만 읽는다. `process.env` 직접 접근은 그 모듈에서만 허용한다 [lint].
- 로그에는 토큰·세션·자격증명을 남기지 않는다. 로거에 redact 경로를 설정한다.

## 9. 테스트와 검증

- 도메인 함수는 단위 테스트, 컨트롤러는 Nest testing module로 봉투 형태까지 검증한다.
- 완료 기준은 `pnpm check` (typecheck + lint + test + build) 통과다. CI와 pre-push 훅이 같은 명령을 실행한다.
