#!/usr/bin/env bash
# Deploys public/ to https://guzerchuk.site/demo/akvamir/
set -euo pipefail
cd "$(dirname "$0")"
rsync -az --delete --exclude '.DS_Store' public/ root@217.77.1.166:/var/www/lead-demos/akvamir/
ssh root@217.77.1.166 'chown -R www-data:www-data /var/www/lead-demos/akvamir'
echo "Deployed: https://guzerchuk.site/demo/akvamir/"
