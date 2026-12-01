# Pi pstack model configuration. Devin SWE-2.1 Max handles code and Codex through Magpie handles judgment and review.
# `inherit-parent` or `auto` as a value: the role runs on the calling seat's model (delegates inherit it). Alias entries in a panel list still count toward its fan-out.
# budget: unlimited (max)
code: devin/swe-2.1 thinking: max
judgment: magpie/codex/gpt-6.2-sol thinking: medium
prose: magpie/codex/gpt-6.2-sol thinking: medium
feature, refactoring: devin/swe-2.1 thinking: max
bug-fix: devin/swe-2.1 thinking: max
perf-issue: devin/swe-2.1 thinking: max
hillclimb: devin/swe-2.1 thinking: max
judgment and prose: magpie/codex/gpt-6.2-sol thinking: medium
hardest tasks: devin/swe-2.1 thinking: max
how explorer: devin/swe-2.1 thinking: max
how explainer: magpie/codex/gpt-6.2-sol thinking: medium
why investigators: devin/swe-2.1 thinking: max
why synthesizer: magpie/codex/gpt-6.2-sol thinking: medium
reflect tooling: devin/swe-2.1 thinking: max
reflect judgment, divergent, synthesizer: magpie/codex/gpt-6.2-sol thinking: medium
arena runners: devin/swe-2.1 thinking: max
arena cross-judge pool: magpie/codex/gpt-6.2-sol thinking: medium
swarm workers: devin/swe-2.1 thinking: max
architect runners: devin/swe-2.1 thinking: max
interrogate reviewers: magpie/codex/gpt-6.2-sol thinking: medium
review panel: magpie/codex/gpt-6.2-sol thinking: medium
