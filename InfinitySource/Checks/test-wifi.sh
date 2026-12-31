#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p build
swiftc -swift-version 5 -warnings-as-errors InfinityUI/{WiFiPolicy,WiFiMeasurement,NetBoost}.swift Checks/WiFiTests.swift -o build/wifi-tests
build/wifi-tests "$@"
if grep -En 'startVPNTunnel|stopVPNTunnel|InfinityRequestDelay|FloatingControlsStore|FakeLagEngine' InfinityUI/*.swift; then
  echo 'Unexpected manual VPN control or delay code' >&2
  exit 1
fi
