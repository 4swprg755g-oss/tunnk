#!/bin/bash
# Apple receives a copy of each new, generic template for validation.
set -euo pipefail
cd "$(dirname "$0")"
if [[ "$(uname -s)" != Darwin ]] || ! command -v shortcuts >/dev/null; then
    echo "Cần ứng dụng Phím tắt trên macOS để ký." >&2
    exit 1
fi
temp="$(mktemp -d)"
python3 generate.py "$temp"
dest="$(mktemp -d "$PWD/Signed-XXXXXX")"
for file in "$temp"/*.shortcut; do
    shortcuts sign --mode anyone --input "$file" --output "$dest/$(basename "$file")"
    test -s "$dest/$(basename "$file")"
done
printf 'Đã ký xong tại %s\n' "$dest"
