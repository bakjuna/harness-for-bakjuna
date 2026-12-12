```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

무```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

중```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

단```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

변```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

경```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

배```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

포```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

버```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

과```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

버```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

잠```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

함```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

께```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

돌```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

아```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

동```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

안```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

도```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

깨```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

않```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

아```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

야```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

변```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

경```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

은```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

확```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

장```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

환```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

의```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

세```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

나```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

눠```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

내```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

보```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

내```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

고```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

직```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

은```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

까```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

표```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

를```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

달```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

고```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

남```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

긴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

B```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

A```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

P```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

I```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

B```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

워```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

크```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

플```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

1```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

확```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

장```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

컬```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

럼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

테```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

블```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

을```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

b```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

추```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

컬```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

럼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

유```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

엔```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

드```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

포```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

트```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

추```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

엔```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

드```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

포```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

트```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

헤```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

더```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

분```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

를```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

B```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

름```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

추```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

2```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

환```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

컬```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

럼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

쓰```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

고```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

읽```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

백```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

필```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

워```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

크```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

플```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

실```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

행```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

클```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

라```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

언```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

트```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

를```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

엔```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

드```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

포```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

트```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

환```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

분```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

워```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

크```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

플```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

모```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

두```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

끝```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

나```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

면```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

P```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

교```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

체```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

3```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

컬```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

럼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

삭```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

제```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

N```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

T```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

N```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

U```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

L```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

L```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

적```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

용```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

엔```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

드```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

포```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

트```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

삭```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

제```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

P```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

분```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

삭```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

제```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

|```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

각```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

직```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

와```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

동```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

실```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

행```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

될```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

수```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

있```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

어```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

야```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

환```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

모```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

든```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

턴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

퍼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

고```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

분```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

서```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

작```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

워```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

크```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

플```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

남```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

아```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

있```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

않```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

음```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

을```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

확```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

뒤```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

내```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

보```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

낸```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

B```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

z```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

z```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

k```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

마```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

그```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

레```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

션```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

파```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

일```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

하```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

나```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

단```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

계```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

하```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

나```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

속```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

파```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

일```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

름```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

x```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

_```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

_```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

접```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

두```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

어```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

를```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

붙```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

확```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

장```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

마```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

그```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

레```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

션```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

은```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

서```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

버```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

작```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

적```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

용```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

하```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

고```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

버```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

코```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

드```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

그```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

대```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

동```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

작```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

하```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

변```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

경```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

만```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

담```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

마```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

그```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

레```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

션```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

은```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

컬```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

럼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

삭```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

제```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

름```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

변```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

경```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

N```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

T```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

N```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

U```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

L```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

L```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

추```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

를```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

담```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

름```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

변```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

경```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

은```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

컬```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

럼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

추```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

양```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

쪽```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

쓰```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

백```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

필```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

읽```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

환```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

컬```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

럼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

삭```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

제```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

순```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

서```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

나```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

눈```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

A```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

P```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

I```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

엔```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

드```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

포```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

트```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

@```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

{```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

2```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

0```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

2```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

7```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

0```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

1```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

3```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

1```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

v```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

2```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

}```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

데```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

코```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

레```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

터```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

표```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

데```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

코```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

레```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

터```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

L```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

k```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

헤```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

더```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

를```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

붙```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

고```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

호```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

출```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

을```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

그```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

남```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

긴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

A```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

P```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

I```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

문```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

서```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

도```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

들```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

어```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

므```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

y```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

생```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

성```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

클```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

라```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

언```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

트```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

서```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

해```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

당```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

함```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

수```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

@```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

표```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

된```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

호```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

출```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

그```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

0```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

건```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

확```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

워```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

크```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

플```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

1```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

확```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

장```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

직```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

을```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

추```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

하```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

고```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

직```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

을```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

남```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

긴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

w```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

w```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

B```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

v```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

y```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

{```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

v```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

y```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

T```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

R```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

y```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

서```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

삭```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

제```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

b```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

}```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

2```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

환```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

분```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

작```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

워```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

크```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

플```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

모```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

두```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

끝```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

나```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

면```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

P```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

바```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

꾼```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

w```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

w```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

B```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

P```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

v```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

y```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

{```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

}```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

3```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

분```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

를```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

우```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

고```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

직```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

만```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

남```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

긴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

v```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

y```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

T```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

h```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

R```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

분```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

서```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

작```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

워```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

크```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

플```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

남```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

았```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

지```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

B```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

O```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

W```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

k```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

f```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

w```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

(```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

{```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

u```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

:```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

P```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

E```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

N```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

I```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

N```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

G```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

'```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

}```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

)```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

확```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

#```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

표```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

코```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

드```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

의```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

전```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

직```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

는```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

*```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

*```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

@```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

<```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

릴```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

스```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

조```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

건```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

>```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

*```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

J```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

D```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

을```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

단```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

E```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

S```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

L```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

@```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

y```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

l```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

p```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

e```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

가```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

새```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

코```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

드```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

서```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

그```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

직```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

을```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

부```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

르```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

면```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

실```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

패```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

킨```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

-```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

저```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

장```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

소```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

의```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

c```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

/```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

g```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

r```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

a```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

t```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

i```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

o```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

n```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

s```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

m```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

d```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

````ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

에```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

진```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

행```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

중```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

인```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

변```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

경```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

을```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

표```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

로```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

기```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

록```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

한```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

열```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

은```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

름```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

단```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

계```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

시```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

작```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

일```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

,```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

정```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

리```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

 ```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

조```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

건```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

이```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

다```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

.```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```


```ts
// 1. 확장: 새 로직을 patch로 추가하고 이전 로직을 남긴다
const patched = await DBOS.patch('verify-state-after-command')
switch (patched) {
  case true:
    return verifyThenReport(cmd)
  case false:
    return reportOnly(cmd) // @deprecated 정리 릴리스에서 삭제
  default:
    return patched satisfies never
}

// 2. 전환: 이전 분기로 시작한 워크플로가 모두 끝나면 patch를 deprecatePatch로 바꾼다
const patched = await DBOS.deprecatePatch('verify-state-after-command')

// 3. 정리: switch를 지우고 새 로직만 남긴다
return verifyThenReport(cmd)
```

