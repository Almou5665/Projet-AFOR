#!/bin/sh
set -e

echo "Waiting for PostgreSQL to be ready..."
until pg_isready -h postgres -U user -d library_db 2>/dev/null; do
  echo "Waiting for PostgreSQL..."
  sleep 2
done

echo "PostgreSQL is ready!"

echo "Running Prisma migrations..."
npx prisma db push --accept-data-loss || true

echo "Starting server..."
npm start

