---
"auctionflow-sdk": minor
---

Add `getHeldTokens` and `placeHeldTokens`, for the contract that holds the
reserve's tokens back when someone opened the pool above the auction's final
price, instead of placing them out of reach. They need that contract: earlier
deployments don't have either function.
