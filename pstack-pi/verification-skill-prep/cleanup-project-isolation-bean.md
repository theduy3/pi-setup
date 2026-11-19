# Verification cleanup must stop only its owned project

## Reported failure

pi-worker-2 reports that verify-salonx cleanup.sh stopped eight containers belonging to sibling project salonxverifycjsu while cleaning its own run. Worker reports restoring that sibling intact. This report is not independently reproduced. Earlier verification runs also reported loss of owned containers during concurrent work, but the actor and connection to this helper are unknown. Do not conflate the incidents.

## Scope and order

Read /Users/theduy/Repo/pstack-pi/agents/poteto-agent.md and /Users/theduy/Repo/pstack-pi/skills/poteto-mode/SKILL.md directly in full. Apply the correction order: architecture and ownership first, executable type/lint/CI constraints second, behavioral tests third, documentation last.

Inspect .claude/skills/verify-salonx/scripts/cleanup.sh and its launch/lib ownership state, existing harness contract tests, and the .pi verification wrapper. Work in a new claimed isolated worktree. Do not edit main product code or other workers' worktrees. Do not repair sibling stacks or clean existing containers as part of reproduction.

## Acceptance

- Capture the exact reported command, project environment, helper revision and selection mechanism. Identify whether count-based or broad fallback selection actually exists before claiming the root cause.
- Cleanup resolves only the exact project/run resources recorded by launch and validates ownership before any stop/delete. Missing, contradictory or ambiguous ownership fails closed without touching any container, volume, port owner or scratch data.
- Remove broad/count-based fallback paths instead of preserving them as compatibility behavior.
- Regression tests create two uniquely named disposable owned fixtures, reproduce unsafe selection without touching shared stacks, and prove cleanup removes only the target resources. Same-count sibling fixtures must stay unchanged. Cover absent ownership state, stale state, ambiguous matches, custom VERIFY_PROJECT_ID, custom port shift, repeat cleanup and failed launch.
- Preserve evidence after cleanup. Never kill by process name or stop a port owner without ownership proof.
- Observe before/after exact container, volume and process identities. Test cleanup end to end against only the worker-created disposable fixtures.
- Run relevant shell syntax and harness contract tests plus required repository gates. Report unrun checks and all failures.
- Update verification skill instructions only after executable safety and regression proof pass.

## Holds

No production data, shared developer DBs, sibling stack teardown, real external sends, deployments, destructive cleanup of existing resources, PR creation, global family change or shipping bypass. Global shipping uses only /Users/theduy/Repo/salonx/fleet/lanes/pr-queue and current owner. Pre-cutover product PR and lane holds remain. Independent review and verification must bind the exact resulting head.

## Coordination

Queue this safety follow-up; do not dispatch to a seat with an active held claim. Until the helper is proven safe, no blanket cleanup invocation is authorized. Existing workers may inspect read-only and report their exact owned resource identities. Escalate any unavailable safe teardown to the lead rather than touching sibling resources.
