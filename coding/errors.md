# 실패는 Result로 반환한다

실패할 수 있는 함수는 `Result<T, E>` 또는 `ResultAsync<T, E>`를 반환한다. 실패 경로가 없는 순수 함수를 Result 체인에 섞을 때는 `ok()`로 감싼다.

- 실패는 `err(...)`로 반환한다. [eslint: `throw` 차단]
- 예외를 던지는 외부 라이브러리는 경계 파일(`**/adapters/**`, `*.adapter.ts`)에서 `Result.fromThrowable` 또는 `ResultAsync.fromPromise`로 감싼다. `try/catch`도 경계 파일에 둔다. [eslint]
- 반환받은 Result는 `match`, `andThen`, `map`으로 소비한다. [eslint: `neverthrow/must-use-result`]
- `_unsafeUnwrap`은 테스트 파일에서 쓴다. [eslint]
- 에러 타입은 `kind` 필드로 구분하는 판별 유니온으로 정의하고, 사람이 읽을 문장은 `message`에 담는다.

```ts
type DeviceError =
  | { kind: 'device.not_found'; deviceId: string; message: string }
  | { kind: 'device.unreachable'; deviceId: string; message: string }

const findDevice = (id: string): ResultAsync<Device, DeviceError> =>
  repo.byId(id).andThen((row) => {
    switch (row) {
      case null:
        return err({ kind: 'device.not_found', deviceId: id, message: `${id} 없음` })
      default:
        return ok(toDevice(row))
    }
  })
```

`null`과 객체를 나누는 `switch`에서는 `default`가 객체 분기를 맡아 값을 반환한다. `satisfies never` 없이 `default`로 값을 반환하는 `switch`는 `null`, `undefined` 판별에만 쓴다.

React 컴포넌트는 React가 요구하는 대로 JSX를 반환한다. 컴포넌트가 부르는 데이터 함수와 계산 함수가 Result를 반환하고, 컴포넌트는 `match`로 그릴 화면을 고른다.
