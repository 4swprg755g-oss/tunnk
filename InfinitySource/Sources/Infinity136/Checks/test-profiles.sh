#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
# Use the exact value types, serializer and edit functions used by Infinity.
tmp=$(mktemp -d)
trap 'rm -f "$tmp/Profile.swift" "$tmp/test"; rmdir "$tmp"' EXIT
python3 - "$tmp/Profile.swift" <<'PY'
from pathlib import Path
import sys
engine=Path("InfinityUI/UnityFSEngine.swift").read_text()
page=Path("InfinityUI/AvatarPage.swift").read_text()
Path(sys.argv[1]).write_text("import Foundation\n"+engine[engine.index("enum AvatarPreset"):engine.index("struct BoneDetailItem")]+
    engine[engine.index("enum AvatarNumbers"):engine.index("    struct Slot")]+
    engine[engine.index("    static func valid(_ values:"):engine.index("    struct Issue:")]+"}\n"+
    page[page.index("extension CustomAvatarProfile"):page.index("@MainActor")])
PY
swiftc "$tmp/Profile.swift" Checks/ProfileTests.swift -o "$tmp/test"
"$tmp/test"
