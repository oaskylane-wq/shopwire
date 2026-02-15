#!/bin/bash
echo "===== Claude Code - I-Built-Weblinnk-—-A-Lightweight-Platform-for-Creating-Ecommerce-Websites ====="
echo "Project: /opt/convoyeur-dashboard/convoyeur-projects/I-Built-Weblinnk-—-A-Lightweight-Platform-for-Creating-Ecommerce-Websites-1771087476233"
echo ""
unset ANTHROPIC_API_KEY
cat PROMPT.md | claude -p --dangerously-skip-permissions --output-format stream-json --verbose 2>&1 | tee execution.log
echo $? > .execution-done
echo ""
echo "===== Claude Code finished ====="