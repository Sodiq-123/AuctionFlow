---
"auctionflow-sdk": major
---

For the contract that fixes the findings of an independent review. It needs that
contract: `launch` and `createAuction` don't work with earlier deployments.

- `launch` and `createAuction` now name the version of the launch terms the
  creator saw, and revert with "Terms changed" if the protocol changed a fee or
  a preset since. Pass it as `expectedTerms`, from the new `getTermsVersion`; the
  default is the version in force when you call.
- An auction must commit at least 80% of its raise to the Uniswap pool, up from
  20% (`MIN_LIQUIDITY_BPS`), and the builder's default is now 80%, up from 50%
  (`DEFAULT_LIQUIDITY_BPS`).
- Add `stepHeldTokens`, for a pool with more parked above the final price than one
  transaction can sell through, and `poolSqrtPrice`, the Uniswap price for a curve
  price.
