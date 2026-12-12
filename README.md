# harness-for-bakjuna

bakjuna의 모든 저장소가 따르는 코딩·글쓰기·작업 규칙과, 그 규칙을 기계로 강제하는 설정 모음.

| 문서 | 다루는 것 |
|---|---|
| [CODING.md](CODING.md) | 스택, 에러 모델, 함수형 규칙, API 계약, UI 모션, 성능 |
| [WRITING.md](WRITING.md) | 문장 규칙. Dead man theory, 단서 처리, 구조 |
| [WORKFLOW.md](WORKFLOW.md) | 작업 단위, 커밋, 검증, 비밀값, 에이전트 협업 |
| [config/](config/) | ESLint flat config, tsconfig, gitignore, lefthook 템플릿 |

## 새 저장소에 적용

```bash
pnpm add -D github:bakjuna/harness-for-bakjuna   # 또는 workspace 경로
```

```js
// eslint.config.js
import { harness } from 'harness-for-bakjuna/eslint'
export default harness({ tsconfigRootDir: import.meta.dirname })
```

`config/gitignore.base`를 저장소의 `.gitignore` 맨 위에 붙이고, `config/lefthook.yml`을 루트에 복사한다.

## 우선순위

규칙이 충돌하면 저장소의 `AGENTS.md`가 이 저장소의 규칙을 덮는다. 덮어쓴 항목과 이유는 해당 `AGENTS.md`에 적는다.
