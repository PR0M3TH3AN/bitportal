#!/usr/bin/env bash
# Reproduce one of the December 19 reviews locally. No fetch, relay, signer or working tree changes.
set -euo pipefail
if [[ $# != 5 || ! $1 =~ ^(original|comparison)$ ]]; then
  echo 'Usage: bash scripts/agents-backlog-snapshot.sh original|comparison NSWP bitportal nswp-agents bitlogin' >&2
  exit 64
fi
umask 077
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
nswp=56723ab487eee92890db2a293b1e40ef959379e3
portal=8c0bfb6f059f05a897a75387ecb45a5a1b0a8986
runner=dc09f5ced2713bf06942a0da93b1a32f351ba6d7
login=25537d37c8c27fd30bc988b5f65838692265200f
parser=2b4045743ba03886b69923a2b94cb150c8eceae7
split=()
mode=()
if [[ $1 == comparison ]]; then
  portal=c18e1d58be9cf82be19827feaab867b6e1ba8405
  runner=$parser
  split=(docs/todo)
  mode=(--include-done)
fi
snapshot() {
  local folder=$1 repo=$2 pin=$3
  shift 3
  mkdir "$work/$folder"
  git --no-replace-objects -C "$repo" archive "$pin" -- "$@" | tar -xf - -C "$work/$folder"
}
snapshot NSWP "$2" "$nswp" docs/backlog "${split[@]}"
snapshot bitportal "$3" "$portal" docs/backlog docs/TODO.md
snapshot nswp-agents "$4" "$runner" docs/TODO.md
snapshot bitlogin "$5" "$login" docs/backlog docs/TODO.md
git --no-replace-objects -C "$4" show "$parser:sessions-channel/backlog-import.mjs" > "$work/parser.mjs"
node "$work/parser.mjs" "${mode[@]}" "$work"/{NSWP,bitportal,nswp-agents,bitlogin}
