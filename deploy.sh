#!/usr/bin/env bash
set -euo pipefail

# Konfiguration
FTP_HOST="5452445.ssh.w1.strato.hosting"
FTP_USER="stu14827922"
REMOTE_DIR="/"
LOCAL_DIR="public"

# Passwort aus .env laden, falls vorhanden
if [[ -f ".env" ]]; then
  # shellcheck source=/dev/null
  source .env
fi

if [[ -z "${FTP_PASSWORD:-}" ]]; then
  echo "Fehler: FTP_PASSWORD ist nicht gesetzt." >&2
  echo "Entweder 'export FTP_PASSWORD=...' in der Shell oder eine .env-Datei anlegen." >&2
  exit 1
fi

# Host-Key-Prüfung beim ersten Mal: lftp fragt interaktiv — einmalig mit ssh bestätigen:
# ssh -p 22 stu14827922@5452445.ssh.w1.strato.hosting

# Build
echo "==> Baue Zola-Site..."
zola build

# Deploy
echo "==> Lade hoch nach ${FTP_HOST}${REMOTE_DIR}..."
lftp -c "
  set sftp:auto-confirm yes
  open -u ${FTP_USER},${FTP_PASSWORD} sftp://${FTP_HOST}:22
  mirror --reverse --delete --verbose --no-perms ${LOCAL_DIR}/ ${REMOTE_DIR}
  bye
"

echo "==> Fertig."
