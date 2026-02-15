#!/bin/bash
echo ===== Shopwire Phase 2 - Backend Completion =====
echo Project: /c/Users/PC/convoyeur-dashboard/convoyeur-projects
echo 
unset ANTHROPIC_API_KEY
cat PROMPT.md | sudo -u convoyeur claude -p --dangerously-skip-permissions --model claude-opus-4-6 --output-format stream-json --verbose 2>&1 | tee execution-phase2.log
echo $? > .execution-phase2-done
echo 
echo ===== Phase 2 finished =====
