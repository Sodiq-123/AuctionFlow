# AuctionFlow

A token launchpad on Base: bonding-curve auctions that migrate into a Uniswap v3 pool when they graduate. The contracts hold real funds and can't be patched after deploy, so correctness comes before speed in every task here.

## Layout

```
contracts/  Solidity + Foundry. TokenAuction, AuctionToken, ReservePlacement (external library)
sdk/        TypeScript SDK, published to npm as auctionflow-sdk
indexer/    Ponder indexer + GraphQL API
web/        Next.js app
deploy/     Docker Compose + Caddy for the VPS
```

`SPEC.md` is the design, `contracts/THREAT_MODEL.md` is the security model. Read the threat model before touching `migrate` or anything that moves funds.

## Commands

```bash
forge test --root contracts
forge build --root contracts --sizes
pnpm test:sdk
pnpm typecheck
```

- The fork tests in `contracts/test/fork` run against real Uniswap v3 on a Base mainnet fork. They skip silently when `BASE_RPC_URL` is unset, so a green run without it has not tested migration. Load it with `set -a; source .env; set +a`.
- For deeper fuzzing on a change to migration: `FOUNDRY_FUZZ_RUNS=5000 forge test --root contracts --match-path 'test/fork/*'`.

## Hard limits

- **Contract size (EIP-170).** TokenAuction is about 1.2 KB under the 24,576-byte limit. That's why reserve placement is an external library. Check `--sizes` after any contract change.
- **Gas per transaction.** Base caps a transaction at 16,777,216 gas (EIP-7825). Nothing an outsider can grow, such as positions in a pool, may make `migrate` loop or cost more. That was a real bug.
- **The ABI is shared.** A change to an event or function signature breaks the SDK, the indexer and the web app. Update all three in the same change.
- **When a deployment address changes,** update all of these together:
  - `sdk/src/constants/addresses.ts`
  - `sdk/test/integration/create-auction.test.ts`
  - both `indexer/ponder.config*.ts` (with the new start block)
  - `README.md`

## Working rules

**Never:**
- Print, log or commit secrets. `.env` files stay local.
- Broadcast transactions. Deploys, Safe transactions and anything else on-chain are done by a human (me). Prepare the command, simulate it and verify the result afterwards.
- Stage or commit the files listed in `.git/info/exclude`. They are private.

**Git:**
- Stage by explicit path, never `git add -A` or `git add .`. Don't commit: a human commits.
- With every change, give a Conventional Commits message, matching the existing history (`fix(contracts): …`, `chore(release): …`, `ci(sdk): …`).
- With every commit message, give the exact follow-up commands in one copy-paste block: push, tag, deploy, Safe steps.
- No inline `#` comments inside command blocks. zsh treats them as arguments.

**Releases:**
- SDK changes need a changeset (`pnpm changeset`).
- A release is tagged `sdk-vX.Y.Z` on the release commit itself, never before it is pushed. CI refuses a tag that doesn't match `sdk/package.json`.

## Done means verified

A change isn't done until:
- The full contract suite passes, fork tests included.
- The SDK tests pass, and typecheck passes across sdk, indexer and web.
- For a contract change: sizes are checked, and `contracts/THREAT_MODEL.md` is updated if the attack surface moved.
- The diff has had an adversarial pass. Assume an attacker with a flash loan and unlimited patience, and ask what they gain. A finding gets a failing test first, then the fix.

Report results as they are. If something failed or was skipped, say so with the output. Never claim certainty that hasn't been earned: say what was checked, not "100% safe".

## Style

- Write like the code around it: naming, comment density, idiom.
- Comments explain *why*, never *what*. Solidity public functions get NatSpec.
- TypeScript is strict, with no `any` outside ABI parsing.
