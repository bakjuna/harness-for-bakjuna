# 커밋

커밋 메시지는 영어 한 문장으로 쓰고, 소문자 동사 원형으로 시작한다.

| 고칠 메시지 | 고친 메시지 |
|---|---|
| `feat(api): add passkey login` | `add passkey login to the API` |
| `Added device list.` | `add the device list endpoint` |
| `Fix lint. Update docs.` | `fix lint errors in the twin module` |
| `패스키 로그인 추가` | `add passkey login` |

- 첫 단어는 소문자 동사 원형이다(add, fix, move, remove, rename, update).
- 단어는 [writing/ai-style-en.md](../writing/ai-style-en.md)의 표를 따른다.
- 메시지는 제목 한 줄로 끝낸다. 바꾼 이유가 길면 PR 설명이나 ADR에 쓴다.
- `Co-Authored-By:` 같은 트레일러는 메시지 아래에 붙일 수 있다.
- `config/commit-msg.sh`가 commit-msg 훅에서 형식을 검사한다.

## 훅

| 훅 | 실행 |
|---|---|
| pre-commit | gitleaks, biome와 ESLint(스테이징 파일), md 검사 |
| commit-msg | `config/commit-msg.sh` |
| pre-push | `pnpm check` |
