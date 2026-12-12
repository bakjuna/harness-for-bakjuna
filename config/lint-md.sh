#!/usr/bin/env bash
# md 파일에서 키보드로 입력할 수 없는 문자를 찾는다. 허용: ASCII 출력 문자, 공백, 한글 음절과 자모.
set -uo pipefail
root="${1:-.}"
files=$(git -C "$root" ls-files --cached --others --exclude-standard '*.md' 2>/dev/null)
[ -z "$files" ] && exit 0
hits=$(cd "$root" && printf '%s\n' $files | xargs perl -CSD -ne 'if (/[^\x{09}\x{0A}\x{0D}\x{20}-\x{7E}\x{AC00}-\x{D7A3}\x{3131}-\x{318E}]/) { s/\s+$//; print "$ARGV:$.: $_\n" } close ARGV if eof')
if [ -n "$hits" ]; then
  echo "키보드 밖 문자가 있다. writing/ai-style.md의 대체표를 따른다." >&2
  printf '%s\n' "$hits" >&2
  exit 1
fi
