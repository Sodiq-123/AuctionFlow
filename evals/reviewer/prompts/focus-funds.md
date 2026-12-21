Your focus is fund flows and economic attacks.

Map every path by which ETH or tokens enter and leave the contracts: buys, sells, fees, refunds, claims, withdrawals, migration into a pool, and any sweep or rescue function. For each path, ask:

- Does internal accounting match actual balances? Can a direct transfer to the contract or to a pool skew a calculation that reads balanceOf or pool state?
- Can someone profit from ordering, for example by front-running or sandwiching a buy, sell, graduation or migration, by creating or initialising a pool at a manipulated price before the protocol does, or by moving a spot price that is used without a slippage bound?
- With a flash loan, what can an attacker buy, push and unwind in one transaction, and what do they keep?
- Who receives fees, leftovers and dust? Can anyone claim twice, claim someone else's funds, or claim in a phase where they should not?
- Are phase transitions enforced, so funds cannot be used in the wrong state? Does every holder have a way out in every final state, including failure?
- Are external calls made before state is updated in a way that a reentrant caller (a contract receiving ETH, or a token callback) can exploit?
- When providing liquidity to Uniswap, are the amounts the pool actually takes compared against the amounts sent, and do unused tokens or ETH end up stranded or claimable by the wrong party?
