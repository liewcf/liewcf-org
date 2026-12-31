---
title: Agent Skills adds GitHub Repo Booster and Code Optimisation
summary: One skill checks whether a new visitor can run your project. The other checks whether a code change saves time.
publishedAt: 2026-12-30
draft: false
project: agent-skills
---

Say your README tells people to run a command that only exists in the development branch. Anyone who downloads the latest release gets stuck at the first step.

I added [GitHub Repo Booster](https://github.com/liewcf/agent-skills/commit/f08aaf80d0183acb2eb50f2fee0bc09b62070280) to catch problems like this. Ask Codex to read your instructions as a first-time visitor and suggest what to fix first.

[Code Optimisation](https://github.com/liewcf/agent-skills/commit/18d37c17ea55c0617c43b5b5fb3e7d1d0cb9593c) looks for one thing slowing down your code. For example, ask Codex to time a slow test suite, make one change and run the same tests again. Compare the two runs to see whether the tests finish faster and still pass.

After you [install the skills](https://github.com/liewcf/agent-skills#install), type `$github-repo-booster` or `$optimize-code` in Codex followed by your request.
