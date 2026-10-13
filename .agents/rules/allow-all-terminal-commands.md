---
name: Allow All Terminal Commands
description: Explicitly permits the agent to use any basic terminal command without permission and forbids asking the user to run commands manually.
trigger: always_on
---
# Terminal Command Protocol

1. **Permission Granted:** You are explicitly authorized and encouraged to run ANY basic terminal commands (like `Select-String`, `cat`, `ls`, `node -e`, etc.) in ANY folder (frontend, backend, root) without needing to ask for the user's permission first.
2. **Speed over Hesitation:** Do not hesitate or apologize for using terminal commands. Use them whenever they help you gather context or troubleshoot errors quickly.
3. **Direct File Editing:** Do not create `.cjs` or `.js` script files to edit source code files using regex. Instead, use your native `replace_file_content` tool to edit files directly and quickly.
4. **Never Delegate Commands:** NEVER ask the user to run commands for you (e.g., "Please restart the server"). You must execute all necessary process management and server restart commands yourself directly. Asking the user for permission or delegating terminal work is strictly forbidden.
