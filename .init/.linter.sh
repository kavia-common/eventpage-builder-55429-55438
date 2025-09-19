#!/bin/bash
cd /home/kavia/workspace/code-generation/eventpage-builder-55429-55438/frontend_webapp
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

