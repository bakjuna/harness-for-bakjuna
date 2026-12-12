# harness-for-bakjuna

bakjuna의 저장소들이 따르는 코딩, 글쓰기, 작업 규칙과 이를 검사하는 설정을 모은 저장소다.

## 문서

| 폴더 | 내용 |
|---|---|
| [coding/](coding/README.md) | 스택, 에러 처리, 함수형 규칙, API 계약, UI 모션, 성능, 정적분석, 비밀값, 테스트 |
| [writing/](writing/README.md) | Dead man theory, 단서, AI 문체 걷어내기, 문장과 구조 |
| [workflow/](workflow/README.md) | 작업 단위, 커밋, 검증, 승인, 에이전트 협업 |
| [config/](config/) | biome, ESLint, archlint, tsconfig, gitignore, lefthook, commit-msg 설정 |

규칙 문서 하나는 주제 하나를 다룬다. 새 규칙은 해당 폴더에 파일을 추가하고 그 폴더의 `README.md` 목록에 한 줄을 넣는다.

## 새 저장소에 적용

```bash
pnpm add -D harness-for-bakjuna@link:../harness-for-bakjuna
cp ../harness-for-bakjuna/config/biome.json ../harness-for-bakjuna/config/lefthook.yml .
cat ../harness-for-bakjuna/config/gitignore.base >> .gitignore
```

```js
// eslint.config.js
import { harness } from 'harness-for-bakjuna/eslint'
export default harness({ tsconfigRootDir: import.meta.dirname })
```

archlint 설정은 앱마다 둔다. `config/archlint.nestjs.yaml`과 `config/archlint.react.yaml`을 각 앱 루트에 `.archlint.yaml`로 복사한다.

## 저장소별 예외

규칙이 충돌하면 각 저장소의 `AGENTS.md`가 이긴다. 덮어쓴 항목과 이유는 그 `AGENTS.md`에 쓴다.

## 이 저장소의 훅

```bash
git config core.hooksPath .githooks
```

pre-commit 훅이 md 문자 검사와 gitleaks를, commit-msg 훅이 커밋 메시지 형식을 검사한다.
