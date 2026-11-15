#!/bin/bash
# Same file in every Thunderstorm app. Sources nothing from the app.
# Shallow-clones the serviceVersion tag into .cache/nu-art-service.

ensure_service() {
	local project="$1"
	local version dest stamp
	version="$(python3 - "$project/thunder-scripts.json" <<'PY'
import json, re, sys
from pathlib import Path
path = Path(sys.argv[1])
if not path.exists():
    raise SystemExit(f"Refusing. {path} is missing.")
data = json.loads(path.read_text())
version = data.get("serviceVersion") or ""
if not isinstance(version, str) or not re.fullmatch(r"v[0-9]+\.[0-9]+\.[0-9]+", version):
    raise SystemExit("Refusing. thunder-scripts.json serviceVersion must be a tag like v1.4.0.")
print(version)
PY
)" || exit 1
	dest="${project}/.cache/nu-art-service"
	stamp="${project}/.cache/nu-art-service.version"
	mkdir -p "${project}/.cache"
	if [[ -f "$stamp" && -f "${dest}/deploy.sh" && "$(cat "$stamp")" == "$version" ]]; then
		export PROJECT_ROOT="$project"
		SERVICE_DIR="$dest"
		return 0
	fi
	rm -rf "$dest"
	if ! GIT_SSH_COMMAND="ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new" \
		git -c advice.detachedHead=false clone --depth 1 --branch "$version" \
		git@github.com:nu-art-js/nu-art-service.git "$dest"; then
		rm -rf "$dest"
		git -c advice.detachedHead=false -c url.https://github.com/.insteadOf=git@github.com: \
			clone --depth 1 --branch "$version" \
			git@github.com:nu-art-js/nu-art-service.git "$dest"
	fi
	printf '%s\n' "$version" > "$stamp"
	export PROJECT_ROOT="$project"
	SERVICE_DIR="$dest"
}
