#!/bin/bash
# Same file in every Thunderstorm app. Sources nothing from the app.
# Shallow-clones the serviceVersion tag into .cache/nu-art-service.
# latest is a moving tag. Its stamp is the resolved commit, so a moved
# latest re-clones. A vX.Y.Z pin stays on that immutable tag.

service_git_url() {
	printf '%s\n' "${NU_ART_SERVICE_GIT_URL:-git@github.com:nu-art-js/nu-art-service.git}"
}

clone_service() {
	local version="$1"
	local dest="$2"
	local url
	url="$(service_git_url)"
	if ! GIT_SSH_COMMAND="ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new" \
		git -c advice.detachedHead=false clone --depth 1 --branch "$version" \
		"$url" "$dest"; then
		rm -rf "$dest"
		git -c advice.detachedHead=false -c url.https://github.com/.insteadOf=git@github.com: \
			clone --depth 1 --branch "$version" \
			"$url" "$dest"
	fi
}

# Prints the commit latest currently names. Refuses when the tag is missing.
resolve_latest_commit() {
	local url refs peeled plain
	url="$(service_git_url)"
	refs="$(GIT_SSH_COMMAND="ssh -o BatchMode=yes -o StrictHostKeyChecking=accept-new" \
		git ls-remote "$url" 'refs/tags/latest' 'refs/tags/latest^{}' 2>/dev/null || true)"
	if [ -z "$refs" ]; then
		refs="$(git -c url.https://github.com/.insteadOf=git@github.com: \
			ls-remote "$url" 'refs/tags/latest' 'refs/tags/latest^{}' 2>/dev/null || true)"
	fi
	peeled="$(printf '%s\n' "$refs" | awk '$2 == "refs/tags/latest^{}" { print $1; exit }')"
	plain="$(printf '%s\n' "$refs" | awk '$2 == "refs/tags/latest" { print $1; exit }')"
	if [ -n "$peeled" ]; then
		printf '%s\n' "$peeled"
		return
	fi
	if [ -n "$plain" ]; then
		printf '%s\n' "$plain"
		return
	fi
	echo "Refusing. nu-art-service tag latest is missing." >&2
	exit 1
}

ensure_service() {
	local project="$1"
	local version dest stamp stamp_want
	version="$(python3 - "$project/thunder-scripts.json" <<'PY'
import json, re, sys
from pathlib import Path
path = Path(sys.argv[1])
if not path.exists():
    raise SystemExit(f"Refusing. {path} is missing.")
data = json.loads(path.read_text())
version = data.get("serviceVersion") or ""
if not isinstance(version, str) or not re.fullmatch(r"latest|v[0-9]+\.[0-9]+\.[0-9]+", version):
    raise SystemExit("Refusing. thunder-scripts.json serviceVersion must be latest or a tag like v1.4.0.")
print(version)
PY
)" || exit 1
	dest="${project}/.cache/nu-art-service"
	stamp="${project}/.cache/nu-art-service.version"
	mkdir -p "${project}/.cache"
	if [ "$version" = "latest" ]; then
		stamp_want="$(resolve_latest_commit)"
	else
		stamp_want="$version"
	fi
	if [[ -f "$stamp" && -f "${dest}/deploy.sh" && "$(cat "$stamp")" == "$stamp_want" ]]; then
		export PROJECT_ROOT="$project"
		SERVICE_DIR="$dest"
		return 0
	fi
	rm -rf "$dest"
	clone_service "$version" "$dest"
	printf '%s\n' "$stamp_want" > "$stamp"
	export PROJECT_ROOT="$project"
	SERVICE_DIR="$dest"
}
