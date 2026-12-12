# harness-for-bakjuna

bakjuna의 저장소들이 따르는 코딩, 글쓰기, 작업 규칙과, 그 규칙을 `pnpm check`와 git 훅으로 검사하는 설정을 모은 저장소다.

| 폴더 | 들어 있는 문서 |
|---|---|
| [coding/](coding/README.md) | 스택, 분기, 에러, 함수형, reactive, API 규약, DBOS 워크플로, 무중단 마이그레이션, UI 모션, 성능, 정적분석, 테스트, 비밀값 |
| [writing/](writing/README.md) | Dead man theory, 단서, AI 문체(한글, 영어), 키보드 문자, 문장과 구조 |
| [workflow/](workflow/README.md) | 작업 단위, 커밋, 검증, 승인, 에이전트 협업 |
| [config/](config/) | biome, ESLint, archlint, tsconfig, gitignore, lefthook, commit-msg, md 문자와 단어 검사 |

새 규칙은 주제에 맞는 폴더에 파일 하나로 추가하고, 그 폴더 `README.md`의 표에 한 줄을 넣는다.

## 새 저장소에 적용하기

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

NestJS 앱 루트에는 `config/archlint.nestjs.yaml`을, React 앱 루트에는 `config/archlint.react.yaml`을 `.archlint.yaml`로 복사한다.

## 저장소별 예외

저장소의 `AGENTS.md`에 쓴 규칙이 이 저장소의 규칙보다 우선한다. 덮어쓴 항목과 이유는 그 `AGENTS.md`에 남긴다.

## 이 저장소의 훅

```bash
git config core.hooksPath .githooks
```

pre-commit 훅은 md 검사와 gitleaks를, commit-msg 훅은 커밋 메시지 형식 검사를 실행한다.
