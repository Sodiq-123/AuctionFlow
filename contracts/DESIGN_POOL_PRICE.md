# Pools opened far above the auction price: design options

**Status:** decided. Option B, deferred placement, is implemented: see threat 1 in [`THREAT_MODEL.md`](THREAT_MODEL.md). The rest of this document is the comparison it was chosen from, with figures from the prototype.

**Changed from the prototype:** the target-price maths and the approvals moved into `ReservePlacement`, which leaves `TokenAuction` 739 bytes under the size limit instead of 77. The held tokens' range stops at 10,000 times the auction price, because anyone holding a thousandth of a token could fill Uniswap's last tick and block the placement for good.

## The problem

Anyone can create a token's Uniswap pool before `migrate` does. If the price is too high, `migrate` leaves it alone and puts the reserve's tokens above it. At an extreme price those tokens are out of reach or can't be placed.

The attacker needs about 4.7M gas and one raw unit of USDC, parked above the auction price so the empty pool can't be moved back for free. Measured on a Base fork with the standard 10 USDC launch, for both token orderings:

| After migration and a 1M-token sale | Honest | Attacked | Option B, attacked |
| --- | --- | --- | --- |
| A holder's sale of 1M tokens pays (USDC) | 0.027974 | 0.027744 | 0.027744 |
| Tokens bought with 100 USDC | 264.4M | 0.99M | 266.6M |
| USDC that buy could spend | 100 | 0.028 | 100 |

No funds are lost, and holders can still leave. What breaks is the upside: the locked liquidity never sells above the auction price, and an attacker who holds tokens can be the only seller there.

## What a fix must keep

These come from bugs already fixed (threats 1 and 11 in `THREAT_MODEL.md`):

1. Nothing an outsider adds to the pool can make `migrate` revert or pass Base's gas cap.
2. The reserve's tokens never sell below the auction price, and its payment never buys above it.
3. Migration never pays the creator or the caller.
4. Anyone can trigger every step.

## Options

### A. Lower the price inside `migrate`, within a gas budget

Sell reserve tokens into the pool until it reaches the target or the budget runs out, then fall back to today's behaviour.

- **For:** still one transaction.
- **Against:** it raises the attacker's cost without stopping them. Crossing a parked range costs about 27k gas, so an 8M budget crosses about 300. Parking one costs about 100k gas, so blocking it takes about 30M gas in total, once.
- **Also needed:** a minimum gas check, or the caller could trigger the fallback on purpose by sending too little gas.

### B. Hold the tokens back and place them later (recommended)

If the pool is too high, `migrate` places the payment as it does today and keeps the tokens, counted in `custodied` so `sweep` can't take them. Once the pool has traded back to the auction price, anyone calls `placeHeldTokens`, which puts them in from the auction price up. Any holder's sale moves the pool there.

- **For:** the attack stops being permanent. Clearing parked ranges can be spread over several transactions, so there is no number of them that blocks it for good. `migrate` does less work than today.
- **Against:** there is a gap with no reserve tokens for sale until someone sells and calls it. An attacker can push the price up again in between, but pays gas each time, and a small helper contract can sell and place in one transaction.
- **Cost:** a new function and getter, so the SDK, indexer and web app change too. `TokenAuction` grows from 23,596 to 24,499 bytes. Moving the target-price maths into `ReservePlacement` is the obvious way to win space back.
- **Prototype results:** depth recovers fully (table above). Placing costs about 0.4M gas. With 620 parked ranges (64M gas for the attacker), one sale walked past all of them for 17.1M gas, so on Base it would take two. The 22 fork tests that failed are four existing tests across the suites that run them: three assert that spare tokens are burned at migration, and one that the token position exists straight away. They would need rewriting.

### C. Create the token at migration

Track balances inside `TokenAuction` while the curve trades, and deploy the token inside `migrate` at an address no one could know earlier, skipping any address that already has a pool.

- **For:** removes the cause. Checking an address costs a few thousand gas and blocking one costs the attacker about 4.7M.
- **Against:** no token address, wallet balance or explorer page until graduation, which changes the product. Holders would have to claim. It touches every package.

### D. Move to Uniswap v4 with a hook

A hook would let only `TokenAuction` initialise the pool or add liquidity before migration.

- **For:** removes the cause and most of threats 1 and 11 with it.
- **Against:** a rewrite of migration, fee collection, the indexer and in-app trading, plus a hook to secure. Everything reviewed so far about migration would need reviewing again.

### E. Accept it

- **For:** no contract change.
- **Against:** the attack is cheap and repeatable against every launch, and damages the main promise to buyers.

## Comparison

| | Stops the attack | Contract change | Other packages | New risk |
| --- | --- | --- | --- | --- |
| A. Budgeted lowering | No, costs more | Medium | None | Medium: selling into a hostile pool again |
| **B. Deferred placement** | Makes it temporary | Small | Small | Low |
| C. Token at migration | Yes | Large | Large | Medium |
| D. Uniswap v4 hook | Yes | Rewrite | Large | High until reviewed |
| E. Accept | No | None | None | None |

## Steps for B

1. Turn the prototype's attack tests into failing tests in `test/fork`.
2. Free space in `TokenAuction`, then add the change.
3. Extend the invariant suite: `custodied` covers held tokens, and they can only leave into a position.
4. Fuzz placement from any pool price, including re-raising between the sale and the placement.
5. Update the SDK, indexer, web app and `THREAT_MODEL.md` in the same change.
