# 영어 글의 AI 문체

커밋 메시지, 코드 주석, 영어 README와 PR 설명에 적용한다. 대상을 직접 쓰는 기준과 고치는 순서는 [ai-style.md](ai-style.md)와 같다.

<!-- lint-words-off -->

## 패턴

| 패턴 | 예 | 고치는 법 |
|---|---|---|
| 부정 대구 | "It's not a bug, it's a design flaw.", "not just fast but reliable", "Not X. Not Y. Just Z." | 주장 하나를 평서문으로 쓴다. |
| 목적어에 붙인 no | "It changes no behavior." | "It doesn't change behavior." |
| be 동사 회피 | serves as, stands as, functions as, represents, boasts, features | is, are, has |
| 꼬리 분석 | ", highlighting the need for ...", ", ensuring ...", ", reflecting ..." | 지운다. 사실이 더 있으면 새 문장으로 쓴다. |
| 3항 나열 | "fast, reliable, and secure" | 근거가 있는 항목만 쓴다. |
| 자문자답 | "The result? A 40% drop." | "Latency dropped 40%." |
| 조각 문장 | "Not a detail. A design decision.", "Full stop." | 한 문장으로 합친다. |
| 세미콜론과 콜론으로 뜸 들이기 | "X exists in theory; in practice, Y." | but, because로 잇는다. |
| 예고 | "Here's the thing", "Let's dive in", "Let's break this down", "It's worth noting that" | 지운다. |
| 가상의 반론 | "A tempting approach would be ...", "You might think ...", "To be clear" | 지운다. |
| 의의 부풀리기 | "plays a key role", "marks a pivotal moment", "a testament to" | 한 일을 쓴다. |
| 얼버무림 | "could potentially", "might arguably", "can help to" | 확인한 범위를 쓴다. |
| 균형 맞추기 | "While X has challenges, it also offers opportunities." | 입장 하나와 근거를 쓴다. |
| 출처 없는 권위 | "Experts argue", "Industry reports suggest" | 출처를 쓰거나 지운다. |
| 맺음 | "In conclusion", "In summary", "Overall", "Ultimately" | 지운다. |
| 챗봇 잔재 | "Great question!", "You're absolutely right", "I hope this helps", "Want me to ...?", "Let me know if ..." | 지운다. |
| 문서에 대해 쓰는 문장 | "This section covers ...", "The table below compares ..." | 지우고 내용을 쓴다. |
| 지어낸 용어와 약어 | "supervision paradox", `initialVerification`을 "IV"로 줄임 | 풀어 쓰거나 처음 쓰는 자리에서 정의한다. |
| 서식 | Title Case 제목, 굵은 라벨 불릿, 이모지, 구분선, 줄표 | sentence case 제목, 평서문, 쉼표와 마침표 |

## 단어

idempotent, race condition처럼 뜻이 정해진 기술 용어는 그대로 쓴다.

| AI가 쓰는 말 | 바꿔 쓸 말 |
|---|---|
| delve, dive deep, deep dive | read, look at, examine |
| leverage, utilize, harness | use |
| streamline | 줄인 단계를 쓴다. "remove the manual export step" |
| robust, solid | 통과한 조건을 쓴다. "retries 3 times on timeout" |
| seamless, seamlessly | 지운다. |
| comprehensive | 다루는 범위를 쓴다. "covers login, logout, and token refresh" |
| crucial, pivotal, key, vital, essential | 지운다. |
| enhance, bolster, foster | 바뀐 수치와 함께 improve, add, help |
| showcase, highlight, underscore, emphasize | show. 또는 지운다. |
| intricate, meticulous, vibrant, rich, valuable, enduring | 지운다. |
| tapestry, landscape, realm, journey, ecosystem, testament | 지운다. |
| align with | match, follow |
| garner | get |
| additionally, moreover, furthermore, notably, importantly | 지운다. 필요하면 also. |
| genuinely, honestly, plainly, deliberately, fundamentally, arguably, clearly, obviously | 지운다. |
| quietly, silently | "without logging", "without an error" |
| honest take, to be honest | 지운다. |
| the unlock, the crux, the trap, the catch, full stop | 지우고 내용을 쓴다. |
| load-bearing | "X depends on it", "removing it breaks X" |
| seam | 만나는 두 모듈을 쓴다. "where the controller calls the adapter" |
| substrate, spine, backbone | 그 시스템과 모듈의 이름을 쓴다. |
| gate, gated | check, condition, "runs only when ..." |
| blast radius, impact surface | 영향받는 파일과 사용자 수를 쓴다. |
| fan out | run in parallel |
| belt and suspenders | 겹친 검사 두 개를 각각 쓴다. |
| smoking gun | 원인을 보여 주는 로그와 값을 쓴다. |
| footgun, sharp edge | 실수하는 조건과 결과를 쓴다. |
| first-class, first-class citizen | supported, built in |
| surface | public API, exported functions. 동사는 show, report. |
| source of truth | 기준이 되는 표와 파일의 이름을 쓴다. "`devices` table is the reference" |
| wire up, plumb, thread through | connect, register, pass as an argument |
| surgical, minimal, targeted | 바꾼 파일과 줄 수를 쓴다. |
| sanity check | 실행한 명령을 쓴다. |
| verdict | result |
| carries | contains, has |
| escape hatch | override, workaround |
| under the hood | internally |
| rabbit hole, yak shaving | side task |
| low-hanging fruit | easy fix |
| mental model | 지운다. 또는 설명을 쓴다. |

## 고친 예

| 고칠 글 | 고친 글 |
|---|---|
| `enhance robustness of the cache layer` | `expire cached device state after 30 seconds` |
| `// This function serves as the load-bearing entry point for the sync flow.` | `// Called by the scheduler every 30 seconds.` |
| `// Carefully handle the edge case to ensure seamless behavior.` | `// Return the cached row when the HA request times out.` |
| This PR isn't just a refactor, it's a comprehensive overhaul that streamlines the sync pipeline. | This PR moves retry logic from 4 callers into `sync.adapter.ts` and deletes 120 duplicated lines. |

<!-- lint-words-on -->

## 검사

`pnpm lint:md`가 md 파일의 영어 단어 일부를 찾는다. 찾는 단어와 결과는 [ai-style.md](ai-style.md)의 "검사" 절에 있다.
