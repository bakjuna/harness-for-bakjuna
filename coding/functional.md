# 함수형 규칙

## 선언과 갱신

- 변수는 `const`로 선언한다. [biome, eslint: `let`, `var` 차단]
- 누적은 `reduce`로, 분기는 삼항 연산자나 `match`나 조기 반환 함수로 쓴다.
- 객체와 배열은 스프레드로 새 값을 만들어 갱신한다. [eslint: 매개변수 변형 차단]
- 반복은 `map`, `filter`, `reduce`, `flatMap`으로 쓴다. `for`문은 측정으로 확인한 hot path에 쓴다. [review]
- 인자가 3개 이상이면 객체 하나로 받는다. [review]

## class를 쓰는 곳

`class`는 NestJS provider, controller, module과 three.js 확장에 쓴다. 도메인 로직은 함수와 타입으로 쓴다. [review]

## Fluent DSL

여러 단계로 조립하는 값은 체이닝 빌더로 만든다. 빌더 메서드는 새 빌더를 반환하고, 마지막 `build()`가 `Result`를 반환한다.

```ts
const command = commandOf('home.set_light')
  .target('living_room_main')
  .args({ state: 'off' })
  .expiresIn({ seconds: 30 })
  .dryRun()
  .build() // Result<Command, CommandBuildError>
```

## 시간

시간은 luxon `DateTime`으로 다룬다. 현재 시각은 주입받은 `clock()`에서 얻어 테스트에서 고정할 수 있게 한다. [eslint: `new Date`, `Date.now` 차단]
