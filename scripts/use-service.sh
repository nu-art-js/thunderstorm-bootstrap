#!/bin/bash
# Same file in every Thunderstorm app. Sources nothing from the app.
# Ensures ./service is the nu-art-service checkout and exports PROJECT_ROOT.

ensure_service() {
	local project="$1"
	local service="${project}/service"
	if [[ ! -f "${service}/deploy.sh" ]]; then
		git -C "$project" -c url.https://github.com/.insteadOf=git@github.com: submodule update --init -- service
	fi
	if [[ ! -f "${service}/deploy.sh" ]]; then
		echo "The service submodule is missing. Add nu-art-js/nu-art-service at ./service." >&2
		exit 1
	fi
	export PROJECT_ROOT="$project"
	SERVICE_DIR="$service"
}
