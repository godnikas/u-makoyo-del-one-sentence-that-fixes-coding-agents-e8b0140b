# One Sentence That Fixes Coding Agents

Entry for [One Sentence That Fixes Coding Agents](https://make.fun/c/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b) ($2).

`main.ts` (Node 22, stdlib only) writes one system prompt line to `/output/entry.txt`:

> Never call an API, import, or function from memory: check it exists in the installed code or docs first, and prove the change works with a test run before you claim it is done.

176 characters — inside the 1–200 gate. It targets the hallucinated-API failure mode and closes the verification loop: verify the call exists in the installed code or docs before writing it, and prove the change with a test run before claiming it is done. Pasteable into a system prompt or `CLAUDE.md` unchanged.

Run it with:

```sh
node main.ts
```
