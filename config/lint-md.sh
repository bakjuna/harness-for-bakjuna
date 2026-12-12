#!/usr/bin/env bash
# md 파일을 검사한다.
# 1. 키보드로 입력할 수 없는 문자. 허용: ASCII 출력 문자, 공백, 한글 음절과 자모.
# 2. AI 문체 단어(lint-md-words.pl). [실패]가 있으면 종료 코드 1, [경고]는 출력만 한다.
set -uo pipefail
root="${1:-.}"
here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
files=$(git -C "$root" ls-files --cached --others --exclude-standard '*.md' 2>/dev/null)
[ -z "$files" ] && exit 0
status=0
hits=$(cd "$root" && printf '%s\n' $files | xargs perl -CSD -ne 'if (/[^\x{09}\x{0A}\x{0D}\x{20}-\x{7E}\x{AC00}-\x{D7A3}\x{3131}-\x{318E}]/) { s/\s+$//; print "$ARGV:$.: $_\n" } close ARGV if eof')
if [ -n "$hits" ]; then
  echo "키보드 밖 문자가 있다. writing/ai-style.md의 대체표를 따른다." >&2
  printf '%s\n' "$hits" >&2
  status=1
fi
words=$(cd "$root" && printf '%s\n' $files | xargs perl "$here/lint-md-words.pl" 2>&1)
words_status=$?
if [ -n "$words" ]; then
  echo "AI 문체 단어가 있다. writing/ai-style.md의 표를 따른다. [경고]는 본래 뜻으로 쓴 말이면 둔다." >&2
  printf '%s\n' "$words" >&2
fi
[ "$words_status" -ne 0 ] && status=1
exit "$status"
