# API 계약

## 응답 봉투

HTTP 응답 본문은 모두 이 형태다. SSE 이벤트의 `data`도 같은 형태로 보낸다.

```ts
type Envelope<T, E> = { result: T | null; error: E | null }
```

성공이면 `{ result, error: null }`, 실패면 `{ result: null, error }`이다. HTTP 상태 코드는 에러의 `kind`로 정한다. 컨트롤러는 `Result` 또는 `ResultAsync`를 반환하고, 전역 인터셉터가 봉투로 바꾼다.

## 컨트롤러 입력도 monad

컨트롤러 인자는 `Result<Input, ValidationError>`로 받는다. 핸들러의 `@Endpoint({ body, params, query, response })` 데코레이터가 zod 스키마를 한곳에 선언하고, `@Input('body')` 같은 파라미터 데코레이터가 그 스키마로 검증한 결과를 Result로 넘긴다.

```ts
@Post()
@Endpoint({ body: createCommandSchema, response: commandResultSchema })
create(@Input('body') input: Result<CreateCommand, AppError>) {
  return input.asyncAndThen(this.commands.create)
}
```

## OpenAPI와 클라이언트

- OpenAPI 문서는 `@Endpoint` 메타데이터에서 생성한다. 응답 스키마는 봉투로 감싸서 내보낸다.
- `@hey-api/openapi-ts`가 SDK를 생성하고, 같은 `gen` 명령의 다음 단계가 모든 SDK 함수를 `ResultAsync<T, ApiError>`로 감싼 모듈을 생성한다.
- 앱 코드는 감싼 모듈을 import한다. [eslint: 생성 SDK 직접 import 차단]
- `ApiError`는 봉투의 `error`를 `server` 분기로, fetch 실패를 `network` 분기로 담는다.
