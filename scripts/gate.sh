#!/usr/bin/env bash
set -euo pipefail

echo "========================================"
echo "  Agentic Web Starter — Local Gate"
echo "========================================"

echo ""
echo "[1/5] Prettier format check..."
npm run format:check

echo ""
echo "[2/5] ESLint check..."
npm run lint

echo ""
echo "[3/5] Next.js typegen + TypeScript strict check..."
npm run typecheck

echo ""
echo "[4/5] Vitest unit & component tests..."
npm run test

echo ""
echo "[5/5] Next.js production build..."
npm run build

echo ""
echo "ALL LOCAL GATE CHECKS PASSED."
