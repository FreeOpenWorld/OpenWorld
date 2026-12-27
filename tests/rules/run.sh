#!/bin/sh
# Runs the permission tests against local emulators of Google's two databases. Nothing here can reach the real ones:
# the emulator listens on this computer only, and the project is called demo-openworld (a "demo-" project
# is never passed on to Google by the emulator or by Firebase's libraries).
#
# Needs: Java 11 or newer, Node 20 or newer, and once, a download of the emulator (64 MB, from Google).
# The download is checked against the checksum that Firebase's own tools expect for this version.
set -eu
cd "$(dirname "$0")/.."
VERSION=1.19.8
SHA256=9d43599ed6151199e8d604dc87fac51218e49e5f3a48519b1ae560bbe5e3382d
JAR="${OPENWORLD_EMULATOR_JAR:-${XDG_CACHE_HOME:-$HOME/.cache}/openworld-tests/cloud-firestore-emulator-v$VERSION.jar}"
PORT="${OPENWORLD_EMULATOR_PORT:-8085}"
# On GitHub's runners several Javas are installed; the newest long-term one is taken when it is there.
JAVA=java
[ -n "${JAVA_HOME_21_X64:-}" ] && [ -x "$JAVA_HOME_21_X64/bin/java" ] && JAVA="$JAVA_HOME_21_X64/bin/java"

if [ ! -f "$JAR" ]; then
  mkdir -p "$(dirname "$JAR")"
  echo "Fetching the Firestore emulator $VERSION ..."
  curl -fsSL -o "$JAR.part" "https://storage.googleapis.com/firebase-preview-drop/emulator/cloud-firestore-emulator-v$VERSION.jar"
  mv "$JAR.part" "$JAR"
fi
echo "$SHA256  $JAR" | sha256sum -c - >/dev/null || { echo "The emulator file does not have the expected checksum. Delete $JAR and try again."; exit 1; }

"$JAVA" -Duser.language=en -jar "$JAR" --host 127.0.0.1 --port "$PORT" > rules/emulator.log 2>&1 &
EMU=$!
trap 'kill $EMU 2>/dev/null || true' EXIT INT TERM
i=0; until curl -fs --noproxy '*' "http://127.0.0.1:$PORT/" >/dev/null 2>&1; do i=$((i + 1)); [ $i -gt 60 ] && { echo "The emulator did not start. See tests/rules/emulator.log"; exit 1; }; kill -0 $EMU 2>/dev/null || { echo "The emulator stopped. See tests/rules/emulator.log"; exit 1; }; sleep 1; done

# one file after the other: both use the one emulator
status=0
for f in rules/published.test.mjs rules/proposed.test.mjs; do
  FIRESTORE_EMULATOR_HOST="127.0.0.1:$PORT" node --test "$f" || status=1
done
kill $EMU 2>/dev/null || true

# The store for files (store.rules.json) is a Realtime Database, which has an emulator of its own (34 MB).
SVERSION=4.11.2
SSHA256=b70d99344caf17c98b6f910fa8f6edf32a7c016cb1035e8915f70d38901eb97f
SJAR="${OPENWORLD_STORE_EMULATOR_JAR:-${XDG_CACHE_HOME:-$HOME/.cache}/openworld-tests/firebase-database-emulator-v$SVERSION.jar}"
SPORT="${OPENWORLD_STORE_EMULATOR_PORT:-9085}"
if [ ! -f "$SJAR" ]; then
  echo "Fetching the Realtime Database emulator $SVERSION ..."
  curl -fsSL -o "$SJAR.part" "https://storage.googleapis.com/firebase-preview-drop/emulator/firebase-database-emulator-v$SVERSION.jar"
  mv "$SJAR.part" "$SJAR"
fi
echo "$SSHA256  $SJAR" | sha256sum -c - >/dev/null || { echo "The emulator file does not have the expected checksum. Delete $SJAR and try again."; exit 1; }
"$JAVA" -Duser.language=en -jar "$SJAR" --host 127.0.0.1 --port "$SPORT" > rules/store-emulator.log 2>&1 &
EMU=$!
i=0; until curl -s --noproxy '*' "http://127.0.0.1:$SPORT/.json?ns=demo-up" >/dev/null 2>&1; do i=$((i + 1)); [ $i -gt 60 ] && { echo "The emulator did not start. See tests/rules/store-emulator.log"; exit 1; }; kill -0 $EMU 2>/dev/null || { echo "The emulator stopped. See tests/rules/store-emulator.log"; exit 1; }; sleep 1; done
STORE_EMULATOR_HOST="127.0.0.1:$SPORT" node --test rules/store.test.mjs || status=1
exit $status
