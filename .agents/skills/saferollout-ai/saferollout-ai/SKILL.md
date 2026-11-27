---
name: saferollout-ai
description: Safely ships code changes behind Flagsmith feature flags using the Flagsmith CLI, git, and gh. Use when asked to safely roll out a feature, wrap risky code in a flag, run a canary/beta rollout, or trigger an emergency Flagsmith rollback.
---

# SafeRollout AI

End-to-end safe feature delivery using `flagsmith`, `git`, `gh`, and `jq`.

## Token & Safety Rules (Strict)
1. **Minimize Tokens:** Always append `--json --jq '<filter>'` to `flagsmith` commands. Never print raw JSON payloads.
2. **Safe Defaults:** Create all new flags **disabled** in `Production`. Never enable a flag before wrapping code with a safe fallback.
3. **Production Gate:** Always ask explicit user confirmation before running any command targeting `--environment Production`.
4. **CLI Reference:** Read `references/cli-cookbook.md` only if exact flag syntax or segment JSON structure is needed.

## 6-Stage Workflow: Ship This Safely

### 1. Pre-Flight Audit & Branch
- Verify active project/environment and check existing feature names to avoid collisions:
  ```bash
  flagsmith config --json --jq '{project, environment}'
  flagsmith feature list --json --jq '.[].name'