#!/bin/sh
set -e

echo "Waiting for postgres..."
until pg_isready -h postgres -p 5432 -U test; do
  echo "Postgres is unavailable - sleeping"
  sleep 2
done

echo "Postgres is up - checking migrations..."

bun run migrate || true

echo "Starting application..."
exec bun run dev