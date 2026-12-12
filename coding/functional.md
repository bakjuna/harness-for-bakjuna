# 함수형 규칙

## remeda

배열, 객체, 문자열 변환은 remeda로 쓴다. 여러 단계를 거치는 변환은 `pipe`로 잇고 데이터를 마지막 인자로 받는(data-last) 함수를 넘긴다. [review]

```ts
import { filter, groupBy, map, pipe, sortBy } from 'remeda'

const lightsByRoom = pipe(
  devices,
  filter((d) => d.category === 'light'),
  sortBy((d) => d.name),
  groupBy((d) => d.room),
)
```

| 하려는 일 | remeda |
|---|---|
| 그룹, 인덱스 | `groupBy`, `indexBy`, `partition` |
| 정렬, 고유값 | `sortBy`, `uniqueBy` |
| 객체 키 다루기 | `pick`, `omit`, `mapValues`, `entries`, `fromEntries` |
| 합계, 범위 | `sumBy`, `range`, `chunk` |
| 비교, 판별 | `isDeepEqual`, `isNonNullish` |

remeda 함수가 없는 변환이나 `useFrame` 같은 hot path는 네이티브 메서드나 `for`문을 쓴다.

## 선언과 갱신

- 변수는 `const`로 선언한다. [biome, eslint: `let`, `var` 차단]
- 누적은 `reduce`로 쓴다.
- 객체와 배열은 스프레드로 새 값을 만들어 갱신한다. [eslint: 매개변수 변형 차단]
- 반복은 remeda 함수나 `map`, `filter`, `reduce`, `flatMap`으로 쓴다. `for`문은 측정으로 확인한 hot path에 쓴다. [biome: `forEach` 차단, review]
- 인자가 3개 이상이면 객체 하나로 받는다. [archlint: long parameter list]

## class를 쓰는 곳

`class`는 NestJS provider, controller, module, DBOS 워크플로, three.js 확장에 쓴다. 도메인 로직은 함수와 zod 스키마로 쓴다. 클래스 파일 규칙과 이름은 [architecture.md](architecture.md)를 따른다. [review]

## Fluent DSL

여러 단계로 조립하는 값은 체이닝 빌더로 만든다. 빌더 메서드는 매번 새 빌더를 반환하고, 마지막 `build()`가 `Result`를 반환한다.

```ts
const command = commandOf('home.set_light')
  .target('living_room_main')
  .args({ state: 'off' })
  .expiresIn({ seconds: 30 })
  .dryRun()
  .build() // Result<Command, CommandBuildError>
```

## 시간

시간 값은 luxon `DateTime`으로 만든다. 현재 시각은 주입받은 `clock()`에서 얻고, 테스트는 `clock()`을 고정값으로 바꾼다. [eslint: `new Date`, `Date.now` 차단]
