# Pi pstack model configuration. Devin SWE-2.1 Max handles code and native Codex handles judgment and review.
# `inherit-parent` or `auto` as a value: the role runs on the calling seat's model (delegates inherit it). Alias entries in a panel list still count toward its fan-out.
# budget: unlimited (max)
code: devin/swe-2.1 thinking: max
judgment: openai-codex/gpt-6.1-sol thinking: medium
prose: openai-codex/gpt-6.1-sol thinking: medium
feature, refactoring: devin/swe-2.1 thinking: max
bug-fix: devin/swe-2.1 thinking: max
perf-issue: devin/swe-2.1 thinking: max
hillclimb: devin/swe-2.1 thinking: max
judgment and prose: openai-codex/gpt-6.1-sol thinking: medium
hardest tasks: devin/swe-2.1 thinking: max
how explorer: devin/swe-2.1 thinking: max
how explainer: openai-codex/gpt-6.1-sol thinking: medium
why investigators: devin/swe-2.1 thinking: max
why synthesizer: openai-codex/gpt-6.1-sol thinking: medium
reflect tooling: devin/swe-2.1 thinking: max
reflect judgment, divergent, synthesizer: openai-codex/gpt-6.1-sol thinking: medium
arena runners: devin/swe-2.1 thinking: max
arena cross-judge pool: openai-codex/gpt-6.1-sol thinking: medium
swarm workers: devin/swe-2.1 thinking: max
architect runners: devin/swe-2.1 thinking: max
interrogate reviewers: openai-codex/gpt-6.1-sol thinking: medium
review panel: openai-codex/gpt-6.1-sol thinking: medium
