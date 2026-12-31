#!/bin/sh
# Prepares the database and the key of the cookies the first time, and starts the server.
set -eu

KEY_FILE=/data/cookie.key

if [ ! -s "$KEY_FILE" ]; then
    (umask 077 && node -e 'process.stdout.write(crypto.randomBytes(32).toString("hex"))' > "$KEY_FILE")
fi
COOKIE_SECRET=$(cat "$KEY_FILE")
export COOKIE_SECRET

npx prisma migrate deploy
exec node source/server.js
