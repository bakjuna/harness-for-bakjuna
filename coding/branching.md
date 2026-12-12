# 분기는 switch로 쓴다

모든 분기는 `switch`로 쓰고, 마지막 `default`에서 `satisfies never`로 남은 경우가 없음을 타입으로 증명한다. 읽는 사람은 `case` 목록에서 갈 수 있는 길을 전부 본다.

- `if`, 삼항 연산자, early return 대신 `switch`를 쓴다. [eslint: `IfStatement`, `ConditionalExpression` 차단]
- 반환값이 없는 함수의 `case`는 `break`로 끝낸다. `switch` 뒤에 할 일은 그 일을 해야 하는 `case` 안으로 옮기거나 함수로 뺀다. [eslint: `case` 안의 빈 `return` 차단]
- `default`에는 `x satisfies never`를 둔다. [eslint: `satisfies never`가 빠진 `switch` 차단, `switch-exhaustiveness-check`]
- 불리언은 `case true`와 `case false`로 나눈다.
- JSX 조건부 렌더링도 `switch`를 담은 함수나 컴포넌트로 쓴다. [eslint: JSX 안의 `&&`, `||` 차단]
- 값이 없을 때의 기본값은 `??`로 채운다. `??`는 분기가 아닌 기본값 지정으로 본다.
- 같은 모양의 처리를 고르는 긴 `switch`(분류마다 처리 함수가 하나씩)는 `Record<유니온, 함수>` 표로 쓴다. 키가 빠지면 타입 검사가 잡으므로 `satisfies never`와 같은 보장을 준다.

## 판별 유니온

```ts
const statusLabel = (s: DeviceStatus): string => {
  switch (s.kind) {
    case 'on':
      return '켜짐'
    case 'off':
      return '꺼짐'
    case 'unknown':
      return '확인 필요'
    default:
      return s satisfies never
  }
}
```

## 불리언

```ts
const toggleLabel = (isOn: boolean): string => {
  switch (isOn) {
    case true:
      return '끄기'
    case false:
      return '켜기'
    default:
      return isOn satisfies never
  }
}
```

## 범위 조건

숫자 범위처럼 값으로 바로 나눌 수 없는 조건은 임계값 표와 `find`로 판별 값을 만들고, 그 값을 `switch`한다.

```ts
const tempBands = [
  { below: 20, band: 'cold' },
  { below: 30, band: 'ok' },
] as const
const bandOf = (c: number): 'cold' | 'ok' | 'hot' => tempBands.find((b) => c < b.below)?.band ?? 'hot'

const band = bandOf(cageTemp)
switch (band) {
  case 'cold':
    return notify('새장 온도 낮음')
  case 'ok':
    return ok(undefined)
  case 'hot':
    return notify('새장 온도 높음')
  default:
    return band satisfies never
}
```
