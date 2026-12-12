# 비밀값

- 원본은 1Password에 둔다. 로컬은 `.env`, 배포 환경은 플랫폼 변수(Railway Variables)로 주입한다.
- `config/gitignore.base`를 `.gitignore` 맨 위에 붙인다. 커밋하는 env 파일은 `.env.example` 하나다.
- pre-commit 훅의 gitleaks가 스테이징된 변경을 검사한다.
- 런타임 비밀값은 zod로 검증하는 `env.ts` 모듈에서 읽는다. `process.env`는 그 모듈에서만 접근한다. [eslint]
- 로거에 redact 경로를 설정해 토큰, 세션, 자격증명을 가린다.
- 채팅, 이슈, 커밋 메시지에서는 비밀값을 1Password 항목 이름으로 가리킨다.
