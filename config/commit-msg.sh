#!/usr/bin/env bash
# 커밋 메시지: 영어 한 문장, 동사 원형으로 시작. 트레일러(Key: value)는 허용.
set -euo pipefail
msg_file="$1"
body=$(grep -vE '^#' "$msg_file" | grep -vE '^[A-Za-z-]+: .+@.+>$|^[A-Z][A-Za-z-]+-by: ' | sed '/^[[:space:]]*$/d')
lines=$(printf '%s\n' "$body" | grep -c . || true)
subject=$(printf '%s\n' "$body" | head -n1)
fail() { echo "commit-msg: $1" >&2; echo "  예: Add passkey login gate for the twin" >&2; exit 1; }
[ "$lines" -eq 1 ] || fail "한 문장(한 줄)으로 쓴다. 본문 줄이 ${lines}개다."
printf '%s' "$subject" | LC_ALL=C grep -qE '^[ -~]+$' || fail "영어(ASCII)로 쓴다."
printf '%s' "$subject" | grep -qE '^[A-Z][a-z]+ ' || fail "대문자로 시작하는 동사로 시작한다."
first=$(printf '%s' "$subject" | awk '{print tolower($1)}')
printf '%s' "$first" | grep -qE '(ed|ing)$' && fail "동사 원형으로 시작한다: '$first'"
printf '%s' "$first" | grep -qE '[^su]s$' && fail "동사 원형으로 시작한다: '$first'"
printf '%s' "$subject" | grep -qE '^[a-z]+(\(.+\))?!?:' && fail "Conventional Commits 접두어 대신 동사로 시작한다."
printf '%s' "$subject" | grep -qE '[.!?] +[A-Za-z]' && fail "한 문장으로 쓴다."
exit 0
