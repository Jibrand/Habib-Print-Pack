---
name: Direct File Editing Enforcement
description: Enforces the use of native file editing tools over temporary script execution.
trigger: always_on
---
# Direct File Editing Protocol

When modifying existing files in this project, you MUST edit them directly.

1. **No Editing Scripts:** You are strictly forbidden from creating temporary Node.js scripts (e.g., `.cjs` or `.js` files) to read, regex-replace, and rewrite file contents.
2. **Use Native Tools:** You MUST use the `replace_file_content` tool to edit existing files directly. If making multiple edits to the same file, use multiple calls to `replace_file_content`. 
3. **Speed & Directness:** Prioritize making changes as directly and quickly as possible without convoluted intermediate steps.
