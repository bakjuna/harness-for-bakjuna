# 타입은 zod 스키마에서 만든다

데이터 구조를 나타내는 타입은 zod 스키마를 먼저 쓰고 `z.infer`로 얻는다. 스키마 하나가 런타임 검증, TypeScript 타입, OpenAPI 문서를 함께 만든다.

```ts
export const deviceSchema = z.object({ id: z.string(), room: roomSchema, status: deviceStatusSchema })
export type Device = z.infer<typeof deviceSchema>
```

- `interface` 대신 zod 스키마를 쓴다. 라이브러리 타입 확장(`declare module`) 안의 `interface`는 그 라이브러리의 방식을 따른다. [eslint: `TSInterfaceDeclaration` 차단]
- `type` 별칭은 `z.infer`, `z.input`, `z.output`이나 스키마에서 파생한 타입에 쓴다. [review]
- 함수 포트처럼 zod로 표현하기 어려운 타입은 `z.function()`이나 제네릭 `type`으로 쓰고, 파일 이름을 `*.types.ts`로 둔다.
- 스키마와 그 타입은 `domain/` 아래 같은 파일에 둔다.
- 외부 입력(HTTP, 메신저, HA 이벤트, 환경 변수)은 받는 코드(controller, 어댑터, `env.ts`)에서 스키마로 `safeParse`해 Result로 바꾼다.
