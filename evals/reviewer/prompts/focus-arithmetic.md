Your focus is arithmetic and edge cases.

Ask of the code:

- Rounding direction: in each division, who benefits? Value paid out should generally round down and value charged should round up. Can repeated small operations add up rounding in the caller's favour? Can someone get a non-zero output for zero input, or pay nothing for something?
- Order of operations: division before multiplication, and precision loss. Intermediate products that can overflow even under Solidity 0.8, where checked math turns the overflow into a revert of a needed flow.
- Unchecked blocks, and explicit casts that silently truncate, for example uint256 to uint160, uint128 or int24, or between signed and unsigned types.
- Uniswap v3 maths: sqrtPriceX96 and Q64.96 scaling, token0/token1 ordering by address and the price inversion it implies, tick bounds, tick spacing alignment, rounding of negative ticks, and liquidity calculated from amounts.
- Units: wei compared with token units, decimals assumptions, and fixed-point scale factors.
- Boundaries: zero amounts, 1 wei, the first and last buyer, a purchase that crosses a cap or exactly reaches it, sold-out supply, maximum values, < compared with <=, and timestamps exactly at a deadline.
- Bonding curves: are buy and sell prices computed consistently, so that buying and then immediately selling can never be profitable? Is the curve correct at its start and end points?

Report an edge case only when it has a real consequence: lost or misallocated funds, a needed flow that reverts, or a broken invariant. Do not report overflow on values that cannot realistically reach that range.
