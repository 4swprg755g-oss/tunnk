#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if command -v xcodegen >/dev/null 2>&1; then
  xcodegen generate
  echo "Generated UnifiedWQInfinitySRC.xcodeproj"
else
  echo "Install xcodegen first: brew install xcodegen"
  exit 1
fi
