#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p build
cc -std=c11 -Wall -Wextra -Werror WiFiButton/Tests/test.c -o build/wifi-tests
build/wifi-tests
swiftc -swift-version 5 -warnings-as-errors \
    InfinityUI/{FloatingControls,FloatingControlsStore,WiFiPanel,NetBoost,SharedConfig}.swift \
    Checks/FloatingControlsTests.swift -o build/controls-tests
build/controls-tests
