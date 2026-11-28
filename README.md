# SafeRollout AI — Zero-Downtime Feature Flag Rollout Skill

**SafeRollout AI** is a portable agent skill (`.agents/skills/saferollout-ai/SKILL.md`) that safely wraps application changes behind **Flagsmith** feature flags, creates targeted user segments, verifies feature evaluation states via `--json --jq`, and provides a 1-command Production kill-switch.

---

## How It Works

When triggered in **Gemini CLI**, **Claude Code**, or **Google Antigravity**, the skill executes a deterministic 4-phase rollout workflow:

1. **Pre-Flight Audit & Branching:** Audits the active Flagsmith project/environment (`SafeRollout-Lab` / `Development`) and isolates work on a dedicated feature branch (`feat/beta-vip-discount`).
2. **Flag & Segment Provisioning:** Creates the `beta_vip_discount` feature flag, defines the `beta_testers` segment (`tier == beta`), and enables the flag exclusively for beta testers in Development.
3. **Guarded Code Integration:** Updates `demo-app/index.js` so the 20% VIP discount is gated behind `beta_vip_discount` with a safe fallback for standard users.
4. **Automated Verification & Kill-Switch:** Evaluates both default and beta identities using `flagsmith evaluate` with `--json --jq` and outputs the exact 1-command Production rollback command.

---

## Token Efficiency Metrics (`/stats model`)

Measured end-to-end inside **Gemini CLI** during the `beta_vip_discount` rollout (featuring **67.2% prompt cache efficiency** via structured `SKILL.md` references and compact `--json --jq` CLI filtering):

| Model / Role | Input Tokens | Cache Reads | Thoughts | Output Tokens | Total Tokens |
| :--- | ---: | ---: | ---: | ---: | ---: |
| `gemini-3-flash-preview` (Main Agent) | 1,22,106 | 2,50,561 (67.2%) | 4,545 | 1,492 | 3,78,704 |
| `gemini-3.5-flash-lite` (Utility Router) | 1,084 | 0 (0.0%) | 686 | 52 | 1,822 |
| **Combined Session Total** | **1,23,190** | **2,50,561** | **5,231** | **1,544** | **3,80,526** |

> Only **1,544 output tokens** were needed to audit the environment, create the feature flag and segment, modify `demo-app/index.js`, run dual-identity verification, and commit the feature branch.

---

## Quickstart & Cross-Agent Usage

### 1. Invoke the Skill in Gemini CLI (or Antigravity / Claude Code)
Launch your agent inside the repository root and run:
```text
Use the saferollout-ai skill to safely add a 20% beta discount to demo-app/index.js behind a new Flagsmith feature flag named beta_vip_discount. Create a beta_testers segment (tier == beta), enable the flag only for beta testers in Development, verify both default and beta users using flagsmith evaluate with --json --jq, commit the changes on a feature branch, and show me the exact 1-command Production kill-switch.
```

### 2. Verify Flag Evaluation
```bash
# Default user (returns false)
flagsmith evaluate --flag beta_vip_discount --identity default_user --json --jq '.enabled'

# Beta tester (tier == beta -> returns true)
flagsmith evaluate --flag beta_vip_discount --identity beta_user --trait tier=beta --json --jq '.enabled'
```

### 3. Instant 1-Command Production Kill-Switch
```bash
flagsmith feature update beta_vip_discount --env production --disabled
```

---

## Repository Structure

```text
saferollout-ai/
├── .agents/skills/saferollout-ai/
│   ├── SKILL.md                    # Portable agent instructions
│   └── references/
│       └── cli-cookbook.md         # Compact Flagsmith CLI & jq patterns
├── demo-app/
│   └── index.js                    # Flag-guarded checkout logic
├── flagsmith.json                  # Project & environment configuration
└── README.md                       # Documentation & token efficiency report
```