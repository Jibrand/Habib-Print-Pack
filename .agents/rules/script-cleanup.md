---
name: Automatic Temporary Script Cleanup
description: Enforces the immediate deletion of temporary execution scripts created by the agent once their purpose is fulfilled.
trigger: always_on
---
# Automatic Script Cleanup Protocol

When working in this project, you (the agent) will frequently create temporary scripts (e.g., `.cjs`, `.js`, `.sh`, `.ps1` files) to safely execute complex code modifications, file writes, or environment setups.

You MUST adhere to the following cleanup invariant:
1. **Track your artifacts:** Mentally track any temporary script file you write to the workspace.
2. **Delete after use:** Immediately upon successful execution of the temporary script and confirmation that its intended task is complete, you MUST execute a command to delete the script from the file system.
3. **No leftovers:** Never leave temporary execution scripts in the workspace when concluding a task or ending your turn.
