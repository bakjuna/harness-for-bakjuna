# harness-for-bakjuna

bakjuna의 저장소들이 따르는 코딩, 글쓰기, 작업 규칙과 이를 검사하는 설정.

| 문서 | 다루는 것 |
|---|---|
| [CODING.md](CODING.md) | 스택, 에러 처리, 함수형 규칙, API 계약, UI 모션, 성능, 비밀값 |
| [WRITING.md](WRITING.md) | Dead man theory, 단서, AI 문체 걷어내기, 문장과 구조 |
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

## 저장소별 예외

규칙이 충돌하면 각 저장소의 `AGENTS.md`가 이긴다. 덮어쓴 항목과 이유는 그 `AGENTS.md`에 쓴다.
