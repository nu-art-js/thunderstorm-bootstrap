#!/bin/bash
# Same file in every Thunderstorm app. Logic lives in .cache/nu-art-service.
set -euo pipefail
project="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
# shellcheck source=scripts/use-service.sh
source "${project}/scripts/use-service.sh"
ensure_service "$project"
cd "$project"
exec "${SERVICE_DIR}/build-and-install.sh" "$@"
