#!/usr/bin/env bash
# Deploys public/ to https://guzerchuk.site/demo/akvamir/
# Uses the shared ../deploy.sh when this repo sits inside ~/Desktop/lead-demos.
set -euo pipefail
cd "$(dirname "$0")"
[[ -x ../deploy.sh ]] && exec ../deploy.sh akvamir "$@"
rsync -az --delete --exclude '.DS_Store' public/ root@217.77.1.166:/var/www/lead-demos/akvamir/
ssh root@217.77.1.166 'chown -R www-data:www-data /var/www/lead-demos/akvamir'
echo "Deployed: https://guzerchuk.site/demo/akvamir/"
