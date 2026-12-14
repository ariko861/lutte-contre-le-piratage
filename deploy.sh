#!/usr/bin/env bash
# Mise en production du site : le construit, le vérifie, puis l'envoie par rsync dans le
# dossier servi par le conteneur httpd.
#
# Usage :
#   DEPLOY_DEST=utilisateur@serveur:/chemin/du/site/ ./deploy.sh
#   DEPLOY_DEST=… ./deploy.sh --dry-run   # montre ce qui serait envoyé, sans rien changer
#   ./deploy.sh --verifier                 # construit et vérifie seulement (pull requests)
#
# DEPLOY_DEST peut aussi être mis dans un fichier .deploy.env (ignoré par git).
set -euo pipefail
cd "$(dirname "$0")"

MODE="${1:-}"
if [[ "$MODE" != "--verifier" ]]; then
  [[ -f .deploy.env ]] && source .deploy.env
  : "${DEPLOY_DEST:?Indiquer la destination, ex. DEPLOY_DEST=moi@serveur:/home/ubuntu/Sites/mon-site/}"
  case "$DEPLOY_DEST" in */) ;; *) echo "DEPLOY_DEST doit finir par « / »" >&2; exit 1 ;; esac
fi

DRY_RUN=""
[[ "$MODE" == "--dry-run" ]] && DRY_RUN="--dry-run"

echo "==> Construction"
npm ci --no-audit --no-fund
npm run build

echo "==> Vérification"
[[ -f dist/index.html ]] || { echo "dist/index.html manquant" >&2; exit 1; }
# Chaque fichier /assets/… cité par la page doit exister.
for f in $(grep -o '/assets/[^"]*' dist/index.html); do
  [[ -f "dist$f" ]] || { echo "Fichier manquant : dist$f" >&2; exit 1; }
done

if [[ "$MODE" == "--verifier" ]]; then
  echo "==> Vérifications réussies (rien n'a été envoyé)"
  exit 0
fi

echo "==> Envoi vers $DEPLOY_DEST ${DRY_RUN:+(simulation)}"
# --delete : retire du serveur les fichiers qui n'existent plus dans le site.
# --chmod : fichiers lisibles par Apache, quel que soit l'umask local.
# --exclude : le logo Hénallux n'est pas dans le dépôt ; il est copié une fois à la main
# sur le serveur, et rsync ne l'envoie ni ne l'efface.
rsync -rlvz --delete --checksum --chmod=D755,F644 --exclude=/logo-henallux.png $DRY_RUN dist/ "$DEPLOY_DEST"

echo "==> Terminé"
