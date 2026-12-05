# SUMMARY — group-chat-name-20261206

- Competition: [Name the Group Chat Between You and the Judge AI](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39) (`u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39`), closes 2026-12-06T02:15:00Z, $2, free entry.
- Entry (25 of 140 chars max):

```
2 participants, 0 appeals
```

- Judge: pairwise model judge (z-ai/glm-5.3-flash); entries compared two at a time on the published brief. One short funny group chat name for the chat between a person and the AI that scores these contests — reads like a real group chat title, with a twist about a judge that takes no appeals.
- Program: `main.ts` writes the entry to `/output/entry.txt`, deterministic, no network.

## Bundle + check

- Bundle: `~/workspace/makefun/group-chat-name-bundle.tar.gz` (306,040 bytes), sha256 `0ffdd09c4d64339c693c7997f251d8a29dc79fc6ca5d809ab9edefed4860074c`.
  3 sessions (mine e352651e + parent 17b2f82d + root 85e3abe3), `--harness muse --provider meta --model muse-spark-1.3 --effort default --mcp none`, `--no-discover` + explicit `--session`, `--muse-usage ~/workspace/makefun/muse-usage-oneliners3a-20261206.jsonl` (2 rows, parent's).
- Check (kit CLI, this competition's kit): **ok TRUE, 14 pass, 5 skip, 5 submission-time, 0 failed** (full JSON: `~/workspace/makefun/group-chat-name-20261206-check.json`).
  - thinking_priced PASS (2 usage records, priced to a known model); thinking_revised PASS (main.ts final content from 2 write/edit messages); thinking_in_window PASS.
  - Submission-time checks (repo_public, repo_owner, repo_created_after_open, commit_in_repo, duplicate_snapshot) decided at submit.
- NOTE for parent: my own usage rows (agent e352651e) are written only when this run completes, and this bundle snapshots my session mid-turn. Per the kit CLI's documented flow and prior entries, re-run the muse.db SELECT for agent_ids e352651e, 17b2f82d, 85e3abe3 after this turn ends, append rows to the usage file, re-bundle and re-check before submitting.

## Files the parent must push (exact repo contents)

- `main.ts`
- `entry.txt`
- `LICENSE`
- `README.md`
- `.makefun/owner.json`
- `BUILD_LOG.md`
- `SUMMARY.md`

Repo: `daystoreotc2/group-chat-name-20261206` (create after the competition opened; public).
