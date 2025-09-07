# pnpm-run-bug-repr

A minimal reproduction repository for demonstrating a bug in `pnpm run` command behavior.

## Purpose

This repository contains a simple Node.js application designed to reproduce a specific issue with the `pnpm run` command. The bug appears to be related to how pnpm handles script execution and process management.

## The Issue

The repository demonstrates a difference in behavior between:
- `pnpm run -s start` (exhibits the bug)
- `npm run -s start` (works correctly)

## Scripts

The `package.json` includes three scripts:

- `start` - The main script that runs the Node.js application
- `start:with-bug` - Runs the script using `pnpm run -s start` (demonstrates the bug)
- `start:without-bug` - Runs the script using `npm run -s start` (works correctly)

## How to Reproduce

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Run the script with the bug:
   ```bash
   pnpm run start:with-bug
   ```

3. Run the script without the bug (for comparison):
   ```bash
   pnpm run start:without-bug
   ```

4. Observe the difference in behavior between the two commands

## Expected Behavior

The application should:
- Start and display "Script running..." message
- Handle SIGINT (Ctrl+C) gracefully
- Display "Gracefully shutting down..." when interrupted
- Clean up resources and exit properly

## Bug Description

When using `pnpm run` to execute scripts, the process terminates immediately upon pressing Ctrl+C, preventing the SIGINT and exit event handlers from executing properly. This results in:

- **With pnpm**: The process is killed instantly, bypassing graceful shutdown logic
- **With npm**: The process allows event handlers to run, enabling proper cleanup

### Expected vs Actual Behavior

**Expected (npm behavior):**
1. Press Ctrl+C
2. "Gracefully shutting down..." message appears
3. Process waits 1 second for cleanup
4. "Bye!" message appears
5. Process exits cleanly

**Actual (pnpm behavior):**
1. Press Ctrl+C
2. "Gracefully shutting down..." message appears
3. "ELIFECYCLE  Command failed." message appears
4. Process terminates immediately
5. No "Bye!" messages appear
6. Resources may not be properly cleaned up

## Environment

- Node.js version: 22.10.0
- pnpm version: 9.12.3 or 10.15.1
- npm version: 11.6.0
- Operating System: MacOS 15.6.1
