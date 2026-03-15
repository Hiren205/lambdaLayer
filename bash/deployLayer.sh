#!/usr/bin/env bash
set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR/layer"

STACK_NAME=${STACK_NAME:-config-layer-stack}
REGION=${REGION:-us-east-1}

sam.cmd build

sam.cmd deploy \
  --stack-name "$STACK_NAME" \
  --resolve-s3 \
  --region "$REGION" \
  --capabilities CAPABILITY_IAM

