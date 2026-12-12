# API 규약

## 응답 봉투

서버는 모든 HTTP 응답 본문과 SSE 이벤트 `data`를 `{ result, error }` 봉투로 보낸다. 성공하면 `result`에 값을, `error`에 `null`을 넣고, 실패하면 반대로 넣는다. HTTP 상태 코드는 에러의 `kind`로 정한다.

```ts
type Envelope<T, E> = { result: T | null; error: E | null }
```

컨트롤러는 `Result` 또는 `ResultAsync`를 반환하고 전역 인터셉터가 그 값을 봉투로 바꾼다.

## 컨트롤러 입력

컨트롤러는 입력을 `Result<Input, AppError>`로 받는다. 핸들러의 `@Endpoint({ body, params, query, response })`가 zod 스키마를 한곳에 선언한다. `@Input('body')` 파라미터 데코레이터는 그 스키마로 검증한 결과를 Result로 넘긴다.

```ts
@Post()
@Endpoint({ body: createCommandSchema, response: commandResultSchema })
create(@Input('body') input: Result<CreateCommand, AppError>) {
  return input.asyncAndThen(this.commands.create)
}
```

## OpenAPI와 클라이언트

- 서버의 `openapi` 스크립트가 `@Endpoint` 메타데이터에서 OpenAPI 문서를 만든다. 응답 스키마는 봉투로 감싸 기록한다.
- `gen` 스크립트는 `@hey-api/openapi-ts`로 SDK를 생성한 뒤, 이어서 모든 SDK 함수를 `ResultAsync<T, ApiError>`로 감싼 모듈을 생성한다.
- 앱 코드는 감싼 모듈을 import한다. 생성 SDK를 직접 import하는 코드는 저장소 `eslint.config.js`의 `no-restricted-imports`가 막는다([repo-setup.md](../workflow/repo-setup.md)). [eslint]
- `ApiError`는 봉투의 `error`를 `server` 분기에, fetch 실패를 `network` 분기에 담는다.
