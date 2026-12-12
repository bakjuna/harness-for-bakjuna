# 글쓰기 규칙

README, 설계 문서, ADR, PR 설명, 작업 보고, 에이전트 응답에 적용한다. 커밋 메시지는 [workflow/commits.md](../workflow/commits.md)를 따른다.

| 문서 | 내용 |
|---|---|
| [dead-man-theory.md](dead-man-theory.md) | 행동을 쓰는 문장 |
| [disclaimers.md](disclaimers.md) | 단서를 다루는 법 |
| [ai-style.md](ai-style.md) | AI 문체 패턴, AI가 즐겨 쓰는 단어와 바꿔 쓸 말, 고치는 순서, 키보드 문자, lint 검사 항목 |
| [ai-style-en.md](ai-style-en.md) | 영어 글(커밋 메시지, 코드 주석, 영어 PR)의 AI 문체 패턴과 단어 |
| [sentences.md](sentences.md) | 결론 먼저, 문장, 구조, 상태 기록 |

문서를 쓴 뒤 `pnpm lint:md`로 키보드 밖 문자와 AI 문체 단어를 검사한다.
