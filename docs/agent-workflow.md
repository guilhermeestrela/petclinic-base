# Agent workflow

This file defines the repository handoff used by coding agents. It is an engineering workflow, not a product requirement.

## Agent configuration

- Keep `AGENTS.md` as the shared, versioned project instructions. Codex reads it as project guidance, and OpenCode loads discovered `AGENTS.md` files.
- Use the project `opencode.jsonc` only to load this workflow document alongside `AGENTS.md`. Do not set a default model, local Ollama endpoint, context size, or compaction preferences in the project; those vary by developer and belong in user-level configuration.
- A separate `.codex/config.toml` is not needed while Codex-specific project settings remain unset. Add it only for a concrete, safe project override; keep credentials and machine-local provider endpoints out of it.

References: [OpenCode config](https://opencode.ai/docs/config), [Codex project config](https://learn.chatgpt.com/docs/config-file/config-advanced#project-config-files-codexconfigtoml).

## Sources of truth

Use sources in this order when they disagree:

1. Repository boundaries in [`../AGENTS.md`](../AGENTS.md).
2. Validated target behavior in `_reversa_sdd/` and the relevant paired feature plans.
3. Shared engineering decisions in [`feature-plans/00-shared-decisions.md`](feature-plans/00-shared-decisions.md), applicable ADRs, and the published API contract.
4. Current code and migrations as evidence of what is implemented.
5. Implementation logs as historical evidence only.

Do not use an implementation log to override a plan, contract, validated decision, or ADR. When code and an accepted decision disagree, report the mismatch and follow the accepted decision unless the task explicitly changes it.

## Starting a feature

- Identify the assigned side and read its feature plan, the paired plan only for API dependency context, and the relevant shared decisions. Edit only the assigned side; backend work owns contract updates.
- Check the plan's dependencies and current status before exploring code. Do not redo completed exploration; use `rg` and read only the owning files and public entrypoints needed for the next step.
- Resolve repository-level engineering choices from existing ADRs and plans. Do not turn an implementation preference into a product requirement. If a material architecture choice is not settled, record it in a numbered ADR; if product behavior is unresolved, keep it unknown and surface the blocker.
- Keep a short task checklist in the active handoff when work spans multiple steps or may be compacted. It should record the assigned scope, files/areas already inspected, decisions relied on, completed work, verification, and the next concrete action. Update it after each meaningful step. After compaction, resume from this state and inspect only what is missing or has changed.

## Finishing a feature

- Update the feature plan status and checkboxes to match the work actually completed. Do not mark acceptance complete when required verification did not run or failed.
- Backend work updates the canonical [`docs/contracts/petclinic-api.yaml`](contracts/petclinic-api.yaml) before paired frontend work starts. Keep API schemas, behavior, and examples aligned with the backend plan.
- Add one concise implementation log under `_reversa_forward/` using `<feature>-implementation-log.md`. Older logs under `_reversa_sdd/implementation-logs/` are historical and need not be moved.
- In the log, record the plan, changed files, decisions/deviations, exact verification command and result, and remaining failures. Separate failures reproduced before the change from failures first observed after it; do not label a failure pre-existing without evidence.
- Use Nx through `npm exec nx ...`. Keep the Nx backend test target and the backend package test script on the same command path. The target must require the dedicated disposable `TEST_DATABASE_URL` database described by the backend configuration. Report a skipped or unavailable database check as unverified, not passed.
- Report changed files, verification performed, and unresolved issues in the final handoff. Never infer a passing result from an old log.

## Compact-context habits

- Prefer a bounded file search and targeted reads over dumping whole directories or logs into context.
- Keep tool output small; summarize findings and retain paths, decisions, and the next action in the handoff.
- If an action fails twice, change the approach or state the blocker instead of repeating the same command.
