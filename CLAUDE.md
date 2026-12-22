# Thunderstorm Bootstrap

This project is built on the **Thunderstorm** framework.
Thunderstorm rules and non-negotiable principles are in [`_thunderstorm/CLAUDE.md`](_thunderstorm/CLAUDE.md).

## Build system

**Use BAI only.** Never run `pnpm` directly to build, test, or install.
BAI is a standalone CLI — it is not invoked via `pnpm run`.

First-time clone: `git clone --recurse-submodules`, then `bash build-and-install.sh init`.

- Commands and flags: [`_thunderstorm/.rules/operational/bai-cli.mdc`](_thunderstorm/.rules/operational/bai-cli.mdc)
- Project structure: [`_thunderstorm/.rules/operational/project-structure.mdc`](_thunderstorm/.rules/operational/project-structure.mdc)
