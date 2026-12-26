export const TokenAuctionAbi =
{
  "abi": [
    {
      "type": "constructor",
      "inputs": [
        {
          "name": "feeRecipient_",
          "type": "address",
          "internalType": "address"
        },
        {
          "name": "defaultFeeBps_",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "positionManager_",
          "type": "address",
          "internalType": "contract INonfungiblePositionManager"
        },
        {
          "name": "weth_",
          "type": "address",
          "internalType": "contract IWETH9"
        }
      ],
      "stateMutability": "nonpayable"
    },
    {
      "type": "receive",
      "stateMutability": "payable"
    },
    {
      "type": "function",
      "name": "MAX_FEE_BPS",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "MAX_LP_FEE_SHARE_BPS",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "MIN_LIQUIDITY_BPS",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "POOL_FEE",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "uint24",
          "internalType": "uint24"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "acceptOwnership",
      "inputs": [],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "auctionCount",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "auctions",
      "inputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "config",
          "type": "tuple",
          "internalType": "struct TokenAuction.AuctionConfig",
          "components": [
            {
              "name": "token",
              "type": "address",
              "internalType": "contract AuctionToken"
            },
            {
              "name": "paymentToken",
              "type": "address",
              "internalType": "contract IERC20"
            },
            {
              "name": "basePrice",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "slope",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "maxRaise",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "creator",
              "type": "address",
              "internalType": "address"
            },
            {
              "name": "protocolFeeBps",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "liquidityBps",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "lpFeeShareBps",
              "type": "uint256",
              "internalType": "uint256"
            }
          ]
        },
        {
          "name": "state",
          "type": "uint8",
          "internalType": "enum TokenAuction.AuctionState"
        },
        {
          "name": "totalRaised",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "totalSold",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "buyTokens",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "amount",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "maxCost",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "buyTokensWithETH",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "amount",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "payable"
    },
    {
      "type": "function",
      "name": "claim",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "internalType": "contract IERC20"
        }
      ],
      "outputs": [
        {
          "name": "amount",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "claimProtocolFees",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "internalType": "contract IERC20"
        }
      ],
      "outputs": [
        {
          "name": "amount",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "claimable",
      "inputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        },
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "collectFees",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "tokenFees",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "paymentFees",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "createAuction",
      "inputs": [
        {
          "name": "p",
          "type": "tuple",
          "internalType": "struct TokenAuction.AuctionParams",
          "components": [
            {
              "name": "name",
              "type": "string",
              "internalType": "string"
            },
            {
              "name": "symbol",
              "type": "string",
              "internalType": "string"
            },
            {
              "name": "metadataURI",
              "type": "string",
              "internalType": "string"
            },
            {
              "name": "maxSupply",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "paymentToken",
              "type": "address",
              "internalType": "address"
            },
            {
              "name": "basePrice",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "slope",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "maxRaise",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "liquidityBps",
              "type": "uint256",
              "internalType": "uint256"
            }
          ]
        },
        {
          "name": "expectedTerms",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "custodied",
      "inputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "defaultFeeBps",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "defaultLpFeeShareBps",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "getBuyCost",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "amount",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "cost",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "fee",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "getSpotPrice",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "heldTokens",
      "inputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "launch",
      "inputs": [
        {
          "name": "name",
          "type": "string",
          "internalType": "string"
        },
        {
          "name": "symbol",
          "type": "string",
          "internalType": "string"
        },
        {
          "name": "metadataURI",
          "type": "string",
          "internalType": "string"
        },
        {
          "name": "paymentToken",
          "type": "address",
          "internalType": "address"
        },
        {
          "name": "expectedTerms",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "launchPresets",
      "inputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [
        {
          "name": "paymentToken",
          "type": "address",
          "internalType": "address"
        },
        {
          "name": "maxSupply",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "basePrice",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "slope",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "maxRaise",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "liquidityBps",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "migrate",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "owner",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "pause",
      "inputs": [],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "paused",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "bool",
          "internalType": "bool"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "paymentTokenAllowed",
      "inputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "bool",
          "internalType": "bool"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "pendingOwner",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "placeHeldTokens",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "poolOf",
      "inputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "positionId",
      "inputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "positionManager",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "contract INonfungiblePositionManager"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "proceedsWithdrawn",
      "inputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "bool",
          "internalType": "bool"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "protocolFeeRecipient",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "protocolFees",
      "inputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "renounceOwnership",
      "inputs": [],
      "outputs": [],
      "stateMutability": "pure"
    },
    {
      "type": "function",
      "name": "sellTokens",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "amount",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "minProceeds",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "sellTokensForETH",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "amount",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "minProceeds",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "setDefaultFeeBps",
      "inputs": [
        {
          "name": "feeBps",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "setDefaultLpFeeShareBps",
      "inputs": [
        {
          "name": "shareBps",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "setLaunchPreset",
      "inputs": [
        {
          "name": "preset",
          "type": "tuple",
          "internalType": "struct TokenAuction.LaunchPreset",
          "components": [
            {
              "name": "paymentToken",
              "type": "address",
              "internalType": "address"
            },
            {
              "name": "maxSupply",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "basePrice",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "slope",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "maxRaise",
              "type": "uint256",
              "internalType": "uint256"
            },
            {
              "name": "liquidityBps",
              "type": "uint256",
              "internalType": "uint256"
            }
          ]
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "setPaymentTokenAllowed",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "internalType": "address"
        },
        {
          "name": "allowed",
          "type": "bool",
          "internalType": "bool"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "setProtocolFeeRecipient",
      "inputs": [
        {
          "name": "recipient",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "sweep",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "internalType": "contract IERC20"
        },
        {
          "name": "to",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "termsVersion",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "transferOwnership",
      "inputs": [
        {
          "name": "newOwner",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "uniswapV3SwapCallback",
      "inputs": [
        {
          "name": "amount0Delta",
          "type": "int256",
          "internalType": "int256"
        },
        {
          "name": "amount1Delta",
          "type": "int256",
          "internalType": "int256"
        },
        {
          "name": "data",
          "type": "bytes",
          "internalType": "bytes"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "unpause",
      "inputs": [],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "function",
      "name": "userPurchases",
      "inputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        },
        {
          "name": "",
          "type": "address",
          "internalType": "address"
        }
      ],
      "outputs": [
        {
          "name": "",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "weth",
      "inputs": [],
      "outputs": [
        {
          "name": "",
          "type": "address",
          "internalType": "contract IWETH9"
        }
      ],
      "stateMutability": "view"
    },
    {
      "type": "function",
      "name": "withdrawProceeds",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "internalType": "uint256"
        }
      ],
      "outputs": [],
      "stateMutability": "nonpayable"
    },
    {
      "type": "event",
      "name": "AuctionCompleted",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "indexed": true,
          "internalType": "uint256"
        },
        {
          "name": "totalRaised",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "totalSold",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "AuctionCreated",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "indexed": true,
          "internalType": "uint256"
        },
        {
          "name": "creator",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "token",
          "type": "address",
          "indexed": false,
          "internalType": "address"
        },
        {
          "name": "paymentToken",
          "type": "address",
          "indexed": false,
          "internalType": "address"
        },
        {
          "name": "basePrice",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "slope",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "maxRaise",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "liquidityBps",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "metadataURI",
          "type": "string",
          "indexed": false,
          "internalType": "string"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "AuctionMigrated",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "indexed": true,
          "internalType": "uint256"
        },
        {
          "name": "pool",
          "type": "address",
          "indexed": false,
          "internalType": "address"
        },
        {
          "name": "positionId",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "tokenLiquidity",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "paymentLiquidity",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "Claimed",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "account",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "amount",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "DefaultFeeBpsUpdated",
      "inputs": [
        {
          "name": "previous",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "current",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "DefaultLpFeeShareBpsUpdated",
      "inputs": [
        {
          "name": "previous",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "current",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "HeldTokensUpdated",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "indexed": true,
          "internalType": "uint256"
        },
        {
          "name": "amount",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "LaunchPresetUpdated",
      "inputs": [
        {
          "name": "paymentToken",
          "type": "address",
          "indexed": false,
          "internalType": "address"
        },
        {
          "name": "maxSupply",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "basePrice",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "slope",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "maxRaise",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "liquidityBps",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "LpFeesCollected",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "indexed": true,
          "internalType": "uint256"
        },
        {
          "name": "creatorTokenFees",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "creatorPaymentFees",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "protocolTokenFees",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "protocolPaymentFees",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "OwnershipTransferStarted",
      "inputs": [
        {
          "name": "previousOwner",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "newOwner",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "OwnershipTransferred",
      "inputs": [
        {
          "name": "previousOwner",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "newOwner",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "Paused",
      "inputs": [
        {
          "name": "account",
          "type": "address",
          "indexed": false,
          "internalType": "address"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "PaymentTokenAllowedUpdated",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "allowed",
          "type": "bool",
          "indexed": false,
          "internalType": "bool"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "ProceedsWithdrawn",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "indexed": true,
          "internalType": "uint256"
        },
        {
          "name": "creator",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "amount",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "ProtocolFeeRecipientUpdated",
      "inputs": [
        {
          "name": "previous",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "current",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "ProtocolFeesClaimed",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "recipient",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "amount",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "Swept",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "to",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "amount",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "TokensPurchased",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "indexed": true,
          "internalType": "uint256"
        },
        {
          "name": "buyer",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "amount",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "cost",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "protocolFee",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "newTotalRaised",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "newTotalSold",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "TokensSold",
      "inputs": [
        {
          "name": "auctionId",
          "type": "uint256",
          "indexed": true,
          "internalType": "uint256"
        },
        {
          "name": "seller",
          "type": "address",
          "indexed": true,
          "internalType": "address"
        },
        {
          "name": "amount",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "proceeds",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "protocolFee",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "newTotalRaised",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        },
        {
          "name": "newTotalSold",
          "type": "uint256",
          "indexed": false,
          "internalType": "uint256"
        }
      ],
      "anonymous": false
    },
    {
      "type": "event",
      "name": "Unpaused",
      "inputs": [
        {
          "name": "account",
          "type": "address",
          "indexed": false,
          "internalType": "address"
        }
      ],
      "anonymous": false
    },
    {
      "type": "error",
      "name": "EnforcedPause",
      "inputs": []
    },
    {
      "type": "error",
      "name": "ExpectedPause",
      "inputs": []
    },
    {
      "type": "error",
      "name": "OwnableInvalidOwner",
      "inputs": [
        {
          "name": "owner",
          "type": "address",
          "internalType": "address"
        }
      ]
    },
    {
      "type": "error",
      "name": "OwnableUnauthorizedAccount",
      "inputs": [
        {
          "name": "account",
          "type": "address",
          "internalType": "address"
        }
      ]
    },
    {
      "type": "error",
      "name": "ReentrancyGuardReentrantCall",
      "inputs": []
    },
    {
      "type": "error",
      "name": "SafeERC20FailedOperation",
      "inputs": [
        {
          "name": "token",
          "type": "address",
          "internalType": "address"
        }
      ]
    }
  ],
  "bytecode": {
    "object": "0x60c060405234801562000010575f80fd5b506040516200611b3803806200611b833981016040819052620000339162000233565b60017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f005533806200007e57604051631e4fbdf760e01b81525f60048201526024015b60405180910390fd5b6200008981620001b1565b506001600160a01b038416620000d75760405162461bcd60e51b815260206004820152601260248201527116995c9bc8199959481c9958da5c1a595b9d60721b604482015260640162000075565b6001600160a01b0382166200012f5760405162461bcd60e51b815260206004820152601560248201527f5a65726f20706f736974696f6e206d616e616765720000000000000000000000604482015260640162000075565b6001600160a01b03808316608052811660a0526103e8831115620001855760405162461bcd60e51b815260206004820152600c60248201526b08ccaca40e8dede40d0d2ced60a31b604482015260640162000075565b5050600680546001600160a01b0319166001600160a01b0393909316929092179091556007556200028c565b600180546001600160a01b0319169055620001cc81620001cf565b50565b5f80546001600160a01b038381166001600160a01b0319831681178455604051919092169283917f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e09190a35050565b6001600160a01b0381168114620001cc575f80fd5b5f805f806080858703121562000247575f80fd5b845162000254816200021e565b6020860151604087015191955093506200026e816200021e565b606086015190925062000281816200021e565b939692955090935050565b60805160a051615e35620002e65f395f818161032b0152818161057201528181611751015281816129270152613d0d01525f8181610854015281816114ce01528181611a410152818161258801526135b50152615e355ff3fe6080604052600436106200031a575f3560e01c806375f0c2f011620001aa578063d4570c1c11620000ea578063e30c3978116200009e578063f2fde38b1162000076578063f2fde38b1462000bb1578063fa461e331462000bd5578063fdd82d111462000bf9578063fdfae4861462000c1d575f80fd5b8063e30c39781462000b34578063e521cb921462000b53578063efc20dad1462000b77575f80fd5b8063d4570c1c1462000a40578063d55be8c61462000a7a578063d9f1aed91462000a91578063dcf844a71462000ab5578063dd1b9c4a1462000ae4578063deb026ec1462000b10575f80fd5b80638663efa4116200015e578063b17acdcd1162000136578063b17acdcd14620009b2578063b6f9ab4b14620009d6578063b8dc491b1462000a05578063bcae25a41462000a29575f80fd5b80638663efa414620008dc5780638da5cb5b1462000970578063a4ce25a7146200098e575f80fd5b806375f0c2f0146200081357806376b0ff74146200082a578063791b98bc146200084157806379ba5097146200087657806383966021146200088d5780638456cb5914620008c5575f80fd5b80633fc8cef311620002765780635c471ad5116200022a57806364df049e116200020257806364df049e146200079357806369ce6d4714620007b4578063709ef23114620007d8578063715018a614620007fc575f80fd5b80635c471ad514620007205780635c975abb146200074f5780635e0a4acd146200076f575f80fd5b80633fc8cef3146200055f5780634373a28614620005ad578063454b060814620005d157806348f719e514620005f557806354147e9e1462000627578063571a26a01462000656575f80fd5b80632833609811620002ce5780632833609814620004ae57806328e0f77e14620004d25780632ad7157314620004f65780633edb917d146200050d5780633ef068d214620005245780633f4ba83a1462000548575f80fd5b806306d49f92146200039b57806309e0625914620003e25780630fda366d1462000406578063121a257f14620004395780631ae9898f14620004735780631e83409a146200048a575f80fd5b366200039757336001600160a01b037f00000000000000000000000000000000000000000000000000000000000000001614620003955760405162461bcd60e51b81526020600482015260146024820152730aae6ca40c4eaf2a8ded6cadce6aed2e8d08aa8960631b60448201526064015b60405180910390fd5b005b5f80fd5b348015620003a7575f80fd5b50620003cd620003b936600462004464565b600b6020525f908152604090205460ff1681565b60405190151581526020015b60405180910390f35b348015620003ee575f80fd5b50620003956200040036600462004482565b62000c34565b34801562000412575f80fd5b506200042a6200042436600462004482565b62000cdd565b604051908152602001620003d9565b34801562000445575f80fd5b506200045d620004573660046200449a565b62000d0e565b60408051928352602083019190915201620003d9565b62000395620004843660046200449a565b62000d6a565b34801562000496575f80fd5b506200042a620004a836600462004464565b62000d9b565b348015620004ba575f80fd5b5062000395620004cc366004620044c9565b62000e2c565b348015620004de575f80fd5b506200042a620004f036600462004505565b62000ee1565b34801562000502575f80fd5b506200042a60025481565b34801562000519575f80fd5b506200042a600c5481565b34801562000530575f80fd5b5062000395620005423660046200454f565b62000f0b565b34801562000554575f80fd5b5062000395620010dc565b3480156200056b575f80fd5b50620005947f000000000000000000000000000000000000000000000000000000000000000081565b6040516001600160a01b039091168152602001620003d9565b348015620005b9575f80fd5b5062000395620005cb36600462004482565b620010f2565b348015620005dd575f80fd5b5062000395620005ef36600462004482565b62001191565b34801562000601575f80fd5b50620003cd6200061336600462004482565b60056020525f908152604090205460ff1681565b34801562000633575f80fd5b506200042a6200064536600462004482565b600d6020525f908152604090205481565b34801562000662575f80fd5b506200070e6200067436600462004482565b600360208181525f92835260409283902083516101208101855281546001600160a01b03908116825260018301548116938201939093526002820154948101949094529182015460608401526004820154608084015260058201541660a0830152600681015460c0830152600781015460e083015260088101546101008301526009810154600a820154600b9092015460ff909116919084565b604051620003d994939291906200459b565b3480156200072c575f80fd5b506200042a6200073e36600462004464565b60086020525f908152604090205481565b3480156200075b575f80fd5b50600154600160a01b900460ff16620003cd565b3480156200077b575f80fd5b50620003956200078d36600462004648565b6200171e565b3480156200079f575f80fd5b5060065462000594906001600160a01b031681565b348015620007c0575f80fd5b506200042a620007d236600462004464565b620017cf565b348015620007e4575f80fd5b5062000395620007f636600462004648565b6200184f565b34801562000808575f80fd5b506200039562001890565b3480156200081f575f80fd5b506200042a611f4081565b34801562000836575f80fd5b506200042a60135481565b3480156200084d575f80fd5b50620005947f000000000000000000000000000000000000000000000000000000000000000081565b34801562000882575f80fd5b5062000395620018ca565b34801562000899575f80fd5b5062000594620008ab36600462004482565b600e6020525f90815260409020546001600160a01b031681565b348015620008d1575f80fd5b50620003956200190f565b348015620008e8575f80fd5b5062000938620008fa36600462004464565b60126020525f90815260409020805460018201546002830154600384015460048501546005909501546001600160a01b039094169492939192909186565b604080516001600160a01b0390971687526020870195909552938501929092526060840152608083015260a082015260c001620003d9565b3480156200097c575f80fd5b505f546001600160a01b031662000594565b3480156200099a575f80fd5b5062000395620009ac36600462004648565b62001923565b348015620009be575f80fd5b506200045d620009d036600462004482565b6200194f565b348015620009e2575f80fd5b506200042a620009f436600462004482565b60106020525f908152604090205481565b34801562000a11575f80fd5b506200039562000a2336600462004672565b62001cb2565b34801562000a35575f80fd5b506200042a60075481565b34801562000a4c575f80fd5b506200042a62000a5e36600462004672565b600a60209081525f928352604080842090915290825290205481565b34801562000a86575f80fd5b506200042a6103e881565b34801562000a9d575f80fd5b506200039562000aaf36600462004482565b62001e59565b34801562000ac1575f80fd5b506200042a62000ad336600462004464565b60096020525f908152604090205481565b34801562000af0575f80fd5b5062000afb61271081565b60405162ffffff9091168152602001620003d9565b34801562000b1c575f80fd5b506200042a62000b2e366004620046eb565b620020c1565b34801562000b40575f80fd5b506001546001600160a01b031662000594565b34801562000b5f575f80fd5b506200039562000b7136600462004464565b62002288565b34801562000b83575f80fd5b506200042a62000b95366004620047a6565b600460209081525f928352604080842090915290825290205481565b34801562000bbd575f80fd5b506200039562000bcf36600462004464565b6200233a565b34801562000be1575f80fd5b506200039562000bf3366004620047cc565b620023ad565b34801562000c05575f80fd5b506200039562000c1736600462004482565b62002472565b34801562000c29575f80fd5b506200042a61138881565b62000c3e62002651565b61138881111562000c835760405162461bcd60e51b815260206004820152600e60248201526d0a6d0c2e4ca40e8dede40d0d2ced60931b60448201526064016200038c565b600c5460408051918252602082018390527fafd7016dba95bc0c303b0838ae8e4829497ed18cc6a0ed00eec5fc7c50148e17910160405180910390a1600c81905560138054905f62000cd58362004833565b919050555050565b5f8181526003602081905260408220600b810154600282015492820154919262000d07926200267f565b9392505050565b5f8281526003602081905260408220600b810154600282015492820154849362000d3c9291879190620026a9565b60068201549093506127109062000d5490856200484e565b62000d6091906200487c565b9150509250929050565b62000d7462002742565b62000d7e62002772565b62000d8d82823460016200279e565b62000d9762002aeb565b5050565b5f62000da662002742565b506001600160a01b0381165f908152600a602090815260408083203380855292528220805492905562000ddc9083908362002b11565b60405181815233906001600160a01b038416907ff7a40077ff7a04c7e61f6f26fb13774259ddf1b6bce9ecf26a8276cdd3992683906020015b60405180910390a362000e2762002aeb565b919050565b62000e3662002651565b6001600160a01b03821662000e835760405162461bcd60e51b81526020600482015260126024820152712d32b937903830bcb6b2b73a103a37b5b2b760711b60448201526064016200038c565b6001600160a01b0382165f818152600b6020908152604091829020805460ff191685151590811790915591519182527f359d3f0085554124a1c9fc8f53602b98df473a1d955d73500399fb2ef8b8cf18910160405180910390a25050565b5f62000eec62002772565b62000f0262000efb8462004964565b8362002b9a565b90505b92915050565b62000f1562002651565b5f62000f25602083018362004464565b6001600160a01b03160362000f725760405162461bcd60e51b81526020600482015260126024820152712d32b937903830bcb6b2b73a103a37b5b2b760711b60448201526064016200038c565b600b5f62000f84602084018462004464565b6001600160a01b0316815260208101919091526040015f205460ff1662000fea5760405162461bcd60e51b815260206004820152601960248201527814185e5b595b9d081d1bdad95b881b9bdd08185b1b1bddd959603a1b60448201526064016200038c565b6200100d81602001358260400135836060013584608001358560a0013562002dcb565b8060125f62001020602084018462004464565b6001600160a01b0316815260208101919091526040015f2062001044828262004a48565b505060138054905f620010578362004833565b909155507f29f62c75478dac4ea9396c9b5e58b4e29d6f7812c6eb05ceaf5d0c776db6b57690506200108d602083018362004464565b604080516001600160a01b039092168252602080850135908301528084013590820152606080840135908201526080808401359082015260a0808401359082015260c00160405180910390a150565b620010e662002651565b620010f0620030eb565b565b620010fc62002651565b6103e88111156200113f5760405162461bcd60e51b815260206004820152600c60248201526b08ccaca40e8dede40d0d2ced60a31b60448201526064016200038c565b60075460408051918252602082018390527f3062378541f1b58e0547bfb13e7d7585153e442e477e263c6e63d4775b3072a6910160405180910390a1600781905560138054905f62000cd58362004833565b6200119b62002742565b5f8181526003602052604090206002600982015460ff166003811115620011c657620011c662004566565b146200120d5760405162461bcd60e51b8152602060048201526015602482015274105d58dd1a5bdb881b9bdd0818dbdb5c1b195d1959605a1b60448201526064016200038c565b5f620012198262003142565b90505f6200123983600b0154845f0160020154855f01600301546200267f565b90505f6200127783606462001257670de0b6b3a7640000806200484e565b620012649060666200484e565b6200127091906200487c565b846200316a565b90505f62001286858462003224565b60098601805460ff191660031790556020808201516001600160a01b03165f90815260089091526040812080549293508692909190620012c890849062004aa7565b92505081905550805f01516001600160a01b031663af35c6c76040518163ffffffff1660e01b81526004015f604051808303815f87803b1580156200130b575f80fd5b505af11580156200131e573d5f803e3d5ffd5b505050505f815f01516001600160a01b03166318160ddd6040518163ffffffff1660e01b8152600401602060405180830381865afa15801562001363573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001389919062004abd565b825f01516001600160a01b031663d5abeb016040518163ffffffff1660e01b8152600401602060405180830381865afa158015620013c9573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620013ef919062004abd565b620013fb919062004aa7565b9050808311156200140a578092505b5f851180156200141957505f83115b15620016b85781516040516340c10f1960e01b8152306004820152602481018590526001600160a01b03909116906340c10f19906044015f604051808303815f87803b15801562001468575f80fd5b505af11580156200147b573d5f803e3d5ffd5b505050505f806200148c84620032f2565b60608601516040516309f56ab160e11b81526001600160a01b0380851660048301528084166024830152612710604483015291821660648201529294509092507f000000000000000000000000000000000000000000000000000000000000000016906313ead562906084016020604051808303815f875af115801562001515573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200153b919062004ad5565b6001600160a01b031660808501526200155584886200331c565b620015638985878a62003595565b5f03620015e3575f89815260106020908152604080832088905586516001600160a01b03168352600890915281208054879290620015a390849062004af3565b909155505060405185815289907fcdb1d21eb5d0afc5770944e2d8725e4e6ff509b828458d1da18c29eda621ad5b9060200160405180910390a2620016b5565b83516040516370a0823160e01b81523060048201525f916001600160a01b0316906370a0823190602401602060405180830381865afa15801562001629573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200164f919062004abd565b90508015620016b3578451604051630852cd8d60e31b8152600481018390526001600160a01b03909116906342966c68906024015f604051808303815f87803b1580156200169b575f80fd5b505af1158015620016ae573d5f803e3d5ffd5b505050505b505b50505b815f01516001600160a01b031663715018a66040518163ffffffff1660e01b81526004015f604051808303815f87803b158015620016f4575f80fd5b505af115801562001707573d5f803e3d5ffd5b505050505050505050506200171b62002aeb565b50565b6200172862002742565b5f62001738848484600162003724565b604051632e1a7d4d60e01b8152600481018290529092507f00000000000000000000000000000000000000000000000000000000000000006001600160a01b03169150632e1a7d4d906024015f604051808303815f87803b1580156200179c575f80fd5b505af1158015620017af573d5f803e3d5ffd5b50505050620017bf3382620039cb565b50620017ca62002aeb565b505050565b5f620017da62002742565b506001600160a01b038082165f908152600960205260408120805491905560065490916200180c918491168362002b11565b6006546040518281526001600160a01b03918216918416907f4f8a50ec1fe3d316970fdadd1f94e0b822f92d31e2bac3c9dc2c6c287de071079060200162000e15565b6200185962002742565b5f80620018698585855f62003724565b9092509050620018846001600160a01b038316338362003a70565b5050620017ca62002aeb565b60405162461bcd60e51b815260206004820152600e60248201526d13dddb995c881c995c5d5a5c995960921b60448201526064016200038c565b60015433906001600160a01b03168114620019045760405163118cdaa760e01b81526001600160a01b03821660048201526024016200038c565b6200171b8162003aa9565b6200191962002651565b620010f062003ac4565b6200192d62002742565b6200193762002772565b620019458383835f6200279e565b620017ca62002aeb565b5f806200195b62002742565b5f83815260036020819052604090912090600982015460ff16600381111562001988576200198862004566565b148015620019a257505f848152600d602052604090205415155b620019de5760405162461bcd60e51b815260206004820152600b60248201526a2737903837b9b4ba34b7b760a91b60448201526064016200038c565b6040805180820182525f868152600d6020908152838220548352878252600f815292812054928201929092529080805b60028110801562001a37575083816002811062001a2f5762001a2f62004b09565b602002015115155b1562001b7f575f807f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031663fc6f7865604051806080016040528089876002811062001a8e5762001a8e62004b09565b60209081029190910151825230828201526fffffffffffffffffffffffffffffffff6040808401829052606093840182905280516001600160e01b031960e088901b16815285516004820152928501516001600160a01b03166024840152840151811660448301529290910151909116606482015260840160408051808303815f875af115801562001b22573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001b48919062004b1d565b909250905062001b59828662004af3565b945062001b67818562004af3565b935050508062001b779062004833565b905062001a0e565b50600184015484546001600160a01b039182169116108062001ba357818362001ba6565b82825b600887015491985096505f906127109062001bc2908a6200484e565b62001bce91906200487c565b90505f612710875f01600801548962001be891906200484e565b62001bf491906200487c565b8754600589015491925062001c18916001600160a01b039182169116848c62003b0a565b6001870154600588015462001c3c916001600160a01b039081169116838b62003b0a565b897f8dcde09e464f5c324d7cbf62dbc0c647b8ad9242592ae364153f2549f4898d0462001c6a848c62004aa7565b62001c76848c62004aa7565b60408051928352602083019190915281018590526060810184905260800160405180910390a25050505050505062001cad62002aeb565b915091565b62001cbc62002742565b62001cc662002651565b6001600160a01b03811662001d0f5760405162461bcd60e51b815260206004820152600e60248201526d16995c9bc81c9958da5c1a595b9d60921b60448201526064016200038c565b6040516370a0823160e01b81523060048201525f906001600160a01b038416906370a0823190602401602060405180830381865afa15801562001d54573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001d7a919062004abd565b6001600160a01b0384165f9081526008602052604090205490915080821162001dd95760405162461bcd60e51b815260206004820152601060248201526f04e6f7468696e6720746f2073776565760841b60448201526064016200038c565b5f62001de6828462004aa7565b905062001dfe6001600160a01b038616858362003a70565b836001600160a01b0316856001600160a01b03167f7b09c29f9106defeccc9ac3b823f3aad0b470d120e5df7aed033b5c43a4bf7188360405162001e4491815260200190565b60405180910390a350505062000d9762002aeb565b62001e6362002742565b5f81815260036020526040902060058101546001600160a01b0316331462001ebc5760405162461bcd60e51b815260206004820152600b60248201526a2737ba1031b932b0ba37b960a91b60448201526064016200038c565b6002600982015460ff16600381111562001eda5762001eda62004566565b148062001f0257506003600982015460ff16600381111562001f005762001f0062004566565b145b62001f485760405162461bcd60e51b8152602060048201526015602482015274105d58dd1a5bdb881b9bdd0818dbdb5c1b195d1959605a1b60448201526064016200038c565b5f8281526005602052604090205460ff161562001f9c5760405162461bcd60e51b815260206004820152601160248201527020b63932b0b23c903bb4ba34323930bbb760791b60448201526064016200038c565b5f62001fa88262003142565b82600a015462001fb9919062004aa7565b90505f8111620020025760405162461bcd60e51b81526020600482015260136024820152724e6f7468696e6720746f20776974686472617760681b60448201526064016200038c565b5f838152600560209081526040808320805460ff191660019081179091558501546001600160a01b031683526008909152812080548392906200204790849062004aa7565b9091555050600582015460018301546200206f916001600160a01b0391821691168362003a70565b60058201546040518281526001600160a01b039091169084907f579e0e2d0cfdb23711bb6034ac9f2ba41e8965a8e24589d1c3cf5604868661fc9060200160405180910390a350506200171b62002aeb565b5f620020cc62002772565b6001600160a01b038084165f90815260126020908152604091829020825160c0810184528154909416808552600182015492850192909252600281015492840192909252600382015460608401526004820154608084015260059091015460a0830152620021705760405162461bcd60e51b815260206004820152601060248201526f139bc81b185d5b98da081c1c995cd95d60821b60448201526064016200038c565b604080516101406020601f8d01819004028201810190925261012081018b81526200227a928291908e908e90819085018382808284375f92019190915250505090825250604080516020601f8d018190048102820181019092528b815291810191908c908c90819084018382808284375f92019190915250505090825250604080516020601f8b0181900481028201810190925289815291810191908a908a90819084018382808284375f920191909152505050908252506020848101519082015283516001600160a01b031660408083019190915284015160608083019190915284015160808083019190915284015160a08083019190915284015160c0909101528462002b9a565b9a9950505050505050505050565b6200229262002651565b6001600160a01b038116620022df5760405162461bcd60e51b815260206004820152601260248201527116995c9bc8199959481c9958da5c1a595b9d60721b60448201526064016200038c565b6006546040516001600160a01b038084169216907fd3890fc76afcfc31cba1dcf2c27b50e2541e4d75039c981855b5b5e03682aea0905f90a3600680546001600160a01b0319166001600160a01b0392909216919091179055565b6200234462002651565b600180546001600160a01b0383166001600160a01b03199091168117909155620023755f546001600160a01b031690565b6001600160a01b03167f38d16b8cac22d99fc7c124b9cd0de2d3fa1faef420bfe791d8c362d765e2270060405160405180910390a350565b6011546001600160a01b031615801590620023d257506011546001600160a01b031633145b620024185760405162461bcd60e51b8152602060048201526015602482015274556e617574686f72697a65642063616c6c6261636b60581b60448201526064016200038c565b5f80620024288385018562004672565b915091505f8613156200244b576200244b6001600160a01b038316338862003a70565b5f8513156200246a576200246a6001600160a01b038216338762003a70565b505050505050565b6200247c62002742565b5f8181526010602052604090205480620024c85760405162461bcd60e51b815260206004820152600c60248201526b139bdd1a1a5b99c81a195b1960a21b60448201526064016200038c565b5f8281526003602081905260408220600b81015460028201549282015491939262002502928592620024fc9290916200267f565b62003224565b5f858152600e60209081526040808320546001600160a01b03908116608086015288845260108352818420849055845116835260089091528120805492935085929091906200255390849062004aa7565b909155505060405163f84e9dcf60e01b815273__$78be89ebf948623d7b4f3f5b3f3a778bc4$__9063f84e9dcf90620025b5907f0000000000000000000000000000000000000000000000000000000000000000908590889060040162004b7f565b602060405180830381865af4158015620025d1573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620025f7919062004abd565b5f858152600f602052604080822092909255905185917fcdb1d21eb5d0afc5770944e2d8725e4e6ff509b828458d1da18c29eda621ad5b916200263c91815260200190565b60405180910390a25050506200171b62002aeb565b5f546001600160a01b03163314620010f05760405163118cdaa760e01b81523360048201526024016200038c565b5f620026958285670de0b6b3a76400006200316a565b620026a1908462004af3565b949350505050565b5f80620026cd8486620026c5670de0b6b3a7640000806200484e565b600162003bb6565b90505f620027298487620026e38a60026200484e565b620026ef919062004af3565b620026fb90896200484e565b670de0b6b3a76400006200271081806200484e565b6200271d9060026200484e565b620026c591906200484e565b905062002737818362004af3565b979650505050505050565b6200274c62003c0c565b60027f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b600154600160a01b900460ff1615620010f05760405163d93c066560e01b815260040160405180910390fd5b5f620027ac85858462003c4f565b90505f80620027bc838762003d7d565b600686015492985090935091505f9061271090620027db90856200484e565b620027e791906200487c565b90505f620027f6828562004af3565b9050868111156200283e5760405162461bcd60e51b815260206004820152601160248201527014db1a5c1c1859d948195e18d959591959607a1b60448201526064016200038c565b8385600a015f82825462002853919062004af3565b925050819055508785600b015f8282546200286f919062004af3565b90915550505f898152600460209081526040808320338452909152812080548a92906200289e90849062004af3565b909155505060018501546001600160a01b03165f9081526008602052604081208054839290620028d090849062004af3565b909155505060018501546001600160a01b03165f90815260096020526040812080548492906200290290849062004af3565b909155505082156200291e5760098501805460ff191660021790555b8515620029b6577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031663d0e30db0826040518263ffffffff1660e01b81526004015f604051808303818588803b1580156200297f575f80fd5b505af115801562002992573d5f803e3d5ffd5b5050505050620029b0338289620029aa919062004aa7565b620039cb565b620029d0565b6001850154620029d0906001600160a01b03168262003e3f565b84546040516340c10f1960e01b8152336004820152602481018a90526001600160a01b03909116906340c10f19906044015f604051808303815f87803b15801562002a19575f80fd5b505af115801562002a2c573d5f803e3d5ffd5b50505050600a850154600b860154604080518b8152602081018890529081018590526060810192909252608082015233908a907fc938e879cd47aa84d5893377578d6c211ccd96f382228c42c1bb6a8eaa71a0849060a00160405180910390a3821562002ae057887fc7502df20ccf846bf5005f01564bb502b56dcec19f0e2d0575c4369cc5e3b53b86600a015487600b015460405162002ad7929190918252602082015260400190565b60405180910390a25b505050505050505050565b60017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b5f811162002b555760405162461bcd60e51b815260206004820152601060248201526f4e6f7468696e6720746f20636c61696d60801b60448201526064016200038c565b6001600160a01b0383165f908152600860205260408120805483929062002b7e90849062004aa7565b90915550620017ca90506001600160a01b038416838362003a70565b5f601354821462002bde5760405162461bcd60e51b815260206004820152600d60248201526c15195c9b5cc818da185b99d959609a1b60448201526064016200038c565b60808301516001600160a01b03165f908152600b602052604090205460ff1662002c475760405162461bcd60e51b815260206004820152601960248201527814185e5b595b9d081d1bdad95b881b9bdd08185b1b1bddd959603a1b60448201526064016200038c565b62002c6b83606001518460a001518560c001518660e0015187610100015162002dcb565b60028054905f62002c7c8362004833565b9190505590505f835f01518460200151856060015130876040015160405162002ca59062004434565b62002cb595949392919062004bf1565b604051809103905ff08015801562002ccf573d5f803e3d5ffd5b505f8381526003602081905260409182902080546001600160a01b03199081166001600160a01b0386811691909117835560808a01516001808501805485169383169390931790925560a08b01516002850181905560c08c015195850186905560e08c015160048601819055600586018054339616861790556007805460068801556101008e0151908701819055600c54600888015560098701805460ff19169095179094558c88015197519899509497889794968b967f78f87bd22347e4e37db1ab310c6ce7e1780121e5e48207cd0b02d39ee87d28349662002dba968d96959490919062004c45565b60405180910390a350505092915050565b620f424084101562002e155760405162461bcd60e51b81526020600482015260126024820152714261736520707269636520746f6f206c6f7760701b60448201526064016200038c565b5f821162002e575760405162461bcd60e51b815260206004820152600e60248201526d5a65726f206d617820726169736560901b60448201526064016200038c565b611f40811015801562002e6c57506127108111155b62002eba5760405162461bcd60e51b815260206004820152601760248201527f496e76616c6964206c697175696469747920736861726500000000000000000060448201526064016200038c565b6ec097ce7bc90715b34b9f1000000000851115801562002eed5750722cd76fe086b93ce2f768a00b22a000000000008411155b801562002f0d5750722cd76fe086b93ce2f768a00b22a000000000008311155b801562002f2b5750701d6329f1c35ca4bfabb9f56100000000008211155b62002f6b5760405162461bcd60e51b815260206004820152600f60248201526e4375727665206f766572666c6f777360881b60448201526064016200038c565b5f62002f7b5f8487878a62003f8b565b90505f62002f8b8287876200267f565b90505f61271062002f9d85876200484e565b62002fa991906200487c565b90505f62002fe982606462002fc7670de0b6b3a7640000806200484e565b62002fd49060666200484e565b62002fe091906200487c565b85600162003bb6565b90508862002ff8828662004af3565b1115620030485760405162461bcd60e51b815260206004820152601e60248201527f537570706c7920746f6f20736d616c6c20666f72206c6971756964697479000060448201526064016200038c565b620f42406200306b83670de0b6b3a7640000620030658762004032565b6200316a565b101580156200309d57506a084595161401484a0000006200309a83670de0b6b3a7640000620030658c62004032565b11155b62002ae05760405162461bcd60e51b815260206004820152601b60248201527f506f6f6c206c6971756964697479206f7574206f662072616e6765000000000060448201526064016200038c565b620030f5620041a8565b6001805460ff60a01b191690557f5db9ee0a495bf2e6ff9c91a7834c1ba4fdd244a5e8aa4e537bd38aeae4b073aa335b6040516001600160a01b03909116815260200160405180910390a1565b5f612710825f016007015483600a01546200315e91906200484e565b62000f0591906200487c565b5f805f620031798686620041d3565b91509150815f03620031a25783818162003197576200319762004868565b049250505062000d07565b818411620031bc57620031bc6003851502601118620041ef565b5f848688095f868103871696879004966002600389028118808a02820302808a02820302808a02820302808a02820302808a02820302808a02909103029181900381900460010185841190960395909502919093039390930492909217029150509392505050565b6040805160a0810182525f60608201819052608082015283546001600160a01b03908116808352600186015490911660208301819052118183018190529151631d0108e760e31b81526004810184905260248101929092529073__$78be89ebf948623d7b4f3f5b3f3a778bc4$__9063e808473890604401602060405180830381865af4158015620032b8573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620032de919062004ad5565b6001600160a01b0316606082015292915050565b5f8082604001516200330b576020830151835162003313565b825160208401515b91509150915091565b5f826080015190505f816001600160a01b0316633850c7bd6040518163ffffffff1660e01b815260040160e060405180830381865afa15801562003362573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003388919062004ca8565b50505050606087015192935050506001600160a01b03908116908216818111911480620033bc575084604001511515811515145b15620033c9575050505050565b5f80620033d687620032f2565b601180546001600160a01b0319166001600160a01b0389811691821790925560608b8101516040805187861660208201529486168582015280518086038201815292850190819052630251596160e31b90529496509294505f938493919263128acb08926200344f9230928b928f929160640162004d4d565b60408051808303815f875af11580156200346b573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003491919062004b1d565b601180546001600160a01b031916905560408051633850c7bd60e01b815290519294509092506001600160a01b03891691633850c7bd9160048082019260e0929091908290030181865afa158015620034ec573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003512919062004ca8565b5050505060608c015192985050506001600160a01b0380881691161480156200354757508462003543578062003545565b815b155b62002ae05760405162461bcd60e51b815260206004820152601860248201527f506f6f6c207072696365206e6f7420636f72726563746564000000000000000060448201526064016200038c565b5f805f8073__$78be89ebf948623d7b4f3f5b3f3a778bc4$__631be4c7d37f00000000000000000000000000000000000000000000000000000000000000008989896040518563ffffffff1660e01b8152600401620035f8949392919062004d89565b608060405180830381865af415801562003614573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200363a919062004dbb565b909650919450925090505f8390036200368d5760405162461bcd60e51b8152602060048201526014602482015273131a5c5d5a591a5d1e481b9bdd081c1b1858d95960621b60448201526064016200038c565b5f888152600d60209081526040808320869055600f825280832085905560808a81018051600e85529483902080546001600160a01b0319166001600160a01b039687161790555182519416845291830186905282018690526060820183905289917f0d9e69eea1226c3cc6b24c170c2b55d6c198272e003451d42e20a842c1d9b914910160405180910390a2505050949350505050565b5f805f6200373487878662003c4f565b5f888152600460209081526040808320338452909152902054909150861115620037935760405162461bcd60e51b815260206004820152600f60248201526e457863656564732062616c616e636560881b60448201526064016200038c565b5f620037b282600b015488845f0160020154855f016003015462004200565b90505f612710835f016006015483620037cc91906200484e565b620037d891906200487c565b9050620037e6818362004aa7565b9350868410156200382e5760405162461bcd60e51b815260206004820152601160248201527014db1a5c1c1859d948195e18d959591959607a1b60448201526064016200038c565b6001830154600a840180546001600160a01b03909216965083915f906200385790849062004aa7565b925050819055508783600b015f82825462003873919062004aa7565b90915550505f898152600460209081526040808320338452909152812080548a9290620038a290849062004aa7565b90915550506001600160a01b0385165f9081526008602052604081208054869290620038d090849062004aa7565b90915550506001600160a01b0385165f9081526009602052604081208054839290620038fe90849062004af3565b9091555050825460405163079cc67960e41b8152336004820152602481018a90526001600160a01b03909116906379cc6790906044015f604051808303815f87803b1580156200394c575f80fd5b505af11580156200395f573d5f803e3d5ffd5b50505050600a830154600b840154604080518b8152602081018690529081018490526060810192909252608082015233908a907fd7fd93110c86e222ad62b2a786fdc3afd88c4c21f9092614ca01365ba432073c9060a00160405180910390a350505094509492505050565b805f03620039d7575050565b5f826001600160a01b0316826040515f6040518083038185875af1925050503d805f811462003a22576040519150601f19603f3d011682016040523d82523d5f602084013e62003a27565b606091505b5050905080620017ca5760405162461bcd60e51b8152602060048201526013602482015272115512081d1c985b9cd9995c8819985a5b1959606a1b60448201526064016200038c565b62003a7f8383836001620042a1565b620017ca57604051635274afe760e01b81526001600160a01b03841660048201526024016200038c565b600180546001600160a01b03191690556200171b8162004305565b62003ace62002772565b6001805460ff60a01b1916600160a01b1790557f62e78cea01bee320cd4e420270b5ea74000d11b0c9f74754ebdbfc544b05a258620031253390565b6001600160a01b0384165f908152600960205260408120805484929062003b3390849062004af3565b9091555062003b459050828262004aa7565b6001600160a01b038086165f908152600a602090815260408083209388168352929052908120805490919062003b7d90849062004af3565b90915550506001600160a01b0384165f908152600860205260408120805483929062003bab90849062004af3565b909155505050505050565b5f62003bea62003bc68362004354565b801562003be557505f848062003be05762003be062004868565b868809115b151590565b62003bf78686866200316a565b62003c03919062004af3565b95945050505050565b7f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0054600203620010f057604051633ee5aeb560e01b815260040160405180910390fd5b5f8381526003602052604090206001600982015460ff16600381111562003c7a5762003c7a62004566565b1462003cbe5760405162461bcd60e51b815260206004820152601260248201527141756374696f6e206e6f742061637469766560701b60448201526064016200038c565b5f831162003cfd5760405162461bcd60e51b815260206004820152600b60248201526a16995c9bc8185b5bdd5b9d60aa1b60448201526064016200038c565b81158062003d3b575060018101547f00000000000000000000000000000000000000000000000000000000000000006001600160a01b039081169116145b62000d075760405162461bcd60e51b815260206004820152601160248201527009cdee840e0e4d2c6cac840d2dc408aa89607b1b60448201526064016200038c565b600b8201546002830154600384015483925f92839262003da092918691620026a9565b91505f85600a0154865f016004015462003dbb919062004aa7565b90508083101562003dd057505f905062003e38565b8083111562003e3257600b8601546002870154600388015462003df7929184918962003f8b565b9350835f0362003e12575f8060019350935093505062003e38565b600b8601546002870154600388015462003e2f92918791620026a9565b92505b50600190505b9250925092565b6040516370a0823160e01b81523060048201525f906001600160a01b038416906370a0823190602401602060405180830381865afa15801562003e84573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003eaa919062004abd565b905062003ec36001600160a01b03841633308562004385565b6040516370a0823160e01b8152306004820152829082906001600160a01b038616906370a0823190602401602060405180830381865afa15801562003f0a573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003f30919062004abd565b62003f3c919062004aa7565b14620017ca5760405162461bcd60e51b815260206004820152601960248201527f556e737570706f72746564207061796d656e7420746f6b656e0000000000000060448201526064016200038c565b5f8062003fad8662003fa6670de0b6b3a7640000806200484e565b876200316a565b62003fba90600162004af3565b90508281111562003fc85750815b5f5b8181101562002737575f600262003fe2848462004af3565b62003fef90600162004af3565b62003ffb91906200487c565b9050876200400c8a838a8a620026a9565b116200401b578091506200402b565b6200402860018262004aa7565b92505b5062003fca565b5f6001821162004040575090565b816001600160801b82106200405a5760809190911c9060401b5b680100000000000000008210620040765760409190911c9060201b5b64010000000082106200408e5760209190911c9060101b5b620100008210620040a45760109190911c9060081b5b6101008210620040b95760089190911c9060041b5b60108210620040cd5760049190911c9060021b5b60048210620040da5760011b5b600302600190811c90818581620040f557620040f562004868565b048201901c9050600181858162004110576200411062004868565b048201901c905060018185816200412b576200412b62004868565b048201901c9050600181858162004146576200414662004868565b048201901c9050600181858162004161576200416162004868565b048201901c905060018185816200417c576200417c62004868565b048201901c90506200419f81858162004199576200419962004868565b04821190565b90039392505050565b600154600160a01b900460ff16620010f057604051638dfc202b60e01b815260040160405180910390fd5b5f805f1983850993909202808410938190039390930393915050565b634e487b715f52806020526024601cfd5b5f806200420e858762004aa7565b90505f6200422b858762003065670de0b6b3a7640000806200484e565b90505f620042878588620042418660026200484e565b6200424d919062004af3565b62004259908a6200484e565b670de0b6b3a76400006200426e81806200484e565b6200427b9060026200484e565b6200306591906200484e565b905062004295818362004af3565b98975050505050505050565b60405163a9059cbb60e01b5f8181526001600160a01b038616600452602485905291602083604481808b5af1925060015f51148316620042f9578383151615620042ed573d5f823e3d81fd5b5f873b113d1516831692505b60405250949350505050565b5f80546001600160a01b038381166001600160a01b0319831681178455604051919092169283917f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e09190a35050565b5f60028260038111156200436c576200436c62004566565b62004378919062004def565b60ff166001149050919050565b62004395848484846001620043c5565b620043bf57604051635274afe760e01b81526001600160a01b03851660048201526024016200038c565b50505050565b6040516323b872dd60e01b5f8181526001600160a01b038781166004528616602452604485905291602083606481808c5af1925060015f511483166200442357838315161562004417573d5f823e3d81fd5b5f883b113d1516831692505b604052505f60605295945050505050565b610fec8062004e1483390190565b6001600160a01b03811681146200171b575f80fd5b803562000e278162004442565b5f6020828403121562004475575f80fd5b813562000d078162004442565b5f6020828403121562004493575f80fd5b5035919050565b5f8060408385031215620044ac575f80fd5b50508035926020909101359150565b80151581146200171b575f80fd5b5f8060408385031215620044db575f80fd5b8235620044e88162004442565b91506020830135620044fa81620044bb565b809150509250929050565b5f806040838503121562004517575f80fd5b823567ffffffffffffffff8111156200452e575f80fd5b8301610120818603121562004541575f80fd5b946020939093013593505050565b5f60c0828403121562004560575f80fd5b50919050565b634e487b7160e01b5f52602160045260245ffd5b600481106200459757634e487b7160e01b5f52602160045260245ffd5b9052565b84516001600160a01b03168152602080860151610180830191620045c9908401826001600160a01b03169052565b5060408601516040830152606086015160608301526080860151608083015260a08601516200460360a08401826001600160a01b03169052565b5060c086015160c083015260e086015160e0830152610100808701518184015250620046346101208301866200457a565b610140820193909352610160015292915050565b5f805f606084860312156200465b575f80fd5b505081359360208301359350604090920135919050565b5f806040838503121562004684575f80fd5b8235620046918162004442565b91506020830135620044fa8162004442565b5f8083601f840112620046b4575f80fd5b50813567ffffffffffffffff811115620046cc575f80fd5b602083019150836020828501011115620046e4575f80fd5b9250929050565b5f805f805f805f8060a0898b03121562004703575f80fd5b883567ffffffffffffffff808211156200471b575f80fd5b620047298c838d01620046a3565b909a50985060208b013591508082111562004742575f80fd5b620047508c838d01620046a3565b909850965060408b013591508082111562004769575f80fd5b50620047788b828c01620046a3565b90955093505060608901356200478e8162004442565b80925050608089013590509295985092959890939650565b5f8060408385031215620047b8575f80fd5b823591506020830135620044fa8162004442565b5f805f8060608587031215620047e0575f80fd5b8435935060208501359250604085013567ffffffffffffffff81111562004805575f80fd5b6200481387828801620046a3565b95989497509550505050565b634e487b7160e01b5f52601160045260245ffd5b5f600182016200484757620048476200481f565b5060010190565b808202811582820484141762000f055762000f056200481f565b634e487b7160e01b5f52601260045260245ffd5b5f826200488d576200488d62004868565b500490565b634e487b7160e01b5f52604160045260245ffd5b604051610120810167ffffffffffffffff81118282101715620048cd57620048cd62004892565b60405290565b5f82601f830112620048e3575f80fd5b813567ffffffffffffffff8082111562004901576200490162004892565b604051601f8301601f19908116603f011681019082821181831017156200492c576200492c62004892565b8160405283815286602085880101111562004945575f80fd5b836020870160208301375f602085830101528094505050505092915050565b5f610120823603121562004976575f80fd5b62004980620048a6565b823567ffffffffffffffff8082111562004998575f80fd5b620049a636838701620048d3565b83526020850135915080821115620049bc575f80fd5b620049ca36838701620048d3565b60208401526040850135915080821115620049e3575f80fd5b50620049f236828601620048d3565b6040830152506060830135606082015262004a106080840162004457565b608082015260a083013560a082015260c083013560c082015260e083013560e082015261010080840135818301525080915050919050565b813562004a558162004442565b81546001600160a01b0319166001600160a01b03919091161781556020820135600182015560408201356002820155606082013560038201556080820135600482015560a09190910135600590910155565b8181038181111562000f055762000f056200481f565b5f6020828403121562004ace575f80fd5b5051919050565b5f6020828403121562004ae6575f80fd5b815162000d078162004442565b8082018082111562000f055762000f056200481f565b634e487b7160e01b5f52603260045260245ffd5b5f806040838503121562004b2f575f80fd5b505080516020909101519092909150565b80516001600160a01b03908116835260208083015182169084015260408083015115159084015260608083015182169084015260809182015116910152565b6001600160a01b038416815260e0810162004b9e602083018562004b40565b8260c0830152949350505050565b5f81518084525f5b8181101562004bd25760208185018101518683018201520162004bb4565b505f602082860101526020601f19601f83011685010191505092915050565b60a081525f62004c0560a083018862004bac565b828103602084015262004c19818862004bac565b604084018790526001600160a01b03861660608501528381036080850152905062004295818562004bac565b5f60018060a01b03808a1683528089166020840152508660408301528560608301528460808301528360a083015260e060c083015262004c8960e083018462004bac565b9998505050505050505050565b805161ffff8116811462000e27575f80fd5b5f805f805f805f60e0888a03121562004cbf575f80fd5b875162004ccc8162004442565b8097505060208801518060020b811462004ce4575f80fd5b955062004cf46040890162004c96565b945062004d046060890162004c96565b935062004d146080890162004c96565b925060a088015160ff8116811462004d2a575f80fd5b60c089015190925062004d3d81620044bb565b8091505092959891949750929550565b6001600160a01b0386811682528515156020830152604082018590528316606082015260a0608082018190525f90620027379083018462004bac565b6001600160a01b0385168152610100810162004da9602083018662004b40565b60c082019390935260e0015292915050565b5f805f806080858703121562004dcf575f80fd5b505082516020840151604085015160609095015191969095509092509050565b5f60ff83168062004e045762004e0462004868565b8060ff8416069150509291505056fe60a060405234801562000010575f80fd5b5060405162000fec38038062000fec8339810160408190526200003391620001c1565b818585600362000044838262000300565b50600462000053828262000300565b5050506001600160a01b0381166200008457604051631e4fbdf760e01b81525f600482015260240160405180910390fd5b6200008f81620000af565b5060808390526006620000a3828262000300565b505050505050620003cc565b600580546001600160a01b038381166001600160a01b0319831681179093556040519116919082907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0905f90a35050565b634e487b7160e01b5f52604160045260245ffd5b5f82601f83011262000124575f80fd5b81516001600160401b038082111562000141576200014162000100565b604051601f8301601f19908116603f011681019082821181831017156200016c576200016c62000100565b816040528381526020925086602085880101111562000189575f80fd5b5f91505b83821015620001ac57858201830151818301840152908201906200018d565b5f602085830101528094505050505092915050565b5f805f805f60a08688031215620001d6575f80fd5b85516001600160401b0380821115620001ed575f80fd5b620001fb89838a0162000114565b9650602088015191508082111562000211575f80fd5b6200021f89838a0162000114565b604089015160608a0151919750955091506001600160a01b038216821462000245575f80fd5b6080880151919350808211156200025a575f80fd5b50620002698882890162000114565b9150509295509295909350565b600181811c908216806200028b57607f821691505b602082108103620002aa57634e487b7160e01b5f52602260045260245ffd5b50919050565b601f821115620002fb57805f5260205f20601f840160051c81016020851015620002d75750805b601f840160051c820191505b81811015620002f8575f8155600101620002e3565b50505b505050565b81516001600160401b038111156200031c576200031c62000100565b62000334816200032d845462000276565b84620002b0565b602080601f8311600181146200036a575f8415620003525750858301515b5f19600386901b1c1916600185901b178555620003c4565b5f85815260208120601f198616915b828110156200039a5788860151825594840194600190910190840162000379565b5085821015620003b857878501515f19600388901b60f8161c191681555b505060018460011b0185555b505050505050565b608051610c00620003ec5f395f818161025801526104270152610c005ff3fe608060405234801561000f575f80fd5b506004361061011c575f3560e01c8063715018a6116100a9578063af35c6c71161006e578063af35c6c71461023e578063bef97c8714610246578063d5abeb0114610253578063dd62ed3e1461027a578063f2fde38b146102b2575f80fd5b8063715018a6146101ed57806379cc6790146101f55780638da5cb5b1461020857806395d89b4114610223578063a9059cbb1461022b575f80fd5b806323b872dd116100ef57806323b872dd1461017b578063313ce5671461018e57806340c10f191461019d57806342966c68146101b257806370a08231146101c5575f80fd5b806303ee438c1461012057806306fdde031461013e578063095ea7b31461014657806318160ddd14610169575b5f80fd5b6101286102c5565b6040516101359190610a43565b60405180910390f35b610128610351565b610159610154366004610aaa565b6103e1565b6040519015158152602001610135565b6002545b604051908152602001610135565b610159610189366004610ad2565b6103fa565b60405160128152602001610135565b6101b06101ab366004610aaa565b61041d565b005b6101b06101c0366004610b0b565b6104b0565b61016d6101d3366004610b22565b6001600160a01b03165f9081526020819052604090205490565b6101b06104c5565b6101b0610203366004610aaa565b6104d8565b6005546040516001600160a01b039091168152602001610135565b610128610530565b610159610239366004610aaa565b61053f565b6101b061054c565b6007546101599060ff1681565b61016d7f000000000000000000000000000000000000000000000000000000000000000081565b61016d610288366004610b42565b6001600160a01b039182165f90815260016020908152604080832093909416825291909152205490565b6101b06102c0366004610b22565b6105d0565b600680546102d290610b73565b80601f01602080910402602001604051908101604052809291908181526020018280546102fe90610b73565b80156103495780601f1061032057610100808354040283529160200191610349565b820191905f5260205f20905b81548152906001019060200180831161032c57829003601f168201915b505050505081565b60606003805461036090610b73565b80601f016020809104026020016040519081016040528092919081815260200182805461038c90610b73565b80156103d75780601f106103ae576101008083540402835291602001916103d7565b820191905f5260205f20905b8154815290600101906020018083116103ba57829003601f168201915b5050505050905090565b5f336103ee81858561060a565b60019150505b92915050565b5f3361040785828561061c565b610412858585610698565b506001949350505050565b6104256106f5565b7f00000000000000000000000000000000000000000000000000000000000000008161045060025490565b61045a9190610bab565b11156104a25760405162461bcd60e51b815260206004820152601260248201527145786365656473206d617820737570706c7960701b60448201526064015b60405180910390fd5b6104ac8282610722565b5050565b6104b86106f5565b6104c23382610756565b50565b6104cd6106f5565b6104d65f61078a565b565b6104e06106f5565b60075460ff16156105265760405162461bcd60e51b815260206004820152601060248201526f151c98591a5b99c81b5a59dc985d195960821b6044820152606401610499565b6104ac8282610756565b60606004805461036090610b73565b5f336103ee818585610698565b6105546106f5565b60075460ff16156105995760405162461bcd60e51b815260206004820152600f60248201526e105b1c9958591e48195b98589b1959608a1b6044820152606401610499565b6007805460ff191660011790556040517feadb24812ab3c9a55c774958184293ebdb6c7f6a2dbab11f397d80c86feb65d3905f90a1565b6105d86106f5565b6001600160a01b03811661060157604051631e4fbdf760e01b81525f6004820152602401610499565b6104c28161078a565b61061783838360016107db565b505050565b6001600160a01b038381165f908152600160209081526040808320938616835292905220545f19811015610692578181101561068457604051637dc7a0d960e11b81526001600160a01b03841660048201526024810182905260448101839052606401610499565b61069284848484035f6107db565b50505050565b6001600160a01b0383166106c157604051634b637e8f60e11b81525f6004820152602401610499565b6001600160a01b0382166106ea5760405163ec442f0560e01b81525f6004820152602401610499565b6106178383836108ad565b6005546001600160a01b031633146104d65760405163118cdaa760e01b8152336004820152602401610499565b6001600160a01b03821661074b5760405163ec442f0560e01b81525f6004820152602401610499565b6104ac5f83836108ad565b6001600160a01b03821661077f57604051634b637e8f60e11b81525f6004820152602401610499565b6104ac825f836108ad565b600580546001600160a01b038381166001600160a01b0319831681179093556040519116919082907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0905f90a35050565b6001600160a01b0384166108045760405163e602df0560e01b81525f6004820152602401610499565b6001600160a01b03831661082d57604051634a1406b160e11b81525f6004820152602401610499565b6001600160a01b038085165f908152600160209081526040808320938716835292905220829055801561069257826001600160a01b0316846001600160a01b03167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9258460405161089f91815260200190565b60405180910390a350505050565b6001600160a01b038316158015906108cd57506001600160a01b03821615155b156109175760075460ff166109175760405162461bcd60e51b815260206004820152601060248201526f151c985b9cd9995c9cc81b1bd8dad95960821b6044820152606401610499565b6106178383836001600160a01b038316610947578060025f82825461093c9190610bab565b909155506109b79050565b6001600160a01b0383165f90815260208190526040902054818110156109995760405163391434e360e21b81526001600160a01b03851660048201526024810182905260448101839052606401610499565b6001600160a01b0384165f9081526020819052604090209082900390555b6001600160a01b0382166109d3576002805482900390556109f1565b6001600160a01b0382165f9081526020819052604090208054820190555b816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef83604051610a3691815260200190565b60405180910390a3505050565b5f602080835283518060208501525f5b81811015610a6f57858101830151858201604001528201610a53565b505f604082860101526040601f19601f8301168501019250505092915050565b80356001600160a01b0381168114610aa5575f80fd5b919050565b5f8060408385031215610abb575f80fd5b610ac483610a8f565b946020939093013593505050565b5f805f60608486031215610ae4575f80fd5b610aed84610a8f565b9250610afb60208501610a8f565b9150604084013590509250925092565b5f60208284031215610b1b575f80fd5b5035919050565b5f60208284031215610b32575f80fd5b610b3b82610a8f565b9392505050565b5f8060408385031215610b53575f80fd5b610b5c83610a8f565b9150610b6a60208401610a8f565b90509250929050565b600181811c90821680610b8757607f821691505b602082108103610ba557634e487b7160e01b5f52602260045260245ffd5b50919050565b808201808211156103f457634e487b7160e01b5f52601160045260245ffdfea264697066735822122090ddc87471e0ddf973a593ecb42949413d62fd9a4d0b7b7eed4e63589596f38964736f6c63430008180033a26469706673582212205356faea0eeeec749b16903fdf6d53ed946111f1316a981814821a1a5e5c9db264736f6c63430008180033",
    "sourceMap": "538:41999:45:-:0;;;11461:551;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;2365:1:34;1505:66;2539;11626:10:45;;1269:95:20;;1322:31;;-1:-1:-1;;;1322:31:20;;1350:1;1322:31;;;935:51:64;908:18;;1322:31:20;;;;;;;;1269:95;1373:32;1392:12;1373:18;:32::i;:::-;-1:-1:-1;;;;;;11656:27:45;::::1;11648:58;;;::::0;-1:-1:-1;;;11648:58:45;;1199:2:64;11648:58:45::1;::::0;::::1;1181:21:64::0;1238:2;1218:18;;;1211:30;-1:-1:-1;;;1257:18:64;;;1250:48;1315:18;;11648:58:45::1;997:342:64::0;11648:58:45::1;-1:-1:-1::0;;;;;11724:39:45;::::1;11716:73;;;::::0;-1:-1:-1;;;11716:73:45;;1546:2:64;11716:73:45::1;::::0;::::1;1528:21:64::0;1585:2;1565:18;;;1558:30;1624:23;1604:18;;;1597:51;1665:18;;11716:73:45::1;1344:345:64::0;11716:73:45::1;-1:-1:-1::0;;;;;11799:34:45;;::::1;;::::0;11843:12;::::1;;::::0;3407:4:::1;11873:29:::0;::::1;;11865:54;;;::::0;-1:-1:-1;;;11865:54:45;;1896:2:64;11865:54:45::1;::::0;::::1;1878:21:64::0;1935:2;1915:18;;;1908:30;-1:-1:-1;;;1954:18:64;;;1947:42;2006:18;;11865:54:45::1;1694:336:64::0;11865:54:45::1;-1:-1:-1::0;;11929:20:45::1;:36:::0;;-1:-1:-1;;;;;;11929:36:45::1;-1:-1:-1::0;;;;;11929:36:45;;;::::1;::::0;;;::::1;::::0;;;11975:13:::1;:30:::0;538:41999;;2011:153:21;2100:13;2093:20;;-1:-1:-1;;;;;;2093:20:21;;;2123:34;2148:8;2123:24;:34::i;:::-;2011:153;:::o;2912:187:20:-;2985:16;3004:6;;-1:-1:-1;;;;;3020:17:20;;;-1:-1:-1;;;;;;3020:17:20;;;;;;3052:40;;3004:6;;;;;;;3052:40;;2985:16;3052:40;2975:124;2912:187;:::o;14:131:64:-;-1:-1:-1;;;;;89:31:64;;79:42;;69:70;;135:1;132;125:12;150:634;300:6;308;316;324;377:3;365:9;356:7;352:23;348:33;345:53;;;394:1;391;384:12;345:53;426:9;420:16;445:31;470:5;445:31;:::i;:::-;540:2;525:18;;519:25;589:2;574:18;;568:25;495:5;;-1:-1:-1;519:25:64;-1:-1:-1;602:33:64;568:25;602:33;:::i;:::-;706:2;691:18;;685:25;654:7;;-1:-1:-1;719:33:64;685:25;719:33;:::i;:::-;150:634;;;;-1:-1:-1;150:634:64;;-1:-1:-1;;150:634:64:o;1694:336::-;538:41999:45;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;",
    "linkReferences": {
      "src/ReservePlacement.sol": {
        "ReservePlacement": [
          {
            "start": 10317,
            "length": 20
          },
          {
            "start": 13669,
            "length": 20
          },
          {
            "start": 14465,
            "length": 20
          }
        ]
      }
    }
  },
  "deployedBytecode": {
    "object": "0x6080604052600436106200031a575f3560e01c806375f0c2f011620001aa578063d4570c1c11620000ea578063e30c3978116200009e578063f2fde38b1162000076578063f2fde38b1462000bb1578063fa461e331462000bd5578063fdd82d111462000bf9578063fdfae4861462000c1d575f80fd5b8063e30c39781462000b34578063e521cb921462000b53578063efc20dad1462000b77575f80fd5b8063d4570c1c1462000a40578063d55be8c61462000a7a578063d9f1aed91462000a91578063dcf844a71462000ab5578063dd1b9c4a1462000ae4578063deb026ec1462000b10575f80fd5b80638663efa4116200015e578063b17acdcd1162000136578063b17acdcd14620009b2578063b6f9ab4b14620009d6578063b8dc491b1462000a05578063bcae25a41462000a29575f80fd5b80638663efa414620008dc5780638da5cb5b1462000970578063a4ce25a7146200098e575f80fd5b806375f0c2f0146200081357806376b0ff74146200082a578063791b98bc146200084157806379ba5097146200087657806383966021146200088d5780638456cb5914620008c5575f80fd5b80633fc8cef311620002765780635c471ad5116200022a57806364df049e116200020257806364df049e146200079357806369ce6d4714620007b4578063709ef23114620007d8578063715018a614620007fc575f80fd5b80635c471ad514620007205780635c975abb146200074f5780635e0a4acd146200076f575f80fd5b80633fc8cef3146200055f5780634373a28614620005ad578063454b060814620005d157806348f719e514620005f557806354147e9e1462000627578063571a26a01462000656575f80fd5b80632833609811620002ce5780632833609814620004ae57806328e0f77e14620004d25780632ad7157314620004f65780633edb917d146200050d5780633ef068d214620005245780633f4ba83a1462000548575f80fd5b806306d49f92146200039b57806309e0625914620003e25780630fda366d1462000406578063121a257f14620004395780631ae9898f14620004735780631e83409a146200048a575f80fd5b366200039757336001600160a01b037f00000000000000000000000000000000000000000000000000000000000000001614620003955760405162461bcd60e51b81526020600482015260146024820152730aae6ca40c4eaf2a8ded6cadce6aed2e8d08aa8960631b60448201526064015b60405180910390fd5b005b5f80fd5b348015620003a7575f80fd5b50620003cd620003b936600462004464565b600b6020525f908152604090205460ff1681565b60405190151581526020015b60405180910390f35b348015620003ee575f80fd5b50620003956200040036600462004482565b62000c34565b34801562000412575f80fd5b506200042a6200042436600462004482565b62000cdd565b604051908152602001620003d9565b34801562000445575f80fd5b506200045d620004573660046200449a565b62000d0e565b60408051928352602083019190915201620003d9565b62000395620004843660046200449a565b62000d6a565b34801562000496575f80fd5b506200042a620004a836600462004464565b62000d9b565b348015620004ba575f80fd5b5062000395620004cc366004620044c9565b62000e2c565b348015620004de575f80fd5b506200042a620004f036600462004505565b62000ee1565b34801562000502575f80fd5b506200042a60025481565b34801562000519575f80fd5b506200042a600c5481565b34801562000530575f80fd5b5062000395620005423660046200454f565b62000f0b565b34801562000554575f80fd5b5062000395620010dc565b3480156200056b575f80fd5b50620005947f000000000000000000000000000000000000000000000000000000000000000081565b6040516001600160a01b039091168152602001620003d9565b348015620005b9575f80fd5b5062000395620005cb36600462004482565b620010f2565b348015620005dd575f80fd5b5062000395620005ef36600462004482565b62001191565b34801562000601575f80fd5b50620003cd6200061336600462004482565b60056020525f908152604090205460ff1681565b34801562000633575f80fd5b506200042a6200064536600462004482565b600d6020525f908152604090205481565b34801562000662575f80fd5b506200070e6200067436600462004482565b600360208181525f92835260409283902083516101208101855281546001600160a01b03908116825260018301548116938201939093526002820154948101949094529182015460608401526004820154608084015260058201541660a0830152600681015460c0830152600781015460e083015260088101546101008301526009810154600a820154600b9092015460ff909116919084565b604051620003d994939291906200459b565b3480156200072c575f80fd5b506200042a6200073e36600462004464565b60086020525f908152604090205481565b3480156200075b575f80fd5b50600154600160a01b900460ff16620003cd565b3480156200077b575f80fd5b50620003956200078d36600462004648565b6200171e565b3480156200079f575f80fd5b5060065462000594906001600160a01b031681565b348015620007c0575f80fd5b506200042a620007d236600462004464565b620017cf565b348015620007e4575f80fd5b5062000395620007f636600462004648565b6200184f565b34801562000808575f80fd5b506200039562001890565b3480156200081f575f80fd5b506200042a611f4081565b34801562000836575f80fd5b506200042a60135481565b3480156200084d575f80fd5b50620005947f000000000000000000000000000000000000000000000000000000000000000081565b34801562000882575f80fd5b5062000395620018ca565b34801562000899575f80fd5b5062000594620008ab36600462004482565b600e6020525f90815260409020546001600160a01b031681565b348015620008d1575f80fd5b50620003956200190f565b348015620008e8575f80fd5b5062000938620008fa36600462004464565b60126020525f90815260409020805460018201546002830154600384015460048501546005909501546001600160a01b039094169492939192909186565b604080516001600160a01b0390971687526020870195909552938501929092526060840152608083015260a082015260c001620003d9565b3480156200097c575f80fd5b505f546001600160a01b031662000594565b3480156200099a575f80fd5b5062000395620009ac36600462004648565b62001923565b348015620009be575f80fd5b506200045d620009d036600462004482565b6200194f565b348015620009e2575f80fd5b506200042a620009f436600462004482565b60106020525f908152604090205481565b34801562000a11575f80fd5b506200039562000a2336600462004672565b62001cb2565b34801562000a35575f80fd5b506200042a60075481565b34801562000a4c575f80fd5b506200042a62000a5e36600462004672565b600a60209081525f928352604080842090915290825290205481565b34801562000a86575f80fd5b506200042a6103e881565b34801562000a9d575f80fd5b506200039562000aaf36600462004482565b62001e59565b34801562000ac1575f80fd5b506200042a62000ad336600462004464565b60096020525f908152604090205481565b34801562000af0575f80fd5b5062000afb61271081565b60405162ffffff9091168152602001620003d9565b34801562000b1c575f80fd5b506200042a62000b2e366004620046eb565b620020c1565b34801562000b40575f80fd5b506001546001600160a01b031662000594565b34801562000b5f575f80fd5b506200039562000b7136600462004464565b62002288565b34801562000b83575f80fd5b506200042a62000b95366004620047a6565b600460209081525f928352604080842090915290825290205481565b34801562000bbd575f80fd5b506200039562000bcf36600462004464565b6200233a565b34801562000be1575f80fd5b506200039562000bf3366004620047cc565b620023ad565b34801562000c05575f80fd5b506200039562000c1736600462004482565b62002472565b34801562000c29575f80fd5b506200042a61138881565b62000c3e62002651565b61138881111562000c835760405162461bcd60e51b815260206004820152600e60248201526d0a6d0c2e4ca40e8dede40d0d2ced60931b60448201526064016200038c565b600c5460408051918252602082018390527fafd7016dba95bc0c303b0838ae8e4829497ed18cc6a0ed00eec5fc7c50148e17910160405180910390a1600c81905560138054905f62000cd58362004833565b919050555050565b5f8181526003602081905260408220600b810154600282015492820154919262000d07926200267f565b9392505050565b5f8281526003602081905260408220600b810154600282015492820154849362000d3c9291879190620026a9565b60068201549093506127109062000d5490856200484e565b62000d6091906200487c565b9150509250929050565b62000d7462002742565b62000d7e62002772565b62000d8d82823460016200279e565b62000d9762002aeb565b5050565b5f62000da662002742565b506001600160a01b0381165f908152600a602090815260408083203380855292528220805492905562000ddc9083908362002b11565b60405181815233906001600160a01b038416907ff7a40077ff7a04c7e61f6f26fb13774259ddf1b6bce9ecf26a8276cdd3992683906020015b60405180910390a362000e2762002aeb565b919050565b62000e3662002651565b6001600160a01b03821662000e835760405162461bcd60e51b81526020600482015260126024820152712d32b937903830bcb6b2b73a103a37b5b2b760711b60448201526064016200038c565b6001600160a01b0382165f818152600b6020908152604091829020805460ff191685151590811790915591519182527f359d3f0085554124a1c9fc8f53602b98df473a1d955d73500399fb2ef8b8cf18910160405180910390a25050565b5f62000eec62002772565b62000f0262000efb8462004964565b8362002b9a565b90505b92915050565b62000f1562002651565b5f62000f25602083018362004464565b6001600160a01b03160362000f725760405162461bcd60e51b81526020600482015260126024820152712d32b937903830bcb6b2b73a103a37b5b2b760711b60448201526064016200038c565b600b5f62000f84602084018462004464565b6001600160a01b0316815260208101919091526040015f205460ff1662000fea5760405162461bcd60e51b815260206004820152601960248201527814185e5b595b9d081d1bdad95b881b9bdd08185b1b1bddd959603a1b60448201526064016200038c565b6200100d81602001358260400135836060013584608001358560a0013562002dcb565b8060125f62001020602084018462004464565b6001600160a01b0316815260208101919091526040015f2062001044828262004a48565b505060138054905f620010578362004833565b909155507f29f62c75478dac4ea9396c9b5e58b4e29d6f7812c6eb05ceaf5d0c776db6b57690506200108d602083018362004464565b604080516001600160a01b039092168252602080850135908301528084013590820152606080840135908201526080808401359082015260a0808401359082015260c00160405180910390a150565b620010e662002651565b620010f0620030eb565b565b620010fc62002651565b6103e88111156200113f5760405162461bcd60e51b815260206004820152600c60248201526b08ccaca40e8dede40d0d2ced60a31b60448201526064016200038c565b60075460408051918252602082018390527f3062378541f1b58e0547bfb13e7d7585153e442e477e263c6e63d4775b3072a6910160405180910390a1600781905560138054905f62000cd58362004833565b6200119b62002742565b5f8181526003602052604090206002600982015460ff166003811115620011c657620011c662004566565b146200120d5760405162461bcd60e51b8152602060048201526015602482015274105d58dd1a5bdb881b9bdd0818dbdb5c1b195d1959605a1b60448201526064016200038c565b5f620012198262003142565b90505f6200123983600b0154845f0160020154855f01600301546200267f565b90505f6200127783606462001257670de0b6b3a7640000806200484e565b620012649060666200484e565b6200127091906200487c565b846200316a565b90505f62001286858462003224565b60098601805460ff191660031790556020808201516001600160a01b03165f90815260089091526040812080549293508692909190620012c890849062004aa7565b92505081905550805f01516001600160a01b031663af35c6c76040518163ffffffff1660e01b81526004015f604051808303815f87803b1580156200130b575f80fd5b505af11580156200131e573d5f803e3d5ffd5b505050505f815f01516001600160a01b03166318160ddd6040518163ffffffff1660e01b8152600401602060405180830381865afa15801562001363573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001389919062004abd565b825f01516001600160a01b031663d5abeb016040518163ffffffff1660e01b8152600401602060405180830381865afa158015620013c9573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620013ef919062004abd565b620013fb919062004aa7565b9050808311156200140a578092505b5f851180156200141957505f83115b15620016b85781516040516340c10f1960e01b8152306004820152602481018590526001600160a01b03909116906340c10f19906044015f604051808303815f87803b15801562001468575f80fd5b505af11580156200147b573d5f803e3d5ffd5b505050505f806200148c84620032f2565b60608601516040516309f56ab160e11b81526001600160a01b0380851660048301528084166024830152612710604483015291821660648201529294509092507f000000000000000000000000000000000000000000000000000000000000000016906313ead562906084016020604051808303815f875af115801562001515573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200153b919062004ad5565b6001600160a01b031660808501526200155584886200331c565b620015638985878a62003595565b5f03620015e3575f89815260106020908152604080832088905586516001600160a01b03168352600890915281208054879290620015a390849062004af3565b909155505060405185815289907fcdb1d21eb5d0afc5770944e2d8725e4e6ff509b828458d1da18c29eda621ad5b9060200160405180910390a2620016b5565b83516040516370a0823160e01b81523060048201525f916001600160a01b0316906370a0823190602401602060405180830381865afa15801562001629573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200164f919062004abd565b90508015620016b3578451604051630852cd8d60e31b8152600481018390526001600160a01b03909116906342966c68906024015f604051808303815f87803b1580156200169b575f80fd5b505af1158015620016ae573d5f803e3d5ffd5b505050505b505b50505b815f01516001600160a01b031663715018a66040518163ffffffff1660e01b81526004015f604051808303815f87803b158015620016f4575f80fd5b505af115801562001707573d5f803e3d5ffd5b505050505050505050506200171b62002aeb565b50565b6200172862002742565b5f62001738848484600162003724565b604051632e1a7d4d60e01b8152600481018290529092507f00000000000000000000000000000000000000000000000000000000000000006001600160a01b03169150632e1a7d4d906024015f604051808303815f87803b1580156200179c575f80fd5b505af1158015620017af573d5f803e3d5ffd5b50505050620017bf3382620039cb565b50620017ca62002aeb565b505050565b5f620017da62002742565b506001600160a01b038082165f908152600960205260408120805491905560065490916200180c918491168362002b11565b6006546040518281526001600160a01b03918216918416907f4f8a50ec1fe3d316970fdadd1f94e0b822f92d31e2bac3c9dc2c6c287de071079060200162000e15565b6200185962002742565b5f80620018698585855f62003724565b9092509050620018846001600160a01b038316338362003a70565b5050620017ca62002aeb565b60405162461bcd60e51b815260206004820152600e60248201526d13dddb995c881c995c5d5a5c995960921b60448201526064016200038c565b60015433906001600160a01b03168114620019045760405163118cdaa760e01b81526001600160a01b03821660048201526024016200038c565b6200171b8162003aa9565b6200191962002651565b620010f062003ac4565b6200192d62002742565b6200193762002772565b620019458383835f6200279e565b620017ca62002aeb565b5f806200195b62002742565b5f83815260036020819052604090912090600982015460ff16600381111562001988576200198862004566565b148015620019a257505f848152600d602052604090205415155b620019de5760405162461bcd60e51b815260206004820152600b60248201526a2737903837b9b4ba34b7b760a91b60448201526064016200038c565b6040805180820182525f868152600d6020908152838220548352878252600f815292812054928201929092529080805b60028110801562001a37575083816002811062001a2f5762001a2f62004b09565b602002015115155b1562001b7f575f807f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031663fc6f7865604051806080016040528089876002811062001a8e5762001a8e62004b09565b60209081029190910151825230828201526fffffffffffffffffffffffffffffffff6040808401829052606093840182905280516001600160e01b031960e088901b16815285516004820152928501516001600160a01b03166024840152840151811660448301529290910151909116606482015260840160408051808303815f875af115801562001b22573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001b48919062004b1d565b909250905062001b59828662004af3565b945062001b67818562004af3565b935050508062001b779062004833565b905062001a0e565b50600184015484546001600160a01b039182169116108062001ba357818362001ba6565b82825b600887015491985096505f906127109062001bc2908a6200484e565b62001bce91906200487c565b90505f612710875f01600801548962001be891906200484e565b62001bf491906200487c565b8754600589015491925062001c18916001600160a01b039182169116848c62003b0a565b6001870154600588015462001c3c916001600160a01b039081169116838b62003b0a565b897f8dcde09e464f5c324d7cbf62dbc0c647b8ad9242592ae364153f2549f4898d0462001c6a848c62004aa7565b62001c76848c62004aa7565b60408051928352602083019190915281018590526060810184905260800160405180910390a25050505050505062001cad62002aeb565b915091565b62001cbc62002742565b62001cc662002651565b6001600160a01b03811662001d0f5760405162461bcd60e51b815260206004820152600e60248201526d16995c9bc81c9958da5c1a595b9d60921b60448201526064016200038c565b6040516370a0823160e01b81523060048201525f906001600160a01b038416906370a0823190602401602060405180830381865afa15801562001d54573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001d7a919062004abd565b6001600160a01b0384165f9081526008602052604090205490915080821162001dd95760405162461bcd60e51b815260206004820152601060248201526f04e6f7468696e6720746f2073776565760841b60448201526064016200038c565b5f62001de6828462004aa7565b905062001dfe6001600160a01b038616858362003a70565b836001600160a01b0316856001600160a01b03167f7b09c29f9106defeccc9ac3b823f3aad0b470d120e5df7aed033b5c43a4bf7188360405162001e4491815260200190565b60405180910390a350505062000d9762002aeb565b62001e6362002742565b5f81815260036020526040902060058101546001600160a01b0316331462001ebc5760405162461bcd60e51b815260206004820152600b60248201526a2737ba1031b932b0ba37b960a91b60448201526064016200038c565b6002600982015460ff16600381111562001eda5762001eda62004566565b148062001f0257506003600982015460ff16600381111562001f005762001f0062004566565b145b62001f485760405162461bcd60e51b8152602060048201526015602482015274105d58dd1a5bdb881b9bdd0818dbdb5c1b195d1959605a1b60448201526064016200038c565b5f8281526005602052604090205460ff161562001f9c5760405162461bcd60e51b815260206004820152601160248201527020b63932b0b23c903bb4ba34323930bbb760791b60448201526064016200038c565b5f62001fa88262003142565b82600a015462001fb9919062004aa7565b90505f8111620020025760405162461bcd60e51b81526020600482015260136024820152724e6f7468696e6720746f20776974686472617760681b60448201526064016200038c565b5f838152600560209081526040808320805460ff191660019081179091558501546001600160a01b031683526008909152812080548392906200204790849062004aa7565b9091555050600582015460018301546200206f916001600160a01b0391821691168362003a70565b60058201546040518281526001600160a01b039091169084907f579e0e2d0cfdb23711bb6034ac9f2ba41e8965a8e24589d1c3cf5604868661fc9060200160405180910390a350506200171b62002aeb565b5f620020cc62002772565b6001600160a01b038084165f90815260126020908152604091829020825160c0810184528154909416808552600182015492850192909252600281015492840192909252600382015460608401526004820154608084015260059091015460a0830152620021705760405162461bcd60e51b815260206004820152601060248201526f139bc81b185d5b98da081c1c995cd95d60821b60448201526064016200038c565b604080516101406020601f8d01819004028201810190925261012081018b81526200227a928291908e908e90819085018382808284375f92019190915250505090825250604080516020601f8d018190048102820181019092528b815291810191908c908c90819084018382808284375f92019190915250505090825250604080516020601f8b0181900481028201810190925289815291810191908a908a90819084018382808284375f920191909152505050908252506020848101519082015283516001600160a01b031660408083019190915284015160608083019190915284015160808083019190915284015160a08083019190915284015160c0909101528462002b9a565b9a9950505050505050505050565b6200229262002651565b6001600160a01b038116620022df5760405162461bcd60e51b815260206004820152601260248201527116995c9bc8199959481c9958da5c1a595b9d60721b60448201526064016200038c565b6006546040516001600160a01b038084169216907fd3890fc76afcfc31cba1dcf2c27b50e2541e4d75039c981855b5b5e03682aea0905f90a3600680546001600160a01b0319166001600160a01b0392909216919091179055565b6200234462002651565b600180546001600160a01b0383166001600160a01b03199091168117909155620023755f546001600160a01b031690565b6001600160a01b03167f38d16b8cac22d99fc7c124b9cd0de2d3fa1faef420bfe791d8c362d765e2270060405160405180910390a350565b6011546001600160a01b031615801590620023d257506011546001600160a01b031633145b620024185760405162461bcd60e51b8152602060048201526015602482015274556e617574686f72697a65642063616c6c6261636b60581b60448201526064016200038c565b5f80620024288385018562004672565b915091505f8613156200244b576200244b6001600160a01b038316338862003a70565b5f8513156200246a576200246a6001600160a01b038216338762003a70565b505050505050565b6200247c62002742565b5f8181526010602052604090205480620024c85760405162461bcd60e51b815260206004820152600c60248201526b139bdd1a1a5b99c81a195b1960a21b60448201526064016200038c565b5f8281526003602081905260408220600b81015460028201549282015491939262002502928592620024fc9290916200267f565b62003224565b5f858152600e60209081526040808320546001600160a01b03908116608086015288845260108352818420849055845116835260089091528120805492935085929091906200255390849062004aa7565b909155505060405163f84e9dcf60e01b815273__$78be89ebf948623d7b4f3f5b3f3a778bc4$__9063f84e9dcf90620025b5907f0000000000000000000000000000000000000000000000000000000000000000908590889060040162004b7f565b602060405180830381865af4158015620025d1573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620025f7919062004abd565b5f858152600f602052604080822092909255905185917fcdb1d21eb5d0afc5770944e2d8725e4e6ff509b828458d1da18c29eda621ad5b916200263c91815260200190565b60405180910390a25050506200171b62002aeb565b5f546001600160a01b03163314620010f05760405163118cdaa760e01b81523360048201526024016200038c565b5f620026958285670de0b6b3a76400006200316a565b620026a1908462004af3565b949350505050565b5f80620026cd8486620026c5670de0b6b3a7640000806200484e565b600162003bb6565b90505f620027298487620026e38a60026200484e565b620026ef919062004af3565b620026fb90896200484e565b670de0b6b3a76400006200271081806200484e565b6200271d9060026200484e565b620026c591906200484e565b905062002737818362004af3565b979650505050505050565b6200274c62003c0c565b60027f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b600154600160a01b900460ff1615620010f05760405163d93c066560e01b815260040160405180910390fd5b5f620027ac85858462003c4f565b90505f80620027bc838762003d7d565b600686015492985090935091505f9061271090620027db90856200484e565b620027e791906200487c565b90505f620027f6828562004af3565b9050868111156200283e5760405162461bcd60e51b815260206004820152601160248201527014db1a5c1c1859d948195e18d959591959607a1b60448201526064016200038c565b8385600a015f82825462002853919062004af3565b925050819055508785600b015f8282546200286f919062004af3565b90915550505f898152600460209081526040808320338452909152812080548a92906200289e90849062004af3565b909155505060018501546001600160a01b03165f9081526008602052604081208054839290620028d090849062004af3565b909155505060018501546001600160a01b03165f90815260096020526040812080548492906200290290849062004af3565b909155505082156200291e5760098501805460ff191660021790555b8515620029b6577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031663d0e30db0826040518263ffffffff1660e01b81526004015f604051808303818588803b1580156200297f575f80fd5b505af115801562002992573d5f803e3d5ffd5b5050505050620029b0338289620029aa919062004aa7565b620039cb565b620029d0565b6001850154620029d0906001600160a01b03168262003e3f565b84546040516340c10f1960e01b8152336004820152602481018a90526001600160a01b03909116906340c10f19906044015f604051808303815f87803b15801562002a19575f80fd5b505af115801562002a2c573d5f803e3d5ffd5b50505050600a850154600b860154604080518b8152602081018890529081018590526060810192909252608082015233908a907fc938e879cd47aa84d5893377578d6c211ccd96f382228c42c1bb6a8eaa71a0849060a00160405180910390a3821562002ae057887fc7502df20ccf846bf5005f01564bb502b56dcec19f0e2d0575c4369cc5e3b53b86600a015487600b015460405162002ad7929190918252602082015260400190565b60405180910390a25b505050505050505050565b60017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b5f811162002b555760405162461bcd60e51b815260206004820152601060248201526f4e6f7468696e6720746f20636c61696d60801b60448201526064016200038c565b6001600160a01b0383165f908152600860205260408120805483929062002b7e90849062004aa7565b90915550620017ca90506001600160a01b038416838362003a70565b5f601354821462002bde5760405162461bcd60e51b815260206004820152600d60248201526c15195c9b5cc818da185b99d959609a1b60448201526064016200038c565b60808301516001600160a01b03165f908152600b602052604090205460ff1662002c475760405162461bcd60e51b815260206004820152601960248201527814185e5b595b9d081d1bdad95b881b9bdd08185b1b1bddd959603a1b60448201526064016200038c565b62002c6b83606001518460a001518560c001518660e0015187610100015162002dcb565b60028054905f62002c7c8362004833565b9190505590505f835f01518460200151856060015130876040015160405162002ca59062004434565b62002cb595949392919062004bf1565b604051809103905ff08015801562002ccf573d5f803e3d5ffd5b505f8381526003602081905260409182902080546001600160a01b03199081166001600160a01b0386811691909117835560808a01516001808501805485169383169390931790925560a08b01516002850181905560c08c015195850186905560e08c015160048601819055600586018054339616861790556007805460068801556101008e0151908701819055600c54600888015560098701805460ff19169095179094558c88015197519899509497889794968b967f78f87bd22347e4e37db1ab310c6ce7e1780121e5e48207cd0b02d39ee87d28349662002dba968d96959490919062004c45565b60405180910390a350505092915050565b620f424084101562002e155760405162461bcd60e51b81526020600482015260126024820152714261736520707269636520746f6f206c6f7760701b60448201526064016200038c565b5f821162002e575760405162461bcd60e51b815260206004820152600e60248201526d5a65726f206d617820726169736560901b60448201526064016200038c565b611f40811015801562002e6c57506127108111155b62002eba5760405162461bcd60e51b815260206004820152601760248201527f496e76616c6964206c697175696469747920736861726500000000000000000060448201526064016200038c565b6ec097ce7bc90715b34b9f1000000000851115801562002eed5750722cd76fe086b93ce2f768a00b22a000000000008411155b801562002f0d5750722cd76fe086b93ce2f768a00b22a000000000008311155b801562002f2b5750701d6329f1c35ca4bfabb9f56100000000008211155b62002f6b5760405162461bcd60e51b815260206004820152600f60248201526e4375727665206f766572666c6f777360881b60448201526064016200038c565b5f62002f7b5f8487878a62003f8b565b90505f62002f8b8287876200267f565b90505f61271062002f9d85876200484e565b62002fa991906200487c565b90505f62002fe982606462002fc7670de0b6b3a7640000806200484e565b62002fd49060666200484e565b62002fe091906200487c565b85600162003bb6565b90508862002ff8828662004af3565b1115620030485760405162461bcd60e51b815260206004820152601e60248201527f537570706c7920746f6f20736d616c6c20666f72206c6971756964697479000060448201526064016200038c565b620f42406200306b83670de0b6b3a7640000620030658762004032565b6200316a565b101580156200309d57506a084595161401484a0000006200309a83670de0b6b3a7640000620030658c62004032565b11155b62002ae05760405162461bcd60e51b815260206004820152601b60248201527f506f6f6c206c6971756964697479206f7574206f662072616e6765000000000060448201526064016200038c565b620030f5620041a8565b6001805460ff60a01b191690557f5db9ee0a495bf2e6ff9c91a7834c1ba4fdd244a5e8aa4e537bd38aeae4b073aa335b6040516001600160a01b03909116815260200160405180910390a1565b5f612710825f016007015483600a01546200315e91906200484e565b62000f0591906200487c565b5f805f620031798686620041d3565b91509150815f03620031a25783818162003197576200319762004868565b049250505062000d07565b818411620031bc57620031bc6003851502601118620041ef565b5f848688095f868103871696879004966002600389028118808a02820302808a02820302808a02820302808a02820302808a02820302808a02909103029181900381900460010185841190960395909502919093039390930492909217029150509392505050565b6040805160a0810182525f60608201819052608082015283546001600160a01b03908116808352600186015490911660208301819052118183018190529151631d0108e760e31b81526004810184905260248101929092529073__$78be89ebf948623d7b4f3f5b3f3a778bc4$__9063e808473890604401602060405180830381865af4158015620032b8573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620032de919062004ad5565b6001600160a01b0316606082015292915050565b5f8082604001516200330b576020830151835162003313565b825160208401515b91509150915091565b5f826080015190505f816001600160a01b0316633850c7bd6040518163ffffffff1660e01b815260040160e060405180830381865afa15801562003362573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003388919062004ca8565b50505050606087015192935050506001600160a01b03908116908216818111911480620033bc575084604001511515811515145b15620033c9575050505050565b5f80620033d687620032f2565b601180546001600160a01b0319166001600160a01b0389811691821790925560608b8101516040805187861660208201529486168582015280518086038201815292850190819052630251596160e31b90529496509294505f938493919263128acb08926200344f9230928b928f929160640162004d4d565b60408051808303815f875af11580156200346b573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003491919062004b1d565b601180546001600160a01b031916905560408051633850c7bd60e01b815290519294509092506001600160a01b03891691633850c7bd9160048082019260e0929091908290030181865afa158015620034ec573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003512919062004ca8565b5050505060608c015192985050506001600160a01b0380881691161480156200354757508462003543578062003545565b815b155b62002ae05760405162461bcd60e51b815260206004820152601860248201527f506f6f6c207072696365206e6f7420636f72726563746564000000000000000060448201526064016200038c565b5f805f8073__$78be89ebf948623d7b4f3f5b3f3a778bc4$__631be4c7d37f00000000000000000000000000000000000000000000000000000000000000008989896040518563ffffffff1660e01b8152600401620035f8949392919062004d89565b608060405180830381865af415801562003614573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200363a919062004dbb565b909650919450925090505f8390036200368d5760405162461bcd60e51b8152602060048201526014602482015273131a5c5d5a591a5d1e481b9bdd081c1b1858d95960621b60448201526064016200038c565b5f888152600d60209081526040808320869055600f825280832085905560808a81018051600e85529483902080546001600160a01b0319166001600160a01b039687161790555182519416845291830186905282018690526060820183905289917f0d9e69eea1226c3cc6b24c170c2b55d6c198272e003451d42e20a842c1d9b914910160405180910390a2505050949350505050565b5f805f6200373487878662003c4f565b5f888152600460209081526040808320338452909152902054909150861115620037935760405162461bcd60e51b815260206004820152600f60248201526e457863656564732062616c616e636560881b60448201526064016200038c565b5f620037b282600b015488845f0160020154855f016003015462004200565b90505f612710835f016006015483620037cc91906200484e565b620037d891906200487c565b9050620037e6818362004aa7565b9350868410156200382e5760405162461bcd60e51b815260206004820152601160248201527014db1a5c1c1859d948195e18d959591959607a1b60448201526064016200038c565b6001830154600a840180546001600160a01b03909216965083915f906200385790849062004aa7565b925050819055508783600b015f82825462003873919062004aa7565b90915550505f898152600460209081526040808320338452909152812080548a9290620038a290849062004aa7565b90915550506001600160a01b0385165f9081526008602052604081208054869290620038d090849062004aa7565b90915550506001600160a01b0385165f9081526009602052604081208054839290620038fe90849062004af3565b9091555050825460405163079cc67960e41b8152336004820152602481018a90526001600160a01b03909116906379cc6790906044015f604051808303815f87803b1580156200394c575f80fd5b505af11580156200395f573d5f803e3d5ffd5b50505050600a830154600b840154604080518b8152602081018690529081018490526060810192909252608082015233908a907fd7fd93110c86e222ad62b2a786fdc3afd88c4c21f9092614ca01365ba432073c9060a00160405180910390a350505094509492505050565b805f03620039d7575050565b5f826001600160a01b0316826040515f6040518083038185875af1925050503d805f811462003a22576040519150601f19603f3d011682016040523d82523d5f602084013e62003a27565b606091505b5050905080620017ca5760405162461bcd60e51b8152602060048201526013602482015272115512081d1c985b9cd9995c8819985a5b1959606a1b60448201526064016200038c565b62003a7f8383836001620042a1565b620017ca57604051635274afe760e01b81526001600160a01b03841660048201526024016200038c565b600180546001600160a01b03191690556200171b8162004305565b62003ace62002772565b6001805460ff60a01b1916600160a01b1790557f62e78cea01bee320cd4e420270b5ea74000d11b0c9f74754ebdbfc544b05a258620031253390565b6001600160a01b0384165f908152600960205260408120805484929062003b3390849062004af3565b9091555062003b459050828262004aa7565b6001600160a01b038086165f908152600a602090815260408083209388168352929052908120805490919062003b7d90849062004af3565b90915550506001600160a01b0384165f908152600860205260408120805483929062003bab90849062004af3565b909155505050505050565b5f62003bea62003bc68362004354565b801562003be557505f848062003be05762003be062004868565b868809115b151590565b62003bf78686866200316a565b62003c03919062004af3565b95945050505050565b7f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0054600203620010f057604051633ee5aeb560e01b815260040160405180910390fd5b5f8381526003602052604090206001600982015460ff16600381111562003c7a5762003c7a62004566565b1462003cbe5760405162461bcd60e51b815260206004820152601260248201527141756374696f6e206e6f742061637469766560701b60448201526064016200038c565b5f831162003cfd5760405162461bcd60e51b815260206004820152600b60248201526a16995c9bc8185b5bdd5b9d60aa1b60448201526064016200038c565b81158062003d3b575060018101547f00000000000000000000000000000000000000000000000000000000000000006001600160a01b039081169116145b62000d075760405162461bcd60e51b815260206004820152601160248201527009cdee840e0e4d2c6cac840d2dc408aa89607b1b60448201526064016200038c565b600b8201546002830154600384015483925f92839262003da092918691620026a9565b91505f85600a0154865f016004015462003dbb919062004aa7565b90508083101562003dd057505f905062003e38565b8083111562003e3257600b8601546002870154600388015462003df7929184918962003f8b565b9350835f0362003e12575f8060019350935093505062003e38565b600b8601546002870154600388015462003e2f92918791620026a9565b92505b50600190505b9250925092565b6040516370a0823160e01b81523060048201525f906001600160a01b038416906370a0823190602401602060405180830381865afa15801562003e84573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003eaa919062004abd565b905062003ec36001600160a01b03841633308562004385565b6040516370a0823160e01b8152306004820152829082906001600160a01b038616906370a0823190602401602060405180830381865afa15801562003f0a573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003f30919062004abd565b62003f3c919062004aa7565b14620017ca5760405162461bcd60e51b815260206004820152601960248201527f556e737570706f72746564207061796d656e7420746f6b656e0000000000000060448201526064016200038c565b5f8062003fad8662003fa6670de0b6b3a7640000806200484e565b876200316a565b62003fba90600162004af3565b90508281111562003fc85750815b5f5b8181101562002737575f600262003fe2848462004af3565b62003fef90600162004af3565b62003ffb91906200487c565b9050876200400c8a838a8a620026a9565b116200401b578091506200402b565b6200402860018262004aa7565b92505b5062003fca565b5f6001821162004040575090565b816001600160801b82106200405a5760809190911c9060401b5b680100000000000000008210620040765760409190911c9060201b5b64010000000082106200408e5760209190911c9060101b5b620100008210620040a45760109190911c9060081b5b6101008210620040b95760089190911c9060041b5b60108210620040cd5760049190911c9060021b5b60048210620040da5760011b5b600302600190811c90818581620040f557620040f562004868565b048201901c9050600181858162004110576200411062004868565b048201901c905060018185816200412b576200412b62004868565b048201901c9050600181858162004146576200414662004868565b048201901c9050600181858162004161576200416162004868565b048201901c905060018185816200417c576200417c62004868565b048201901c90506200419f81858162004199576200419962004868565b04821190565b90039392505050565b600154600160a01b900460ff16620010f057604051638dfc202b60e01b815260040160405180910390fd5b5f805f1983850993909202808410938190039390930393915050565b634e487b715f52806020526024601cfd5b5f806200420e858762004aa7565b90505f6200422b858762003065670de0b6b3a7640000806200484e565b90505f620042878588620042418660026200484e565b6200424d919062004af3565b62004259908a6200484e565b670de0b6b3a76400006200426e81806200484e565b6200427b9060026200484e565b6200306591906200484e565b905062004295818362004af3565b98975050505050505050565b60405163a9059cbb60e01b5f8181526001600160a01b038616600452602485905291602083604481808b5af1925060015f51148316620042f9578383151615620042ed573d5f823e3d81fd5b5f873b113d1516831692505b60405250949350505050565b5f80546001600160a01b038381166001600160a01b0319831681178455604051919092169283917f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e09190a35050565b5f60028260038111156200436c576200436c62004566565b62004378919062004def565b60ff166001149050919050565b62004395848484846001620043c5565b620043bf57604051635274afe760e01b81526001600160a01b03851660048201526024016200038c565b50505050565b6040516323b872dd60e01b5f8181526001600160a01b038781166004528616602452604485905291602083606481808c5af1925060015f511483166200442357838315161562004417573d5f823e3d81fd5b5f883b113d1516831692505b604052505f60605295945050505050565b610fec8062004e1483390190565b6001600160a01b03811681146200171b575f80fd5b803562000e278162004442565b5f6020828403121562004475575f80fd5b813562000d078162004442565b5f6020828403121562004493575f80fd5b5035919050565b5f8060408385031215620044ac575f80fd5b50508035926020909101359150565b80151581146200171b575f80fd5b5f8060408385031215620044db575f80fd5b8235620044e88162004442565b91506020830135620044fa81620044bb565b809150509250929050565b5f806040838503121562004517575f80fd5b823567ffffffffffffffff8111156200452e575f80fd5b8301610120818603121562004541575f80fd5b946020939093013593505050565b5f60c0828403121562004560575f80fd5b50919050565b634e487b7160e01b5f52602160045260245ffd5b600481106200459757634e487b7160e01b5f52602160045260245ffd5b9052565b84516001600160a01b03168152602080860151610180830191620045c9908401826001600160a01b03169052565b5060408601516040830152606086015160608301526080860151608083015260a08601516200460360a08401826001600160a01b03169052565b5060c086015160c083015260e086015160e0830152610100808701518184015250620046346101208301866200457a565b610140820193909352610160015292915050565b5f805f606084860312156200465b575f80fd5b505081359360208301359350604090920135919050565b5f806040838503121562004684575f80fd5b8235620046918162004442565b91506020830135620044fa8162004442565b5f8083601f840112620046b4575f80fd5b50813567ffffffffffffffff811115620046cc575f80fd5b602083019150836020828501011115620046e4575f80fd5b9250929050565b5f805f805f805f8060a0898b03121562004703575f80fd5b883567ffffffffffffffff808211156200471b575f80fd5b620047298c838d01620046a3565b909a50985060208b013591508082111562004742575f80fd5b620047508c838d01620046a3565b909850965060408b013591508082111562004769575f80fd5b50620047788b828c01620046a3565b90955093505060608901356200478e8162004442565b80925050608089013590509295985092959890939650565b5f8060408385031215620047b8575f80fd5b823591506020830135620044fa8162004442565b5f805f8060608587031215620047e0575f80fd5b8435935060208501359250604085013567ffffffffffffffff81111562004805575f80fd5b6200481387828801620046a3565b95989497509550505050565b634e487b7160e01b5f52601160045260245ffd5b5f600182016200484757620048476200481f565b5060010190565b808202811582820484141762000f055762000f056200481f565b634e487b7160e01b5f52601260045260245ffd5b5f826200488d576200488d62004868565b500490565b634e487b7160e01b5f52604160045260245ffd5b604051610120810167ffffffffffffffff81118282101715620048cd57620048cd62004892565b60405290565b5f82601f830112620048e3575f80fd5b813567ffffffffffffffff8082111562004901576200490162004892565b604051601f8301601f19908116603f011681019082821181831017156200492c576200492c62004892565b8160405283815286602085880101111562004945575f80fd5b836020870160208301375f602085830101528094505050505092915050565b5f610120823603121562004976575f80fd5b62004980620048a6565b823567ffffffffffffffff8082111562004998575f80fd5b620049a636838701620048d3565b83526020850135915080821115620049bc575f80fd5b620049ca36838701620048d3565b60208401526040850135915080821115620049e3575f80fd5b50620049f236828601620048d3565b6040830152506060830135606082015262004a106080840162004457565b608082015260a083013560a082015260c083013560c082015260e083013560e082015261010080840135818301525080915050919050565b813562004a558162004442565b81546001600160a01b0319166001600160a01b03919091161781556020820135600182015560408201356002820155606082013560038201556080820135600482015560a09190910135600590910155565b8181038181111562000f055762000f056200481f565b5f6020828403121562004ace575f80fd5b5051919050565b5f6020828403121562004ae6575f80fd5b815162000d078162004442565b8082018082111562000f055762000f056200481f565b634e487b7160e01b5f52603260045260245ffd5b5f806040838503121562004b2f575f80fd5b505080516020909101519092909150565b80516001600160a01b03908116835260208083015182169084015260408083015115159084015260608083015182169084015260809182015116910152565b6001600160a01b038416815260e0810162004b9e602083018562004b40565b8260c0830152949350505050565b5f81518084525f5b8181101562004bd25760208185018101518683018201520162004bb4565b505f602082860101526020601f19601f83011685010191505092915050565b60a081525f62004c0560a083018862004bac565b828103602084015262004c19818862004bac565b604084018790526001600160a01b03861660608501528381036080850152905062004295818562004bac565b5f60018060a01b03808a1683528089166020840152508660408301528560608301528460808301528360a083015260e060c083015262004c8960e083018462004bac565b9998505050505050505050565b805161ffff8116811462000e27575f80fd5b5f805f805f805f60e0888a03121562004cbf575f80fd5b875162004ccc8162004442565b8097505060208801518060020b811462004ce4575f80fd5b955062004cf46040890162004c96565b945062004d046060890162004c96565b935062004d146080890162004c96565b925060a088015160ff8116811462004d2a575f80fd5b60c089015190925062004d3d81620044bb565b8091505092959891949750929550565b6001600160a01b0386811682528515156020830152604082018590528316606082015260a0608082018190525f90620027379083018462004bac565b6001600160a01b0385168152610100810162004da9602083018662004b40565b60c082019390935260e0015292915050565b5f805f806080858703121562004dcf575f80fd5b505082516020840151604085015160609095015191969095509092509050565b5f60ff83168062004e045762004e0462004868565b8060ff8416069150509291505056fe60a060405234801562000010575f80fd5b5060405162000fec38038062000fec8339810160408190526200003391620001c1565b818585600362000044838262000300565b50600462000053828262000300565b5050506001600160a01b0381166200008457604051631e4fbdf760e01b81525f600482015260240160405180910390fd5b6200008f81620000af565b5060808390526006620000a3828262000300565b505050505050620003cc565b600580546001600160a01b038381166001600160a01b0319831681179093556040519116919082907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0905f90a35050565b634e487b7160e01b5f52604160045260245ffd5b5f82601f83011262000124575f80fd5b81516001600160401b038082111562000141576200014162000100565b604051601f8301601f19908116603f011681019082821181831017156200016c576200016c62000100565b816040528381526020925086602085880101111562000189575f80fd5b5f91505b83821015620001ac57858201830151818301840152908201906200018d565b5f602085830101528094505050505092915050565b5f805f805f60a08688031215620001d6575f80fd5b85516001600160401b0380821115620001ed575f80fd5b620001fb89838a0162000114565b9650602088015191508082111562000211575f80fd5b6200021f89838a0162000114565b604089015160608a0151919750955091506001600160a01b038216821462000245575f80fd5b6080880151919350808211156200025a575f80fd5b50620002698882890162000114565b9150509295509295909350565b600181811c908216806200028b57607f821691505b602082108103620002aa57634e487b7160e01b5f52602260045260245ffd5b50919050565b601f821115620002fb57805f5260205f20601f840160051c81016020851015620002d75750805b601f840160051c820191505b81811015620002f8575f8155600101620002e3565b50505b505050565b81516001600160401b038111156200031c576200031c62000100565b62000334816200032d845462000276565b84620002b0565b602080601f8311600181146200036a575f8415620003525750858301515b5f19600386901b1c1916600185901b178555620003c4565b5f85815260208120601f198616915b828110156200039a5788860151825594840194600190910190840162000379565b5085821015620003b857878501515f19600388901b60f8161c191681555b505060018460011b0185555b505050505050565b608051610c00620003ec5f395f818161025801526104270152610c005ff3fe608060405234801561000f575f80fd5b506004361061011c575f3560e01c8063715018a6116100a9578063af35c6c71161006e578063af35c6c71461023e578063bef97c8714610246578063d5abeb0114610253578063dd62ed3e1461027a578063f2fde38b146102b2575f80fd5b8063715018a6146101ed57806379cc6790146101f55780638da5cb5b1461020857806395d89b4114610223578063a9059cbb1461022b575f80fd5b806323b872dd116100ef57806323b872dd1461017b578063313ce5671461018e57806340c10f191461019d57806342966c68146101b257806370a08231146101c5575f80fd5b806303ee438c1461012057806306fdde031461013e578063095ea7b31461014657806318160ddd14610169575b5f80fd5b6101286102c5565b6040516101359190610a43565b60405180910390f35b610128610351565b610159610154366004610aaa565b6103e1565b6040519015158152602001610135565b6002545b604051908152602001610135565b610159610189366004610ad2565b6103fa565b60405160128152602001610135565b6101b06101ab366004610aaa565b61041d565b005b6101b06101c0366004610b0b565b6104b0565b61016d6101d3366004610b22565b6001600160a01b03165f9081526020819052604090205490565b6101b06104c5565b6101b0610203366004610aaa565b6104d8565b6005546040516001600160a01b039091168152602001610135565b610128610530565b610159610239366004610aaa565b61053f565b6101b061054c565b6007546101599060ff1681565b61016d7f000000000000000000000000000000000000000000000000000000000000000081565b61016d610288366004610b42565b6001600160a01b039182165f90815260016020908152604080832093909416825291909152205490565b6101b06102c0366004610b22565b6105d0565b600680546102d290610b73565b80601f01602080910402602001604051908101604052809291908181526020018280546102fe90610b73565b80156103495780601f1061032057610100808354040283529160200191610349565b820191905f5260205f20905b81548152906001019060200180831161032c57829003601f168201915b505050505081565b60606003805461036090610b73565b80601f016020809104026020016040519081016040528092919081815260200182805461038c90610b73565b80156103d75780601f106103ae576101008083540402835291602001916103d7565b820191905f5260205f20905b8154815290600101906020018083116103ba57829003601f168201915b5050505050905090565b5f336103ee81858561060a565b60019150505b92915050565b5f3361040785828561061c565b610412858585610698565b506001949350505050565b6104256106f5565b7f00000000000000000000000000000000000000000000000000000000000000008161045060025490565b61045a9190610bab565b11156104a25760405162461bcd60e51b815260206004820152601260248201527145786365656473206d617820737570706c7960701b60448201526064015b60405180910390fd5b6104ac8282610722565b5050565b6104b86106f5565b6104c23382610756565b50565b6104cd6106f5565b6104d65f61078a565b565b6104e06106f5565b60075460ff16156105265760405162461bcd60e51b815260206004820152601060248201526f151c98591a5b99c81b5a59dc985d195960821b6044820152606401610499565b6104ac8282610756565b60606004805461036090610b73565b5f336103ee818585610698565b6105546106f5565b60075460ff16156105995760405162461bcd60e51b815260206004820152600f60248201526e105b1c9958591e48195b98589b1959608a1b6044820152606401610499565b6007805460ff191660011790556040517feadb24812ab3c9a55c774958184293ebdb6c7f6a2dbab11f397d80c86feb65d3905f90a1565b6105d86106f5565b6001600160a01b03811661060157604051631e4fbdf760e01b81525f6004820152602401610499565b6104c28161078a565b61061783838360016107db565b505050565b6001600160a01b038381165f908152600160209081526040808320938616835292905220545f19811015610692578181101561068457604051637dc7a0d960e11b81526001600160a01b03841660048201526024810182905260448101839052606401610499565b61069284848484035f6107db565b50505050565b6001600160a01b0383166106c157604051634b637e8f60e11b81525f6004820152602401610499565b6001600160a01b0382166106ea5760405163ec442f0560e01b81525f6004820152602401610499565b6106178383836108ad565b6005546001600160a01b031633146104d65760405163118cdaa760e01b8152336004820152602401610499565b6001600160a01b03821661074b5760405163ec442f0560e01b81525f6004820152602401610499565b6104ac5f83836108ad565b6001600160a01b03821661077f57604051634b637e8f60e11b81525f6004820152602401610499565b6104ac825f836108ad565b600580546001600160a01b038381166001600160a01b0319831681179093556040519116919082907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0905f90a35050565b6001600160a01b0384166108045760405163e602df0560e01b81525f6004820152602401610499565b6001600160a01b03831661082d57604051634a1406b160e11b81525f6004820152602401610499565b6001600160a01b038085165f908152600160209081526040808320938716835292905220829055801561069257826001600160a01b0316846001600160a01b03167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9258460405161089f91815260200190565b60405180910390a350505050565b6001600160a01b038316158015906108cd57506001600160a01b03821615155b156109175760075460ff166109175760405162461bcd60e51b815260206004820152601060248201526f151c985b9cd9995c9cc81b1bd8dad95960821b6044820152606401610499565b6106178383836001600160a01b038316610947578060025f82825461093c9190610bab565b909155506109b79050565b6001600160a01b0383165f90815260208190526040902054818110156109995760405163391434e360e21b81526001600160a01b03851660048201526024810182905260448101839052606401610499565b6001600160a01b0384165f9081526020819052604090209082900390555b6001600160a01b0382166109d3576002805482900390556109f1565b6001600160a01b0382165f9081526020819052604090208054820190555b816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef83604051610a3691815260200190565b60405180910390a3505050565b5f602080835283518060208501525f5b81811015610a6f57858101830151858201604001528201610a53565b505f604082860101526040601f19601f8301168501019250505092915050565b80356001600160a01b0381168114610aa5575f80fd5b919050565b5f8060408385031215610abb575f80fd5b610ac483610a8f565b946020939093013593505050565b5f805f60608486031215610ae4575f80fd5b610aed84610a8f565b9250610afb60208501610a8f565b9150604084013590509250925092565b5f60208284031215610b1b575f80fd5b5035919050565b5f60208284031215610b32575f80fd5b610b3b82610a8f565b9392505050565b5f8060408385031215610b53575f80fd5b610b5c83610a8f565b9150610b6a60208401610a8f565b90509250929050565b600181811c90821680610b8757607f821691505b602082108103610ba557634e487b7160e01b5f52602260045260245ffd5b50919050565b808201808211156103f457634e487b7160e01b5f52601160045260245ffdfea264697066735822122090ddc87471e0ddf973a593ecb42949413d62fd9a4d0b7b7eed4e63589596f38964736f6c63430008180033a26469706673582212205356faea0eeeec749b16903fdf6d53ed946111f1316a981814821a1a5e5c9db264736f6c63430008180033",
    "sourceMap": "538:41999:45:-:0;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;37580:10;-1:-1:-1;;;;;37602:4:45;37580:27;;37572:60;;;;-1:-1:-1;;;37572:60:45;;216:2:64;37572:60:45;;;198:21:64;255:2;235:18;;;228:30;-1:-1:-1;;;274:18:64;;;267:50;334:18;;37572:60:45;;;;;;;;;538:41999;;;;;5530:51;;;;;;;;;;-1:-1:-1;5530:51:45;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;1055:14:64;;1048:22;1030:41;;1018:2;1003:18;5530:51:45;;;;;;;;38824:285;;;;;;;;;;-1:-1:-1;38824:285:45;;;;;:::i;:::-;;:::i;41850:291::-;;;;;;;;;;-1:-1:-1;41850:291:45;;;;;:::i;:::-;;:::i;:::-;;;1413:25:64;;;1401:2;1386:18;41850:291:45;1267:177:64;42147:388:45;;;;;;;;;;-1:-1:-1;42147:388:45;;;;;:::i;:::-;;:::i;:::-;;;;1876:25:64;;;1932:2;1917:18;;1910:34;;;;1849:18;42147:388:45;1702:248:64;18001:162:45;;;;;;:::i;:::-;;:::i;36110:292::-;;;;;;;;;;-1:-1:-1;36110:292:45;;;;;:::i;:::-;;:::i;40084:250::-;;;;;;;;;;-1:-1:-1;40084:250:45;;;;;:::i;:::-;;:::i;12274:207::-;;;;;;;;;;-1:-1:-1;12274:207:45;;;;;:::i;:::-;;:::i;2912:27::-;;;;;;;;;;;;;;;;7150:35;;;;;;;;;;;;;;;;39332:597;;;;;;;;;;-1:-1:-1;39332:597:45;;;;;:::i;:::-;;:::i;41360:65::-;;;;;;;;;;;;;:::i;9097:28::-;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;;3702:32:64;;;3684:51;;3672:2;3657:18;9097:28:45;3522:219:64;38397:238:45;;;;;;;;;;-1:-1:-1;38397:238:45;;;;;:::i;:::-;;:::i;26688:2387::-;;;;;;;;;;-1:-1:-1;26688:2387:45;;;;;:::i;:::-;;:::i;3072:49::-;;;;;;;;;;-1:-1:-1;3072:49:45;;;;;:::i;:::-;;;;;;;;;;;;;;;;7553:45;;;;;;;;;;-1:-1:-1;7553:45:45;;;;;:::i;:::-;;;;;;;;;;;;;;2945:47;;;;;;;;;;-1:-1:-1;2945:47:45;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;;2945:47:45;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;4634:44::-;;;;;;;;;;-1:-1:-1;4634:44:45;;;;;:::i;:::-;;;;;;;;;;;;;;1726:84:33;;;;;;;;;;-1:-1:-1;1796:7:33;;-1:-1:-1;;;1796:7:33;;;;1726:84;;22980:245:45;;;;;;;;;;-1:-1:-1;22980:245:45;;;;;:::i;:::-;;:::i;3144:35::-;;;;;;;;;;-1:-1:-1;3144:35:45;;;;-1:-1:-1;;;;;3144:35:45;;;36531:318;;;;;;;;;;-1:-1:-1;36531:318:45;;;;;:::i;:::-;;:::i;22653:238::-;;;;;;;;;;-1:-1:-1;22653:238:45;;;;;:::i;:::-;;:::i;41658:91::-;;;;;;;;;;;;;:::i;3860:48::-;;;;;;;;;;;;3904:4;3860:48;;8861:27;;;;;;;;;;;;;;;;6900:60;;;;;;;;;;;;;;;2244:229:21;;;;;;;;;;;;;:::i;7604:41:45:-;;;;;;;;;;-1:-1:-1;7604:41:45;;;;;:::i;:::-;;;;;;;;;;;;-1:-1:-1;;;;;7604:41:45;;;41293:61;;;;;;;;;;;;;:::i;8430:53::-;;;;;;;;;;-1:-1:-1;8430:53:45;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;;8430:53:45;;;;;;;;;;;;;;;;-1:-1:-1;;;;;6387:32:64;;;6369:51;;6451:2;6436:18;;6429:34;;;;6479:18;;;6472:34;;;;6537:2;6522:18;;6515:34;6580:3;6565:19;;6558:35;6407:3;6609:19;;6602:35;6356:3;6341:19;8430:53:45;6082:561:64;1638:85:20;;;;;;;;;;-1:-1:-1;1684:7:20;1710:6;-1:-1:-1;;;;;1710:6:20;1638:85;;17622:163:45;;;;;;;;;;-1:-1:-1;17622:163:45;;;;;:::i;:::-;;:::i;34081:1624::-;;;;;;;;;;-1:-1:-1;34081:1624:45;;;;;:::i;:::-;;:::i;8057:45::-;;;;;;;;;;-1:-1:-1;8057:45:45;;;;;:::i;:::-;;;;;;;;;;;;;;40559:424;;;;;;;;;;-1:-1:-1;40559:424:45;;;;;:::i;:::-;;:::i;3185:28::-;;;;;;;;;;;;;;;;5244:64;;;;;;;;;;-1:-1:-1;5244:64:45;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;3369:42;;;;;;;;;;;;3407:4;3369:42;;25081:934;;;;;;;;;;-1:-1:-1;25081:934:45;;;;;:::i;:::-;;:::i;4830:47::-;;;;;;;;;;-1:-1:-1;4830:47:45;;;;;:::i;:::-;;;;;;;;;;;;;;5732:59;;;;;;;;;;;;779:5:44;5732:59:45;;;;;7624:8:64;7612:21;;;7594:40;;7582:2;7567:18;5732:59:45;7450:190:64;12787:823:45;;;;;;;;;;-1:-1:-1;12787:823:45;;;;;:::i;:::-;;:::i;1232:99:21:-;;;;;;;;;;-1:-1:-1;1311:13:21;;-1:-1:-1;;;;;1311:13:21;1232:99;;37932:259:45;;;;;;;;;;-1:-1:-1;37932:259:45;;;;;:::i;:::-;;:::i;2998:68::-;;;;;;;;;;-1:-1:-1;2998:68:45;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;1649:178:21;;;;;;;;;;-1:-1:-1;1649:178:21;;;;;:::i;:::-;;:::i;33392:470:45:-;;;;;;;;;;-1:-1:-1;33392:470:45;;;;;:::i;:::-;;:::i;29545:706::-;;;;;;;;;;-1:-1:-1;29545:706:45;;;;;:::i;:::-;;:::i;7093:51::-;;;;;;;;;;;;7140:4;7093:51;;38824:285;1531:13:20;:11;:13::i;:::-;7140:4:45::1;38912:8;:32;;38904:59;;;::::0;-1:-1:-1;;;38904:59:45;;10289:2:64;38904:59:45::1;::::0;::::1;10271:21:64::0;10328:2;10308:18;;;10301:30;-1:-1:-1;;;10347:18:64;;;10340:44;10401:18;;38904:59:45::1;10087:338:64::0;38904:59:45::1;39006:20;::::0;38978:59:::1;::::0;;1876:25:64;;;1932:2;1917:18;;1910:34;;;38978:59:45::1;::::0;1849:18:64;38978:59:45::1;;;;;;;39047:20;:31:::0;;;39088:12:::1;:14:::0;;;:12:::1;:14;::::0;::::1;:::i;:::-;;;;;;38824:285:::0;:::o;41850:291::-;41914:7;41963:19;;;:8;:19;;;;;;;42035:17;;;;42066:24;;;;42104:20;;;;41963:19;;41999:135;;:22;:135::i;:::-;41992:142;41850:291;-1:-1:-1;;;41850:291:45:o;42147:388::-;42225:12;42292:19;;;:8;:19;;;;;;;42371:17;;;;42410:24;;;;42436:20;;;;42225:12;;42328:138;;42371:17;42390:6;;42410:24;42328:29;:138::i;:::-;42490:29;;;;42321:145;;-1:-1:-1;42523:5:45;;42483:36;;42321:145;42483:36;:::i;:::-;42482:46;;;;:::i;:::-;42476:52;;42252:283;42147:388;;;;;:::o;18001:162::-;3023:21:34;:19;:21::i;:::-;1350:19:33::1;:17;:19::i;:::-;18116:40:45::2;18121:9;18132:6;18140:9;18151:4;18116;:40::i;:::-;3065:20:34::0;:18;:20::i;:::-;18001:162:45;;:::o;36110:292::-;36170:14;3023:21:34;:19;:21::i;:::-;-1:-1:-1;;;;;;36205:25:45;::::1;;::::0;;;:9:::1;:25;::::0;;;;;;;36231:10:::1;36205:37:::0;;;;;;;;;36252:41;;;36303:34:::1;::::0;36205:25;;:37;36303:7:::1;:34::i;:::-;36352:43;::::0;1413:25:64;;;36376:10:45::1;::::0;-1:-1:-1;;;;;36352:43:45;::::1;::::0;::::1;::::0;1401:2:64;1386:18;36352:43:45::1;;;;;;;;3065:20:34::0;:18;:20::i;:::-;36110:292:45;;;:::o;40084:250::-;1531:13:20;:11;:13::i;:::-;-1:-1:-1;;;;;40182:19:45;::::1;40174:50;;;::::0;-1:-1:-1;;;40174:50:45;;11334:2:64;40174:50:45::1;::::0;::::1;11316:21:64::0;11373:2;11353:18;;;11346:30;-1:-1:-1;;;11392:18:64;;;11385:48;11450:18;;40174:50:45::1;11132:342:64::0;40174:50:45::1;-1:-1:-1::0;;;;;40234:26:45;::::1;;::::0;;;:19:::1;:26;::::0;;;;;;;;:36;;-1:-1:-1;;40234:36:45::1;::::0;::::1;;::::0;;::::1;::::0;;;40285:42;;1030:41:64;;;40285:42:45::1;::::0;1003:18:64;40285:42:45::1;;;;;;;40084:250:::0;;:::o;12274:207::-;12402:17;1350:19:33;:17;:19::i;:::-;12442:32:45::1;;12457:1:::0;12442:32:::1;:::i;:::-;12460:13;12442:14;:32::i;:::-;12435:39;;1379:1:33;12274:207:45::0;;;;:::o;39332:597::-;1531:13:20;:11;:13::i;:::-;39455:1:45::1;39424:19;;::::0;::::1;:6:::0;:19:::1;:::i;:::-;-1:-1:-1::0;;;;;39424:33:45::1;::::0;39416:64:::1;;;::::0;-1:-1:-1;;;39416:64:45;;11334:2:64;39416:64:45::1;::::0;::::1;11316:21:64::0;11373:2;11353:18;;;11346:30;-1:-1:-1;;;11392:18:64;;;11385:48;11450:18;;39416:64:45::1;11132:342:64::0;39416:64:45::1;39498:19;:40;39518:19;;::::0;::::1;:6:::0;:19:::1;:::i;:::-;-1:-1:-1::0;;;;;39498:40:45::1;::::0;;::::1;::::0;::::1;::::0;;;;;;-1:-1:-1;39498:40:45;;::::1;;39490:78;;;::::0;-1:-1:-1;;;39490:78:45;;14063:2:64;39490:78:45::1;::::0;::::1;14045:21:64::0;14102:2;14082:18;;;14075:30;-1:-1:-1;;;14121:18:64;;;14114:55;14186:18;;39490:78:45::1;13861:349:64::0;39490:78:45::1;39578:102;39593:6;:16;;;39611:6;:16;;;39629:6;:12;;;39643:6;:15;;;39660:6;:19;;;39578:14;:102::i;:::-;39727:6:::0;39690:13:::1;:34;39704:19;;::::0;::::1;39727:6:::0;39704:19:::1;:::i;:::-;-1:-1:-1::0;;;;;39690:34:45::1;::::0;;::::1;::::0;::::1;::::0;;;;;;-1:-1:-1;39690:34:45;:43:::1;::::0;:34;:43:::1;:::i;:::-;-1:-1:-1::0;;39743:12:45::1;:14:::0;;;:12:::1;:14;::::0;::::1;:::i;:::-;::::0;;;-1:-1:-1;39772:150:45::1;::::0;-1:-1:-1;39805:19:45::1;;::::0;::::1;:6:::0;:19:::1;:::i;:::-;39844:16;39772:150:::0;;-1:-1:-1;;;;;6387:32:64;;;6369:51;;39826:16:45::1;::::0;;::::1;;6436:18:64::0;;;6429:34;39844:16:45;;::::1;;6479:18:64::0;;;6472:34;39862:12:45::1;::::0;;::::1;;6522:18:64::0;;;6515:34;39876:15:45::1;::::0;;::::1;;6565:19:64::0;;;6558:35;39893:19:45::1;::::0;;::::1;;6609::64::0;;;6602:35;6356:3;6341:19;39772:150:45::1;;;;;;;39332:597:::0;:::o;41360:65::-;1531:13:20;:11;:13::i;:::-;41408:10:45::1;:8;:10::i;:::-;41360:65::o:0;38397:238::-;1531:13:20;:11;:13::i;:::-;3407:4:45::1;38476:6;:21;;38468:46;;;::::0;-1:-1:-1;;;38468:46:45;;15066:2:64;38468:46:45::1;::::0;::::1;15048:21:64::0;15105:2;15085:18;;;15078:30;-1:-1:-1;;;15124:18:64;;;15117:42;15176:18;;38468:46:45::1;14864:336:64::0;38468:46:45::1;38550:13;::::0;38529:43:::1;::::0;;1876:25:64;;;1932:2;1917:18;;1910:34;;;38529:43:45::1;::::0;1849:18:64;38529:43:45::1;;;;;;;38582:13;:22:::0;;;38614:12:::1;:14:::0;;;:12:::1;:14;::::0;::::1;:::i;26688:2387::-:0;3023:21:34;:19;:21::i;:::-;26756:27:45::1;26786:19:::0;;;:8:::1;:19;::::0;;;;26840:22:::1;26823:13;::::0;::::1;::::0;::::1;;:39;::::0;::::1;;;;;;:::i;:::-;;26815:73;;;::::0;-1:-1:-1;;;26815:73:45;;15407:2:64;26815:73:45::1;::::0;::::1;15389:21:64::0;15446:2;15426:18;;;15419:30;-1:-1:-1;;;15465:18:64;;;15458:51;15526:18;;26815:73:45::1;15205:345:64::0;26815:73:45::1;26899:21;26923:24;26939:7;26923:15;:24::i;:::-;26899:48;;26957:13;26973:89;26996:7;:17;;;27015:7;:14;;:24;;;27041:7;:14;;:20;;;26973:22;:89::i;:::-;26957:105:::0;-1:-1:-1;27072:19:45::1;27094:54;27106:13:::0;6890:3:::1;1118:25:42;991:4;::::0;1118:25:::1;:::i;:::-;6862:24:45;::::0;6883:3:::1;6862:24;:::i;:::-;6861:32;;;;:::i;:::-;27142:5;27094:11;:54::i;:::-;27072:76;;27159:35;27197:26;27208:7;27217:5;27197:10;:26::i;:::-;27274:13;::::0;::::1;:37:::0;;-1:-1:-1;;27274:37:45::1;27290:21;27274:37;::::0;;27339:9:::1;::::0;;::::1;::::0;-1:-1:-1;;;;;27321:29:45::1;-1:-1:-1::0;27321:29:45;;;:9:::1;:29:::0;;;;;;:46;;27159:64;;-1:-1:-1;27354:13:45;;27321:29;;-1:-1:-1;27321:46:45::1;::::0;27354:13;;27321:46:::1;:::i;:::-;;;;;;;;27378:1;:7;;;-1:-1:-1::0;;;;;27378:23:45::1;;:25;;;;;;;;;;;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;27630:12;27667:1;:7;;;-1:-1:-1::0;;;;;27667:19:45::1;;:21;;;;;;;;;;;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;27645:1;:7;;;-1:-1:-1::0;;;;;27645:17:45::1;;:19;;;;;;;;;;;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;:43;;;;:::i;:::-;27630:58;;27716:4;27702:11;:18;27698:42;;;27736:4;27722:18;;27698:42;27771:1;27755:13;:17;:36;;;;;27790:1;27776:11;:15;27755:36;27751:972;;;27807:7:::0;;:40:::1;::::0;-1:-1:-1;;;27807:40:45;;27828:4:::1;27807:40;::::0;::::1;16051:51:64::0;16118:18;;;16111:34;;;-1:-1:-1;;;;;27807:12:45;;::::1;::::0;::::1;::::0;16024:18:64;;27807:40:45::1;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;27862:10;27874::::0;27888:26:::1;27912:1;27888:23;:26::i;:::-;28006:17;::::0;::::1;::::0;27937:87:::1;::::0;-1:-1:-1;;;27937:87:45;;-1:-1:-1;;;;;16441:15:64;;;27937:87:45::1;::::0;::::1;16423:34:64::0;16493:15;;;16473:18;;;16466:43;779:5:44::1;16525:18:64::0;;;16518:49;16603:15;;;16583:18;;;16576:43;27861:53:45;;-1:-1:-1;27861:53:45;;-1:-1:-1;27937:15:45::1;:50;::::0;::::1;::::0;16357:19:64;;27937:87:45::1;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1::0;;;;;27928:96:45::1;:6;::::0;::::1;:96:::0;28038:33:::1;27928:1:::0;28057:13;28038:15:::1;:33::i;:::-;28089:55;28103:9;28114:1;28117:11;28130:13;28089;:55::i;:::-;28148:1;28089:60:::0;28085:628:::1;;28241:21;::::0;;;:10:::1;:21;::::0;;;;;;;:35;;;28312:7;;-1:-1:-1;;;;;28294:27:45::1;::::0;;:9:::1;:27:::0;;;;;:42;;28265:11;;28241:21;28294:42:::1;::::0;28265:11;;28294:42:::1;:::i;:::-;::::0;;;-1:-1:-1;;28359:41:45::1;::::0;1413:25:64;;;28377:9:45;;28359:41:::1;::::0;1401:2:64;1386:18;28359:41:45::1;;;;;;;28085:628;;;28604:7:::0;;:32:::1;::::0;-1:-1:-1;;;28604:32:45;;28630:4:::1;28604:32;::::0;::::1;3684:51:64::0;28583:18:45::1;::::0;-1:-1:-1;;;;;28604:17:45::1;::::0;::::1;::::0;3657:18:64;;28604:32:45::1;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;28583:53:::0;-1:-1:-1;28658:14:45;;28654:44:::1;;28674:7:::0;;:24:::1;::::0;-1:-1:-1;;;28674:24:45;;::::1;::::0;::::1;1413:25:64::0;;;-1:-1:-1;;;;;28674:12:45;;::::1;::::0;::::1;::::0;1386:18:64;;28674:24:45::1;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;28654:44;28421:292;28085:628;27793:930;;27751:972;29041:1;:7;;;-1:-1:-1::0;;;;;29041:25:45::1;;:27;;;;;;;;;;;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;26746:2329;;;;;;3065:20:34::0;:18;:20::i;:::-;26688:2387:45;:::o;22980:245::-;3023:21:34;:19;:21::i;:::-;23097:11:45::1;23112:43;23118:9;23129:6;23137:11;23150:4;23112:5;:43::i;:::-;23165:18;::::0;-1:-1:-1;;;23165:18:45;;::::1;::::0;::::1;1413:25:64::0;;;23094:61:45;;-1:-1:-1;23165:4:45::1;-1:-1:-1::0;;;;;23165:13:45::1;::::0;-1:-1:-1;23165:13:45::1;::::0;1386:18:64;;23165::45::1;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;23193:25;23202:10;23214:3;23193:8;:25::i;:::-;23084:141;3065:20:34::0;:18;:20::i;:::-;22980:245:45;;;:::o;36531:318::-;36603:14;3023:21:34;:19;:21::i;:::-;-1:-1:-1;;;;;;36638:28:45;;::::1;;::::0;;;:12:::1;:28;::::0;;;;;;36676:32;;;36733:20:::1;::::0;36638:28;;36718:44:::1;::::0;36659:5;;36733:20:::1;36638:28:::0;36718:7:::1;:44::i;:::-;36813:20;::::0;36777:65:::1;::::0;1413:25:64;;;-1:-1:-1;;;;;36813:20:45;;::::1;::::0;36777:65;::::1;::::0;::::1;::::0;1401:2:64;1386:18;36777:65:45::1;1267:177:64::0;22653:238:45;3023:21:34;:19;:21::i;:::-;22762:14:45::1;22778:11:::0;22793:44:::1;22799:9;22810:6;22818:11;22831:5;22793;:44::i;:::-;22761:76:::0;;-1:-1:-1;22761:76:45;-1:-1:-1;22847:37:45::1;-1:-1:-1::0;;;;;22847:20:45;::::1;22868:10;22761:76:::0;22847:20:::1;:37::i;:::-;22751:140;;3065:20:34::0;:18;:20::i;41658:91:45:-;41718:24;;-1:-1:-1;;;41718:24:45;;17218:2:64;41718:24:45;;;17200:21:64;17257:2;17237:18;;;17230:30;-1:-1:-1;;;17276:18:64;;;17269:44;17330:18;;41718:24:45;17016:338:64;2244:229:21;1311:13;;735:10:31;;-1:-1:-1;;;;;1311:13:21;2339:24;;2335:96;;2386:34;;-1:-1:-1;;;2386:34:21;;-1:-1:-1;;;;;3702:32:64;;2386:34:21;;;3684:51:64;3657:18;;2386:34:21;3522:219:64;2335:96:21;2440:26;2459:6;2440:18;:26::i;41293:61:45:-;1531:13:20;:11;:13::i;:::-;41339:8:45::1;:6;:8::i;17622:163::-:0;3023:21:34;:19;:21::i;:::-;1350:19:33::1;:17;:19::i;:::-;17739:39:45::2;17744:9;17755:6;17763:7;17772:5;17739:4;:39::i;:::-;3065:20:34::0;:18;:20::i;34081:1624:45:-;34152:17;34171:19;3023:21:34;:19;:21::i;:::-;34202:27:45::1;34232:19:::0;;;:8:::1;:19;::::0;;;;;;;;34269:13:::1;::::0;::::1;::::0;::::1;;:38;::::0;::::1;;;;;;:::i;:::-;;:68;;;;-1:-1:-1::0;34311:21:45::1;::::0;;;:10:::1;:21;::::0;;;;;:26;::::1;34269:68;34261:92;;;::::0;-1:-1:-1;;;34261:92:45;;17561:2:64;34261:92:45::1;::::0;::::1;17543:21:64::0;17600:2;17580:18;;;17573:30;-1:-1:-1;;;17619:18:64;;;17612:41;17670:18;;34261:92:45::1;17359:335:64::0;34261:92:45::1;34420:76;::::0;;;;::::1;::::0;;:21:::1;34445::::0;;;:10:::1;:21;::::0;;;;;;;34420:76;;34468:27;;;:16:::1;:27:::0;;;;;;34420:76;;::::1;::::0;;;;;:21;;34546:440:::1;34566:1;34562;:5;:20;;;;;34571:3;34575:1;34571:6;;;;;;;:::i;:::-;;;;::::0;:11;::::1;34562:20;34546:440;;;34604:10;34616::::0;34630:15:::1;-1:-1:-1::0;;;;;34630:23:45::1;;34671:246;;;;;;;;34744:3;34748:1;34744:6;;;;;;;:::i;:::-;;::::0;;::::1;::::0;;;::::1;::::0;34671:246;;34791:4:::1;34671:246:::0;;::::1;::::0;34830:17:::1;34671:246:::0;;;;;;;;;;;;;;34630:301;;-1:-1:-1;;;;;;34630:301:45::1;::::0;;;;;;18060:13:64;;34630:301:45::1;::::0;::::1;18042:32:64::0;18122:17;;;18116:24;-1:-1:-1;;;;;18112:50:64;18090:20;;;18083:80;18198:17;;18192:24;18307:21;;18285:20;;;18278:51;18377:17;;;;18371:24;18367:33;;;18345:20;;;18338:63;18014:19;;34630:301:45::1;::::0;::::1;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;34603:328:::0;;-1:-1:-1;34603:328:45;-1:-1:-1;34945:8:45::1;34603:328:::0;34945:8;::::1;:::i;:::-;::::0;-1:-1:-1;34967:8:45::1;34973:2:::0;34967:8;::::1;:::i;:::-;;;34589:397;;34584:3;;;;:::i;:::-;;;34546:440;;;-1:-1:-1::0;35056:27:45::1;::::0;::::1;::::0;35024:20;;-1:-1:-1;;;;;35056:27:45;;::::1;35024:20:::0;::::1;35016:68;::::0;35121:35:::1;;35149:2;35153;35121:35;;;35138:2;35142;35121:35;35204:28;::::0;::::1;::::0;35094:62;;-1:-1:-1;35094:62:45;-1:-1:-1;35167:21:45::1;::::0;35236:5:::1;::::0;35192:40:::1;::::0;35094:62;35192:40:::1;:::i;:::-;35191:50;;;;:::i;:::-;35167:74;;35251:23;35324:5;35292:7;:14;;:28;;;35278:11;:42;;;;:::i;:::-;35277:52;;;;:::i;:::-;35359:20:::0;;35382:22:::1;::::0;::::1;::::0;35251:78;;-1:-1:-1;35339:92:45::1;::::0;-1:-1:-1;;;;;35359:20:45;;::::1;::::0;35382:22:::1;35406:13:::0;35421:9;35339:11:::1;:92::i;:::-;35461:27;::::0;::::1;::::0;35491:22:::1;::::0;::::1;::::0;35441:103:::1;::::0;-1:-1:-1;;;;;35461:27:45;;::::1;::::0;35491:22:::1;35515:15:::0;35532:11;35441::::1;:103::i;:::-;35589:9:::0;35560:138:::1;35600:25;35612:13:::0;35600:9;:25:::1;:::i;:::-;35627:29;35641:15:::0;35627:11;:29:::1;:::i;:::-;35560:138;::::0;;18893:25:64;;;18949:2;18934:18;;18927:34;;;;18977:18;;18970:34;;;19035:2;19020:18;;19013:34;;;18880:3;18865:19;35560:138:45::1;;;;;;;34192:1513;;;;;;;3065:20:34::0;:18;:20::i;:::-;34081:1624:45;;;:::o;40559:424::-;3023:21:34;:19;:21::i;:::-;1531:13:20::1;:11;:13::i;:::-;-1:-1:-1::0;;;;;40650:16:45;::::2;40642:43;;;::::0;-1:-1:-1;;;40642:43:45;;19260:2:64;40642:43:45::2;::::0;::::2;19242:21:64::0;19299:2;19279:18;;;19272:30;-1:-1:-1;;;19318:18:64;;;19311:44;19372:18;;40642:43:45::2;19058:338:64::0;40642:43:45::2;40713:30;::::0;-1:-1:-1;;;40713:30:45;;40737:4:::2;40713:30;::::0;::::2;3684:51:64::0;40695:15:45::2;::::0;-1:-1:-1;;;;;40713:15:45;::::2;::::0;::::2;::::0;3657:18:64;;40713:30:45::2;;;;;;;;;;;;;;;;;::::0;::::2;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1::0;;;;;40768:25:45;::::2;40753:12;40768:25:::0;;;:9:::2;:25;::::0;;;;;40695:48;;-1:-1:-1;40811:14:45;;::::2;40803:43;;;::::0;-1:-1:-1;;;40803:43:45;;19603:2:64;40803:43:45::2;::::0;::::2;19585:21:64::0;19642:2;19622:18;;;19615:30;-1:-1:-1;;;19661:18:64;;;19654:46;19717:18;;40803:43:45::2;19401:340:64::0;40803:43:45::2;40857:14;40874;40884:4:::0;40874:7;:14:::2;:::i;:::-;40857:31:::0;-1:-1:-1;40898:30:45::2;-1:-1:-1::0;;;;;40898:18:45;::::2;40917:2:::0;40857:31;40898:18:::2;:30::i;:::-;40965:2;-1:-1:-1::0;;;;;40943:33:45::2;40957:5;-1:-1:-1::0;;;;;40943:33:45::2;;40969:6;40943:33;;;;1413:25:64::0;;1401:2;1386:18;;1267:177;40943:33:45::2;;;;;;;;40632:351;;;3065:20:34::0;:18;:20::i;25081:934:45:-;3023:21:34;:19;:21::i;:::-;25158:27:45::1;25188:19:::0;;;:8:::1;:19;::::0;;;;25239:22:::1;::::0;::::1;::::0;-1:-1:-1;;;;;25239:22:45::1;25225:10;:36;25217:60;;;::::0;-1:-1:-1;;;25217:60:45;;19948:2:64;25217:60:45::1;::::0;::::1;19930:21:64::0;19987:2;19967:18;;;19960:30;-1:-1:-1;;;20006:18:64;;;19999:41;20057:18;;25217:60:45::1;19746:335:64::0;25217:60:45::1;25325:22;25308:13;::::0;::::1;::::0;::::1;;:39;::::0;::::1;;;;;;:::i;:::-;;:81;;;-1:-1:-1::0;25368:21:45::1;25351:13;::::0;::::1;::::0;::::1;;:38;::::0;::::1;;;;;;:::i;:::-;;25308:81;25287:149;;;::::0;-1:-1:-1;;;25287:149:45;;15407:2:64;25287:149:45::1;::::0;::::1;15389:21:64::0;15446:2;15426:18;;;15419:30;-1:-1:-1;;;15465:18:64;;;15458:51;15526:18;;25287:149:45::1;15205:345:64::0;25287:149:45::1;25455:28;::::0;;;:17:::1;:28;::::0;;;;;::::1;;25454:29;25446:59;;;::::0;-1:-1:-1;;;25446:59:45;;20288:2:64;25446:59:45::1;::::0;::::1;20270:21:64::0;20327:2;20307:18;;;20300:30;-1:-1:-1;;;20346:18:64;;;20339:47;20403:18;;25446:59:45::1;20086:341:64::0;25446:59:45::1;25583:14;25622:24;25638:7;25622:15;:24::i;:::-;25600:7;:19;;;:46;;;;:::i;:::-;25583:63;;25673:1;25664:6;:10;25656:42;;;::::0;-1:-1:-1;;;25656:42:45;;20634:2:64;25656:42:45::1;::::0;::::1;20616:21:64::0;20673:2;20653:18;;;20646:30;-1:-1:-1;;;20692:18:64;;;20685:49;20751:18;;25656:42:45::1;20432:343:64::0;25656:42:45::1;25748:28;::::0;;;:17:::1;:28;::::0;;;;;;;:35;;-1:-1:-1;;25748:35:45::1;25779:4;25748:35:::0;;::::1;::::0;;;25811:27;::::1;::::0;-1:-1:-1;;;;;25811:27:45::1;25793:47:::0;;:9:::1;:47:::0;;;;;:57;;25844:6;;25748:28;25793:57:::1;::::0;25844:6;;25793:57:::1;:::i;:::-;::::0;;;-1:-1:-1;;25901:22:45::1;::::0;::::1;::::0;;25860:27;::::1;::::0;:72:::1;::::0;-1:-1:-1;;;;;25860:27:45;;::::1;::::0;25901:22:::1;25925:6:::0;25860:40:::1;:72::i;:::-;25977:22;::::0;::::1;::::0;25948:60:::1;::::0;1413:25:64;;;-1:-1:-1;;;;;25977:22:45;;::::1;::::0;25966:9;;25948:60:::1;::::0;1401:2:64;1386:18;25948:60:45::1;;;;;;;25148:867;;3065:20:34::0;:18;:20::i;12787:823:45:-;13001:17;1350:19:33;:17;:19::i;:::-;-1:-1:-1;;;;;13054:27:45;;::::1;13030:21;13054:27:::0;;;:13:::1;:27;::::0;;;;;;;;13030:51;;::::1;::::0;::::1;::::0;;;;;;::::1;::::0;;;;;::::1;::::0;;;::::1;::::0;;;;::::1;::::0;::::1;::::0;;;;;;;;::::1;::::0;::::1;::::0;;;;;::::1;::::0;::::1;::::0;;;;;::::1;::::0;;::::1;::::0;;;;;13091:57:::1;;;::::0;-1:-1:-1;;;13091:57:45;;20982:2:64;13091:57:45::1;::::0;::::1;20964:21:64::0;21021:2;21001:18;;;20994:30;-1:-1:-1;;;21040:18:64;;;21033:46;21096:18;;13091:57:45::1;20780:340:64::0;13091:57:45::1;13193:373;::::0;;;::::1;;::::0;::::1;::::0;;::::1;;::::0;;;;;;;::::1;::::0;::::1;::::0;;;13165:438:::1;::::0;13193:373;;;13231:4;;;;;;13193:373;;13231:4;;;;13193:373;::::1;;::::0;::::1;::::0;;;;-1:-1:-1;;;13193:373:45;;;-1:-1:-1;13193:373:45::1;::::0;;::::1;;::::0;::::1;::::0;;::::1;::::0;::::1;::::0;;;;;;;;;;;;::::1;::::0;;13261:6;;;;;;13193:373;::::1;13261:6:::0;;;;13193:373;::::1;;::::0;::::1;::::0;;;;-1:-1:-1;;;13193:373:45;;;-1:-1:-1;13193:373:45::1;::::0;;::::1;;::::0;::::1;::::0;;::::1;::::0;::::1;::::0;;;;;;;;;;;;::::1;::::0;;13298:11;;;;;;13193:373;::::1;13298:11:::0;;;;13193:373;::::1;;::::0;::::1;::::0;;;;-1:-1:-1;;;13193:373:45;;;-1:-1:-1;13193:373:45::1;13338:11:::0;;::::1;::::0;13193:373;;::::1;::::0;13381:14;;-1:-1:-1;;;;;13193:373:45::1;::::0;;;;;;;;13424:11;::::1;::::0;13193:373;;;;;;;;13460:7;::::1;::::0;13193:373;;;;;;;;13495:10;::::1;::::0;13193:373;;;;;;;;13537:14;::::1;::::0;13193:373;;;;;13580:13;13165:14:::1;:438::i;:::-;13158:445:::0;12787:823;-1:-1:-1;;;;;;;;;;12787:823:45:o;37932:259::-;1531:13:20;:11;:13::i;:::-;-1:-1:-1;;;;;38021:23:45;::::1;38013:54;;;::::0;-1:-1:-1;;;38013:54:45;;21327:2:64;38013:54:45::1;::::0;::::1;21309:21:64::0;21366:2;21346:18;;;21339:30;-1:-1:-1;;;21385:18:64;;;21378:48;21443:18;;38013:54:45::1;21125:342:64::0;38013:54:45::1;38110:20;::::0;38082:60:::1;::::0;-1:-1:-1;;;;;38082:60:45;;::::1;::::0;38110:20:::1;::::0;38082:60:::1;::::0;38110:20:::1;::::0;38082:60:::1;38152:20;:32:::0;;-1:-1:-1;;;;;;38152:32:45::1;-1:-1:-1::0;;;;;38152:32:45;;;::::1;::::0;;;::::1;::::0;;37932:259::o;1649:178:21:-;1531:13:20;:11;:13::i;:::-;1738::21::1;:24:::0;;-1:-1:-1;;;;;1738:24:21;::::1;-1:-1:-1::0;;;;;;1738:24:21;;::::1;::::0;::::1;::::0;;;1802:7:::1;1684::20::0;1710:6;-1:-1:-1;;;;;1710:6:20;;1638:85;1802:7:21::1;-1:-1:-1::0;;;;;1777:43:21::1;;;;;;;;;;;1649:178:::0;:::o;33392:470:45:-;33522:11;;-1:-1:-1;;;;;33522:11:45;:25;;;;:54;;-1:-1:-1;33565:11:45;;-1:-1:-1;;;;;33565:11:45;33551:10;:25;33522:54;33514:88;;;;-1:-1:-1;;;33514:88:45;;21674:2:64;33514:88:45;;;21656:21:64;21713:2;21693:18;;;21686:30;-1:-1:-1;;;21732:18:64;;;21725:51;21793:18;;33514:88:45;21472:345:64;33514:88:45;33613:10;;33639:36;;;;33650:4;33639:36;:::i;:::-;33612:63;;;;33704:1;33689:12;:16;33685:80;;;33707:58;-1:-1:-1;;;;;33707:23:45;;33731:10;33751:12;33707:23;:58::i;:::-;33794:1;33779:12;:16;33775:80;;;33797:58;-1:-1:-1;;;;;33797:23:45;;33821:10;33841:12;33797:23;:58::i;:::-;33504:358;;33392:470;;;;:::o;29545:706::-;3023:21:34;:19;:21::i;:::-;29621:14:45::1;29638:21:::0;;;:10:::1;:21;::::0;;;;;29677:10;29669:35:::1;;;::::0;-1:-1:-1;;;29669:35:45;;22433:2:64;29669:35:45::1;::::0;::::1;22415:21:64::0;22472:2;22452:18;;;22445:30;-1:-1:-1;;;22491:18:64;;;22484:42;22543:18;;29669:35:45::1;22231:336:64::0;29669:35:45::1;29714:27;29744:19:::0;;;:8:::1;:19;::::0;;;;;;29867:17:::1;::::0;::::1;::::0;29886:24:::1;::::0;::::1;::::0;29912:20;;::::1;::::0;29744:19;;29714:27;29811:132:::1;::::0;29744:19;;29844:89:::1;::::0;29867:17;;29844:22:::1;:89::i;:::-;29811:10;:132::i;:::-;29962:17;::::0;;;:6:::1;:17;::::0;;;;;;;;-1:-1:-1;;;;;29962:17:45;;::::1;29953:6;::::0;::::1;:26:::0;30030:21;;;:10:::1;:21:::0;;;;;:25;;;30083:7;;30065:27:::1;::::0;;:9:::1;:27:::0;;;;;:37;;29773:170;;-1:-1:-1;30096:6:45;;30065:27;;29962:17;30065:37:::1;::::0;30096:6;;30065:37:::1;:::i;:::-;::::0;;;-1:-1:-1;;30142:56:45::1;::::0;-1:-1:-1;;;30142:56:45;;:16:::1;::::0;:28:::1;::::0;:56:::1;::::0;30171:15:::1;::::0;30188:1;;30191:6;;30142:56:::1;;;:::i;:::-;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;30112:27;::::0;;;:16:::1;:27;::::0;;;;;:86;;;;30213:31;;30129:9;;30213:31:::1;::::0;::::1;::::0;1413:25:64;;1401:2;1386:18;;1267:177;30213:31:45::1;;;;;;;;29611:640;;;3065:20:34::0;:18;:20::i;1796:162:20:-;1684:7;1710:6;-1:-1:-1;;;;;1710:6:20;735:10:31;1855:23:20;1851:101;;1901:40;;-1:-1:-1;;;1901:40:20;;735:10:31;1901:40:20;;;3684:51:64;3657:18;;1901:40:20;3522:219:64;3204:220:42;3333:7;3371:46;3383:5;3390:13;873:4;3371:11;:46::i;:::-;3359:58;;:9;:58;:::i;:::-;3352:65;3204:220;-1:-1:-1;;;;3204:220:42:o;1612:441::-;1772:7;;1808:57;1820:9;1831:6;1118:25;991:4;;1118:25;:::i;:::-;1846:18;1808:11;:57::i;:::-;1791:74;-1:-1:-1;1875:13:42;1891:124;1916:5;1953:6;1933:17;1937:13;1933:1;:17;:::i;:::-;:26;;;;:::i;:::-;1923:37;;:6;:37;:::i;:::-;873:4;1118:25;873:4;;1118:25;:::i;:::-;1962:9;;:1;:9;:::i;:::-;:23;;;;:::i;1891:124::-;1875:140;-1:-1:-1;2032:14:42;1875:140;2032:6;:14;:::i;:::-;2025:21;1612:441;-1:-1:-1;;;;;;;1612:441:42:o;3749:292:34:-;3872:25;:23;:25::i;:::-;2407:1;1505:66;3972:62;3749:292::o;1878:128:33:-;1796:7;;-1:-1:-1;;;1796:7:33;;;;1939:61;;;1974:15;;-1:-1:-1;;;1974:15:33;;;;;;;;;;;18651:1394:45;18750:27;18780:38;18791:9;18802:6;18810:7;18780:10;:38::i;:::-;18750:68;;18829:12;18851:13;18901:22;18907:7;18916:6;18901:5;:22::i;:::-;18963:29;;;;18874:49;;-1:-1:-1;18874:49:45;;-1:-1:-1;18874:49:45;-1:-1:-1;18933:19:45;;18996:5;;18956:36;;18874:49;18956:36;:::i;:::-;18955:46;;;;:::i;:::-;18933:68;-1:-1:-1;19011:13:45;19027:18;18933:68;19027:4;:18;:::i;:::-;19011:34;;19072:7;19063:5;:16;;19055:46;;;;-1:-1:-1;;;19055:46:45;;23851:2:64;19055:46:45;;;23833:21:64;23890:2;23870:18;;;23863:30;-1:-1:-1;;;23909:18:64;;;23902:47;23966:18;;19055:46:45;23649:341:64;19055:46:45;19175:4;19152:7;:19;;;:27;;;;;;;:::i;:::-;;;;;;;;19210:6;19189:7;:17;;;:27;;;;;;;:::i;:::-;;;;-1:-1:-1;;19226:24:45;;;;:13;:24;;;;;;;;19251:10;19226:36;;;;;;;:46;;19266:6;;19226:24;:46;;19266:6;;19226:46;:::i;:::-;;;;-1:-1:-1;;19300:27:45;;;;-1:-1:-1;;;;;19300:27:45;19282:47;;;;:9;:47;;;;;:56;;19333:5;;19282:47;:56;;19333:5;;19282:56;:::i;:::-;;;;-1:-1:-1;;19369:27:45;;;;-1:-1:-1;;;;;19369:27:45;19348:50;;;;:12;:50;;;;;:65;;19402:11;;19348:50;:65;;19402:11;;19348:65;:::i;:::-;;;;-1:-1:-1;;19423:77:45;;;;19451:13;;;:38;;-1:-1:-1;;19451:38:45;19467:22;19451:38;;;19423:77;19514:7;19510:199;;;19537:4;-1:-1:-1;;;;;19537:12:45;;19557:5;19537:28;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;19579:37;19588:10;19610:5;19600:7;:15;;;;:::i;:::-;19579:8;:37::i;:::-;19510:199;;;19663:27;;;;19647:51;;-1:-1:-1;;;;;19663:27:45;19692:5;19647:15;:51::i;:::-;19718:20;;:45;;-1:-1:-1;;;19718:45:45;;19744:10;19718:45;;;16051:51:64;16118:18;;;16111:34;;;-1:-1:-1;;;;;19718:20:45;;;;:25;;16024:18:64;;19718:45:45;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;19870:19:45;;;;19891:17;;;;19779:139;;;24254:25:64;;;24310:2;24295:18;;24288:34;;;24338:18;;;24331:34;;;24396:2;24381:18;;24374:34;;;;24439:3;24424:19;;24417:35;19819:10:45;;19808:9;;19779:139;;24241:3:64;24226:19;19779:139:45;;;;;;;19932:8;19928:111;;;19978:9;19961:67;19989:7;:19;;;20010:7;:17;;;19961:67;;;;;;1876:25:64;;;1932:2;1917:18;;1910:34;1864:2;1849:18;;1702:248;19961:67:45;;;;;;;;19928:111;18740:1305;;;;;18651:1394;;;;:::o;4047:253:34:-;2365:1;1505:66;3972:62;3749:292::o;36914:209:45:-;37009:1;37000:6;:10;36992:39;;;;-1:-1:-1;;;36992:39:45;;24665:2:64;36992:39:45;;;24647:21:64;24704:2;24684:18;;;24677:30;-1:-1:-1;;;24723:18:64;;;24716:46;24779:18;;36992:39:45;24463:340:64;36992:39:45;-1:-1:-1;;;;;37041:25:45;;;;;;:9;:25;;;;;:35;;37070:6;;37041:25;:35;;37070:6;;37041:35;:::i;:::-;;;;-1:-1:-1;37086:30:45;;-1:-1:-1;;;;;;37086:18:45;;37105:2;37109:6;37086:18;:30::i;13616:1414::-;13705:17;13759:12;;13742:13;:29;13734:55;;;;-1:-1:-1;;;13734:55:45;;25010:2:64;13734:55:45;;;24992:21:64;25049:2;25029:18;;;25022:30;-1:-1:-1;;;25068:18:64;;;25061:43;25121:18;;13734:55:45;24808:337:64;13734:55:45;13827:14;;;;-1:-1:-1;;;;;13807:35:45;;;;;:19;:35;;;;;;;;13799:73;;;;-1:-1:-1;;;13799:73:45;;14063:2:64;13799:73:45;;;14045:21:64;14102:2;14082:18;;;14075:30;-1:-1:-1;;;14121:18:64;;;14114:55;14186:18;;13799:73:45;13861:349:64;13799:73:45;13882:77;13897:1;:11;;;13910:1;:11;;;13923:1;:7;;;13932:1;:10;;;13944:1;:14;;;13882;:77::i;:::-;13982:12;:14;;;:12;:14;;;:::i;:::-;;;;;13970:26;;14072:18;14110:1;:6;;;14118:1;:8;;;14128:1;:11;;;14149:4;14156:1;:13;;;14093:77;;;;;:::i;:::-;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;14313:27:45;14343:19;;;:8;:19;;;;;;;;;14427:20;;-1:-1:-1;;;;;;14427:20:45;;;-1:-1:-1;;;;;14427:20:45;;;;;;;;;14486:14;;;;-1:-1:-1;14457:19:45;;;:44;;;;;;;;;;;;;;14530:11;;;;14511:16;;;:30;;;14566:7;;;;14551:12;;;:22;;;14601:10;;;;14583:15;;;:28;;;14621:14;;;:27;;14638:10;14621:27;;;;;;14682:13;;;14658:21;;;:37;14427:20;14727:14;;;14705:19;;;:36;;;14774:20;;14751;;;:43;14804:13;;;:35;;-1:-1:-1;;14804:35:45;;;;;;;15000:13;;;;14855:168;;14427:20;;-1:-1:-1;14343:19:45;;;;14638:10;;14343:19;;14855:168;;;;14427:20;;14486:14;14530:11;14727:14;;15000:13;14855:168;:::i;:::-;;;;;;;;13724:1306;;;13616:1414;;;;:::o;15533:1399::-;6346:3;15728:9;:27;;15720:58;;;;-1:-1:-1;;;15720:58:45;;27214:2:64;15720:58:45;;;27196:21:64;27253:2;27233:18;;;27226:30;-1:-1:-1;;;27272:18:64;;;27265:48;27330:18;;15720:58:45;27012:342:64;15720:58:45;15807:1;15796:8;:12;15788:39;;;;-1:-1:-1;;;15788:39:45;;27561:2:64;15788:39:45;;;27543:21:64;27600:2;27580:18;;;27573:30;-1:-1:-1;;;27619:18:64;;;27612:44;27673:18;;15788:39:45;27359:338:64;15788:39:45;3904:4;15858:12;:33;;:58;;;;;15911:5;15895:12;:21;;15858:58;15837:128;;;;-1:-1:-1;;;15837:128:45;;27904:2:64;15837:128:45;;;27886:21:64;27943:2;27923:18;;;27916:30;27982:25;27962:18;;;27955:53;28025:18;;15837:128:45;27702:347:64;15837:128:45;4225:4;15997:9;:29;;:61;;;;;4279:4;16030:9;:28;;15997:61;:89;;;;;4279:4;16062:5;:24;;15997:89;:136;;;;;4333:4;16106:8;:27;;15997:136;15976:198;;;;-1:-1:-1;;;15976:198:45;;28256:2:64;15976:198:45;;;28238:21:64;28295:2;28275:18;;;28268:30;-1:-1:-1;;;28314:18:64;;;28307:45;28369:18;;15976:198:45;28054:339:64;15976:198:45;16185:15;16203:65;16227:1;16230:8;16240:9;16251:5;16258:9;16203:23;:65::i;:::-;16185:83;;16278:18;16299:49;16322:7;16331:9;16342:5;16299:22;:49::i;:::-;16278:70;-1:-1:-1;16358:22:45;16411:5;16384:23;16395:12;16384:8;:23;:::i;:::-;16383:33;;;;:::i;:::-;16358:58;-1:-1:-1;16426:15:45;16444:80;16358:58;6890:3;1118:25:42;991:4;;1118:25;:::i;:::-;6862:24:45;;6883:3;6862:24;:::i;:::-;6861:32;;;;:::i;:::-;16493:10;16505:18;16444:11;:80::i;:::-;16426:98;-1:-1:-1;16563:9:45;16542:17;16426:98;16542:7;:17;:::i;:::-;:30;;16534:73;;;;-1:-1:-1;;;16534:73:45;;28600:2:64;16534:73:45;;;28582:21:64;28639:2;28619:18;;;28612:30;28678:32;28658:18;;;28651:60;28728:18;;16534:73:45;28398:354:64;16534:73:45;6237:3;16697:56;16709:14;16725:4;16731:21;16741:10;16731:9;:21::i;:::-;16697:11;:56::i;:::-;:78;;:175;;;;;6293:4;16795:55;16807:14;16823:4;16829:20;16839:9;16829;:20::i;16795:55::-;:77;;16697:175;16676:249;;;;-1:-1:-1;;;16676:249:45;;28959:2:64;16676:249:45;;;28941:21:64;28998:2;28978:18;;;28971:30;29037:29;29017:18;;;29010:57;29084:18;;16676:249:45;28757:351:64;2586:117:33;1597:16;:14;:16::i;:::-;2644:7:::1;:15:::0;;-1:-1:-1;;;;2644:15:33::1;::::0;;2674:22:::1;735:10:31::0;2683:12:33::1;2674:22;::::0;-1:-1:-1;;;;;3702:32:64;;;3684:51;;3672:2;3657:18;2674:22:33::1;;;;;;;2586:117::o:0;37645:169:45:-;37722:7;37802:5;37771:7;:14;;:27;;;37749:7;:19;;;:49;;;;:::i;:::-;37748:59;;;;:::i;7296:3683:37:-;7378:14;7429:12;7443:11;7458:12;7465:1;7468;7458:6;:12::i;:::-;7428:42;;;;7552:4;7560:1;7552:9;7548:365;;7887:11;7881:3;:17;;;;;:::i;:::-;;7874:24;;;;;;7548:365;8038:4;8023:11;:19;8019:142;;8062:84;5328:5;8082:16;;5327:36;940:4:32;5322:42:37;8062:11;:84::i;:::-;8413:17;8564:11;8561:1;8558;8551:25;8956:12;8986:15;;;8971:31;;9121:22;;;;;9854:1;9835;:15;;9834:21;;10087;;;10083:25;;10072:36;10157:21;;;10153:25;;10142:36;10229:21;;;10225:25;;10214:36;10300:21;;;10296:25;;10285:36;10373:21;;;10369:25;;10358:36;10447:21;;;10443:25;;;10432:36;9363:12;;;;9359:23;;;9384:1;9355:31;8676:18;;;8666:29;;;9470:11;;;;8719:19;;;;9214:14;;;;9463:18;;;;10922:13;;-1:-1:-1;;7296:3683:37;;;;;:::o;30257:396:45:-;-1:-1:-1;;;;;;;;;;;;;;;;;;;30429:20:45;;-1:-1:-1;;;;;30429:20:45;;;30419:30;;;30429:20;30471:27;;;;;;-1:-1:-1;;;30459:39:45;;;-1:-1:-1;;;;30508:55:45;;;30593:53;;-1:-1:-1;;;30593:53:45;;;;;29289:25:64;;;29330:18;;;29323:50;;;;-1:-1:-1;30593:16:45;;:29;;29262:18:64;;30593:53:45;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1;;;;;30573:73:45;:17;;;:73;:1;30257:396;-1:-1:-1;;30257:396:45:o;10191:212:44:-;10250:14;10266;10299:1;:15;;;:97;;10367:9;;;;10387:7;;10299:97;;;10326:7;;10344:9;;;;10299:97;10292:104;;;;10191:212;;;:::o;32256:1087:45:-;32360:19;32397:1;:6;;;32360:44;;32415:15;32440:4;-1:-1:-1;;;;;32440:10:45;;:12;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1;;;;32490:17:45;;;;32414:38;;-1:-1:-1;;;;;;;;32480:27:45;;;;;;;;;;32555:28;;:61;;;32601:1;:15;;;32587:29;;:10;:29;;;32555:61;32551:74;;;32618:7;;;32256:1087;;:::o;32551:74::-;32636:10;32648;32662:26;32686:1;32662:23;:26::i;:::-;32698:11;:27;;-1:-1:-1;;;;;;32698:27:45;-1:-1:-1;;;;;32698:27:45;;;;;;;;;32962:17;;;;;32981:18;;;30995:15:64;;;32981:18:45;;;30977:34:64;31047:15;;;31027:18;;;31020:43;32981:18:45;;;;;;;;;30912::64;;;32981::45;;;;-1:-1:-1;;;32902:98:45;;30995:15:64;;-1:-1:-1;31047:15:64;;-1:-1:-1;;;;;32698:27:45;;32902:9;;:98;;32920:4;;32927:10;;32946:13;;32962:17;32902:98;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;33010:11;:24;;-1:-1:-1;;;;;;33010:24:45;;;33208:12;;;-1:-1:-1;;;33208:12:45;;;;32855:145;;-1:-1:-1;32855:145:45;;-1:-1:-1;;;;;;33208:10:45;;;;;:12;;;;;;;;;;;;;;;:10;:12;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1;;;;33249:17:45;;;;33190:30;;-1:-1:-1;;;;;;;;33238:28:45;;;;;;:69;;;;;33271:10;:30;;33294:7;33271:30;;;33284:7;33271:30;33270:37;33238:69;33230:106;;;;-1:-1:-1;;;33230:106:45;;32098:2:64;33230:106:45;;;32080:21:64;32137:2;32117:18;;;32110:30;32176:26;32156:18;;;32149:54;32220:18;;33230:106:45;31896:348:64;30864:642:45;31010:17;31043:15;31068:19;31097;31175:16;:22;31198:15;31215:1;31218:6;31226:7;31175:59;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;31126:108;;-1:-1:-1;31126:108:45;;-1:-1:-1;31126:108:45;-1:-1:-1;31126:108:45;-1:-1:-1;31263:1:45;31252:12;;;31244:45;;;;-1:-1:-1;;;31244:45:45;;33370:2:64;31244:45:45;;;33352:21:64;33409:2;33389:18;;;33382:30;-1:-1:-1;;;33428:18:64;;;33421:50;33488:18;;31244:45:45;33168:344:64;31244:45:45;31299:21;;;;:10;:21;;;;;;;;:31;;;31340:16;:27;;;;;:41;;;31411:6;;;;;;31391;:17;;;;;;:26;;-1:-1:-1;;;;;;31391:26:45;-1:-1:-1;;;;;31391:26:45;;;;;;31459:6;31432:67;;33766:32:64;;33748:51;;33815:18;;;33808:34;;;33858:18;;33851:34;;;-1:-1:-1;33901:18:64;;33894:34;;;31299:21:45;;31432:67;;33720:19:64;31432:67:45;;;;;;;31033:473;;;30864:642;;;;;;:::o;23370:1318::-;23489:14;23505:11;23532:27;23562:38;23573:9;23584:6;23592:7;23562:10;:38::i;:::-;23741:24;;;;:13;:24;;;;;;;;23766:10;23741:36;;;;;;;;23532:68;;-1:-1:-1;23741:46:45;-1:-1:-1;23741:46:45;23733:74;;;;-1:-1:-1;;;23733:74:45;;34141:2:64;23733:74:45;;;34123:21:64;34180:2;34160:18;;;34153:30;-1:-1:-1;;;34199:18:64;;;34192:45;34254:18;;23733:74:45;33939:339:64;23733:74:45;23818:16;23837:131;23885:7;:17;;;23904:6;23912:7;:14;;:24;;;23938:7;:14;;:20;;;23837:34;:131::i;:::-;23818:150;;23978:19;24045:5;24012:7;:14;;:29;;;24001:8;:40;;;;:::i;:::-;24000:50;;;;:::i;:::-;23978:72;-1:-1:-1;24066:22:45;23978:72;24066:8;:22;:::i;:::-;24060:28;;24113:11;24106:3;:18;;24098:48;;;;-1:-1:-1;;;24098:48:45;;23851:2:64;24098:48:45;;;23833:21:64;23890:2;23870:18;;;23863:30;-1:-1:-1;;;23909:18:64;;;23902:47;23966:18;;24098:48:45;23649:341:64;24098:48:45;24207:27;;;;24244:19;;;:31;;-1:-1:-1;;;;;24207:27:45;;;;-1:-1:-1;24267:8:45;;24207:14;;24244:31;;24267:8;;24244:31;:::i;:::-;;;;;;;;24306:6;24285:7;:17;;;:27;;;;;;;:::i;:::-;;;;-1:-1:-1;;24322:24:45;;;;:13;:24;;;;;;;;24347:10;24322:36;;;;;;;:46;;24362:6;;24322:24;:46;;24362:6;;24322:46;:::i;:::-;;;;-1:-1:-1;;;;;;;24378:27:45;;;;;;:9;:27;;;;;:34;;24409:3;;24378:27;:34;;24409:3;;24378:34;:::i;:::-;;;;-1:-1:-1;;;;;;;24422:30:45;;;;;;:12;:30;;;;;:45;;24456:11;;24422:30;:45;;24456:11;;24422:45;:::i;:::-;;;;-1:-1:-1;;24478:20:45;;:49;;-1:-1:-1;;;24478:49:45;;24508:10;24478:49;;;16051:51:64;16118:18;;;16111:34;;;-1:-1:-1;;;;;24478:20:45;;;;:29;;16024:18:64;;24478:49:45;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;24633:19:45;;;;24654:17;;;;24543:138;;;24254:25:64;;;24310:2;24295:18;;24288:34;;;24338:18;;;24331:34;;;24396:2;24381:18;;24374:34;;;;24439:3;24424:19;;24417:35;24578:10:45;;24567:9;;24543:138;;24241:3:64;24226:19;24543:138:45;;;;;;;23522:1166;;;23370:1318;;;;;;;:::o;37129:188::-;37198:6;37208:1;37198:11;37194:24;;37129:188;;:::o;37194:24::-;37228:7;37240:2;-1:-1:-1;;;;;37240:7:45;37255:6;37240:26;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;37227:39;;;37284:2;37276:34;;;;-1:-1:-1;;;37276:34:45;;34695:2:64;37276:34:45;;;34677:21:64;34734:2;34714:18;;;34707:30;-1:-1:-1;;;34753:18:64;;;34746:49;34812:18;;37276:34:45;34493:343:64;1219:204:29;1306:37;1320:5;1327:2;1331:5;1338:4;1306:13;:37::i;:::-;1301:116;;1366:40;;-1:-1:-1;;;1366:40:29;;-1:-1:-1;;;;;3702:32:64;;1366:40:29;;;3684:51:64;3657:18;;1366:40:29;3522:219:64;2011:153:21;2100:13;2093:20;;-1:-1:-1;;;;;;2093:20:21;;;2123:34;2148:8;2123:24;:34::i;2339:115:33:-;1350:19;:17;:19::i;:::-;2408:4:::1;2398:14:::0;;-1:-1:-1;;;;2398:14:33::1;-1:-1:-1::0;;;2398:14:33::1;::::0;;2427:20:::1;2434:12;735:10:31::0;;656:96;35711:248:45;-1:-1:-1;;;;;35821:19:45;;;;;;:12;:19;;;;;:36;;35844:13;;35821:19;:36;;35844:13;;35821:36;:::i;:::-;;;;-1:-1:-1;35896:21:45;;-1:-1:-1;35904:13:45;35896:5;:21;:::i;:::-;-1:-1:-1;;;;;35867:16:45;;;;;;;:9;:16;;;;;;;;:25;;;;;;;;;;;:50;;:25;;:16;:50;;;;;:::i;:::-;;;;-1:-1:-1;;;;;;;35927:16:45;;;;;;:9;:16;;;;;:25;;35947:5;;35927:16;:25;;35947:5;;35927:25;:::i;:::-;;;;-1:-1:-1;;;;;;35711:248:45:o;11108:238:37:-;11209:7;11263:76;11279:26;11296:8;11279:16;:26::i;:::-;:59;;;;;11337:1;11322:11;11309:25;;;;;:::i;:::-;11319:1;11316;11309:25;:29;11279:59;34911:9:38;34904:17;;34792:145;11263:76:37;11235:25;11242:1;11245;11248:11;11235:6;:25::i;:::-;:104;;;;:::i;:::-;11228:111;11108:238;-1:-1:-1;;;;;11108:238:37:o;3586:157:34:-;1505:66;4560:52;2407:1;4560:63;3644:93;;3696:30;;-1:-1:-1;;;3696:30:34;;;;;;;;;;;18224:421:45;18340:27;18393:19;;;:8;:19;;;;;18447;18430:13;;;;;;:36;;;;;;;;:::i;:::-;;18422:67;;;;-1:-1:-1;;;18422:67:45;;35043:2:64;18422:67:45;;;35025:21:64;35082:2;35062:18;;;35055:30;-1:-1:-1;;;35101:18:64;;;35094:48;35159:18;;18422:67:45;34841:342:64;18422:67:45;18516:1;18507:6;:10;18499:34;;;;-1:-1:-1;;;18499:34:45;;35390:2:64;18499:34:45;;;35372:21:64;35429:2;35409:18;;;35402:30;-1:-1:-1;;;35448:18:64;;;35441:41;35499:18;;18499:34:45;35188:335:64;18499:34:45;18552:7;18551:8;:65;;;-1:-1:-1;18571:27:45;;;;18611:4;-1:-1:-1;;;;;18563:53:45;;;18571:27;;18563:53;18551:65;18543:95;;;;-1:-1:-1;;;18543:95:45;;35730:2:64;18543:95:45;;;35712:21:64;35769:2;35749:18;;;35742:30;-1:-1:-1;;;35788:18:64;;;35781:47;35845:18;;18543:95:45;35528:341:64;20358:1176:45;20605:17;;;;20632:24;;;;20658:20;;;;20536:9;;20468:14;;;;20562:126;;20605:17;20536:9;;20562:29;:126::i;:::-;20555:133;;20698:17;20744:7;:19;;;20718:7;:14;;:23;;;:45;;;;:::i;:::-;20698:65;;20784:9;20777:4;:16;20773:50;;;-1:-1:-1;20817:5:45;;-1:-1:-1;20795:28:45;;20773:50;20845:9;20838:4;:16;20834:657;;;20920:17;;;;20950:24;;;;20976:20;;;;20879:142;;20920:17;20939:9;;20998;20879:23;:142::i;:::-;20870:151;;21293:6;21303:1;21293:11;21289:36;;21314:1;21317;21320:4;21306:19;;;;;;;;;21289:36;21393:17;;;;21420:24;;;;21446:20;;;;21346:134;;21393:17;21412:6;;21346:29;:134::i;:::-;21339:141;;20834:657;-1:-1:-1;21522:4:45;;-1:-1:-1;20358:1176:45;;;;;;:::o;21821:365::-;21925:37;;-1:-1:-1;;;21925:37:45;;21956:4;21925:37;;;3684:51:64;21901:21:45;;-1:-1:-1;;;;;21925:22:45;;;;;3657:18:64;;21925:37:45;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;21901:61;-1:-1:-1;21972:63:45;-1:-1:-1;;;;;21972:29:45;;22002:10;22022:4;22029:5;21972:29;:63::i;:::-;22066:37;;-1:-1:-1;;;22066:37:45;;22097:4;22066:37;;;3684:51:64;22123:5:45;;22106:13;;-1:-1:-1;;;;;22066:22:45;;;;;3657:18:64;;22066:37:45;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;:53;;;;:::i;:::-;:62;22045:134;;;;-1:-1:-1;;;22045:134:45;;36076:2:64;22045:134:45;;;36058:21:64;36115:2;36095:18;;;36088:30;36154:27;36134:18;;;36127:55;36199:18;;22045:134:45;35874:349:64;3858:728:42;4040:7;;4193:37;4205:6;1118:25;991:4;;1118:25;:::i;:::-;4220:9;4193:11;:37::i;:::-;:41;;4233:1;4193:41;:::i;:::-;4180:54;;4253:10;4248:2;:15;4244:36;;;-1:-1:-1;4270:10:42;4244:36;4290:10;4314:247;4326:2;4321;:7;4314:247;;;4344:11;4374:1;4359:7;4364:2;4359;:7;:::i;:::-;:11;;4369:1;4359:11;:::i;:::-;4358:17;;;;:::i;:::-;4344:31;;4451:6;4393:54;4410:13;4425:3;4430:9;4441:5;4393:16;:54::i;:::-;:64;4389:162;;4482:3;4477:8;;4389:162;;;4529:7;4535:1;4529:3;:7;:::i;:::-;4524:12;;4389:162;4330:231;4314:247;;20859:5181:37;20907:7;21025:1;21020;:6;21016:53;;-1:-1:-1;21053:1:37;20859:5181::o;21016:53::-;22009:1;22037;-1:-1:-1;;;22057:16:37;;22053:92;;22100:3;22093:10;;;;;22128:2;22121:9;22053:92;22169:7;22162:2;:15;22158:90;;22204:2;22197:9;;;;;22231:2;22224:9;22158:90;22272:7;22265:2;:15;22261:90;;22307:2;22300:9;;;;;22334:2;22327:9;22261:90;22375:7;22368:2;:15;22364:89;;22410:2;22403:9;;;;;22437:1;22430:8;22364:89;22477:6;22470:2;:14;22466:87;;22511:1;22504:8;;;;;22537:1;22530:8;22466:87;22577:6;22570:2;:14;22566:87;;22611:1;22604:8;;;;;22637:1;22630:8;22566:87;22677:6;22670:2;:14;22666:61;;22711:1;22704:8;22666:61;23153:1;:6;23164:1;23152:13;;;;;25063:1;23152:13;25063:6;;;;:::i;:::-;;25058:2;:11;25057:18;;25052:23;;25183:1;25176:2;25172:1;:6;;;;;:::i;:::-;;25167:2;:11;25166:18;;25161:23;;25294:1;25287:2;25283:1;:6;;;;;:::i;:::-;;25278:2;:11;25277:18;;25272:23;;25403:1;25396:2;25392:1;:6;;;;;:::i;:::-;;25387:2;:11;25386:18;;25381:23;;25513:1;25506:2;25502:1;:6;;;;;:::i;:::-;;25497:2;:11;25496:18;;25491:23;;25623:1;25616:2;25612:1;:6;;;;;:::i;:::-;;25607:2;:11;25606:18;;25601:23;;25995:28;26020:2;26016:1;:6;;;;;:::i;:::-;;26011:11;;;34792:145:38;25995:28:37;25990:33;;;20859:5181;-1:-1:-1;;;20859:5181:37:o;2078:126:33:-;1796:7;;-1:-1:-1;;;1796:7:33;;;;2136:62;;2172:15;;-1:-1:-1;;;2172:15:33;;;;;;;;;;;1027:550:37;1088:12;;-1:-1:-1;;1471:1:37;1468;1461:20;1501:9;;;;1549:11;;;1535:12;;;;1531:30;;;;;1027:550;-1:-1:-1;;1027:550:37:o;1776:194:32:-;1881:10;1875:4;1868:24;1918:4;1912;1905:18;1949:4;1943;1936:18;2647:422:42;2812:7;;2846:22;2862:6;2846:13;:22;:::i;:::-;2831:37;-1:-1:-1;2878:14:42;2895:37;2907:9;2918:6;1118:25;991:4;;1118:25;:::i;2895:37::-;2878:54;-1:-1:-1;2942:13:42;2958:73;2970:5;2998:6;2987:8;2991:4;2987:1;:8;:::i;:::-;:17;;;;:::i;:::-;2977:28;;:6;:28;:::i;:::-;873:4;1118:25;873:4;;1118:25;:::i;:::-;3007:9;;:1;:9;:::i;:::-;:23;;;;:::i;2958:73::-;2942:89;-1:-1:-1;3048:14:42;2942:89;3048:6;:14;:::i;:::-;3041:21;2647:422;-1:-1:-1;;;;;;;;2647:422:42:o;8373:1244:29:-;8600:4;8594:11;-1:-1:-1;;;8467:12:29;8618:22;;;-1:-1:-1;;;;;8666:24:29;;8660:4;8653:38;8711:4;8704:19;;;8467:12;8787:4;8467:12;8775:4;8467:12;;8759:5;8752;8747:45;8736:56;;9004:1;8997:4;8991:11;8988:18;8979:7;8975:32;8965:606;;9136:6;9126:7;9119:15;9115:28;9112:165;;;9192:16;9186:4;9181:3;9166:43;9242:16;9237:3;9230:29;9112:165;9553:1;9545:5;9533:18;9530:25;9511:16;9504:24;9500:56;9491:7;9487:70;9476:81;;8965:606;9591:4;9584:17;-1:-1:-1;8373:1244:29;;-1:-1:-1;;;;8373:1244:29:o;2912:187:20:-;2985:16;3004:6;;-1:-1:-1;;;;;3020:17:20;;;-1:-1:-1;;;;;;3020:17:20;;;;;;3052:40;;3004:6;;;;;;;3052:40;;2985:16;3052:40;2975:124;2912:187;:::o;32337:122:37:-;32405:4;32446:1;32434:8;32428:15;;;;;;;;:::i;:::-;:19;;;;:::i;:::-;:24;;32451:1;32428:24;32421:31;;32337:122;;;:::o;1662:232:29:-;1767:47;1785:5;1792:4;1798:2;1802:5;1809:4;1767:17;:47::i;:::-;1762:126;;1837:40;;-1:-1:-1;;;1837:40:29;;-1:-1:-1;;;;;3702:32:64;;1837:40:29;;;3684:51:64;3657:18;;1837:40:29;3522:219:64;1762:126:29;1662:232;;;;:::o;10165:1393::-;10460:4;10454:11;-1:-1:-1;;;10323:12:29;10478:22;;;-1:-1:-1;;;;;10526:26:29;;;10520:4;10513:40;10579:24;;10573:4;10566:38;10624:4;10617:19;;;10323:12;10700:4;10323:12;10688:4;10323:12;;10672:5;10665;10660:45;10649:56;;10917:1;10910:4;10904:11;10901:18;10892:7;10888:32;10878:606;;11049:6;11039:7;11032:15;11028:28;11025:165;;;11105:16;11099:4;11094:3;11079:43;11155:16;11150:3;11143:29;11025:165;11466:1;11458:5;11446:18;11443:25;11424:16;11417:24;11413:56;11404:7;11400:70;11389:81;;10878:606;11504:4;11497:17;-1:-1:-1;11540:1:29;11534:4;11527:15;10165:1393;;-1:-1:-1;;;;;10165:1393:29:o;-1:-1:-1:-;;;;;;;;:::o;363:131:64:-;-1:-1:-1;;;;;438:31:64;;428:42;;418:70;;484:1;481;474:12;499:134;567:20;;596:31;567:20;596:31;:::i;638:247::-;697:6;750:2;738:9;729:7;725:23;721:32;718:52;;;766:1;763;756:12;718:52;805:9;792:23;824:31;849:5;824:31;:::i;1082:180::-;1141:6;1194:2;1182:9;1173:7;1169:23;1165:32;1162:52;;;1210:1;1207;1200:12;1162:52;-1:-1:-1;1233:23:64;;1082:180;-1:-1:-1;1082:180:64:o;1449:248::-;1517:6;1525;1578:2;1566:9;1557:7;1553:23;1549:32;1546:52;;;1594:1;1591;1584:12;1546:52;-1:-1:-1;;1617:23:64;;;1687:2;1672:18;;;1659:32;;-1:-1:-1;1449:248:64:o;2223:118::-;2309:5;2302:13;2295:21;2288:5;2285:32;2275:60;;2331:1;2328;2321:12;2346:382;2411:6;2419;2472:2;2460:9;2451:7;2447:23;2443:32;2440:52;;;2488:1;2485;2478:12;2440:52;2527:9;2514:23;2546:31;2571:5;2546:31;:::i;:::-;2596:5;-1:-1:-1;2653:2:64;2638:18;;2625:32;2666:30;2625:32;2666:30;:::i;:::-;2715:7;2705:17;;;2346:382;;;;;:::o;2733:462::-;2835:6;2843;2896:2;2884:9;2875:7;2871:23;2867:32;2864:52;;;2912:1;2909;2902:12;2864:52;2952:9;2939:23;2985:18;2977:6;2974:30;2971:50;;;3017:1;3014;3007:12;2971:50;3040:22;;3096:3;3078:16;;;3074:26;3071:46;;;3113:1;3110;3103:12;3071:46;3136:2;3185;3170:18;;;;3157:32;;-1:-1:-1;;;2733:462:64:o;3200:200::-;3292:6;3345:3;3333:9;3324:7;3320:23;3316:33;3313:53;;;3362:1;3359;3352:12;3313:53;-1:-1:-1;3385:9:64;3200:200;-1:-1:-1;3200:200:64:o;3746:127::-;3807:10;3802:3;3798:20;3795:1;3788:31;3838:4;3835:1;3828:15;3862:4;3859:1;3852:15;3878:240;3962:1;3955:5;3952:12;3942:143;;4007:10;4002:3;3998:20;3995:1;3988:31;4042:4;4039:1;4032:15;4070:4;4067:1;4060:15;3942:143;4094:18;;3878:240::o;4123:1180::-;4456:13;;-1:-1:-1;;;;;4452:39:64;4434:58;;4539:4;4527:17;;;4521:24;4421:3;4406:19;;;4554:62;;4595:20;;4521:24;-1:-1:-1;;;;;3479:31:64;3467:44;;3405:112;4554:62;;4672:4;4664:6;4660:17;4654:24;4647:4;4636:9;4632:20;4625:54;4735:4;4727:6;4723:17;4717:24;4710:4;4699:9;4695:20;4688:54;4798:4;4790:6;4786:17;4780:24;4773:4;4762:9;4758:20;4751:54;4854:4;4846:6;4842:17;4836:24;4869:64;4927:4;4916:9;4912:20;4896:14;-1:-1:-1;;;;;3479:31:64;3467:44;;3405:112;4869:64;;4989:4;4981:6;4977:17;4971:24;4964:4;4953:9;4949:20;4942:54;5052:4;5044:6;5040:17;5034:24;5027:4;5016:9;5012:20;5005:54;5078:6;5138:2;5130:6;5126:15;5120:22;5115:2;5104:9;5100:18;5093:50;;5152:57;5204:3;5193:9;5189:19;5181:6;5152:57;:::i;:::-;5240:3;5225:19;;5218:35;;;;5284:3;5269:19;5262:35;4123:1180;;-1:-1:-1;;4123:1180:64:o;5308:316::-;5385:6;5393;5401;5454:2;5442:9;5433:7;5429:23;5425:32;5422:52;;;5470:1;5467;5460:12;5422:52;-1:-1:-1;;5493:23:64;;;5563:2;5548:18;;5535:32;;-1:-1:-1;5614:2:64;5599:18;;;5586:32;;5308:316;-1:-1:-1;5308:316:64:o;6648:404::-;6732:6;6740;6793:2;6781:9;6772:7;6768:23;6764:32;6761:52;;;6809:1;6806;6799:12;6761:52;6848:9;6835:23;6867:31;6892:5;6867:31;:::i;:::-;6917:5;-1:-1:-1;6974:2:64;6959:18;;6946:32;6987:33;6946:32;6987:33;:::i;7645:348::-;7697:8;7707:6;7761:3;7754:4;7746:6;7742:17;7738:27;7728:55;;7779:1;7776;7769:12;7728:55;-1:-1:-1;7802:20:64;;7845:18;7834:30;;7831:50;;;7877:1;7874;7867:12;7831:50;7914:4;7906:6;7902:17;7890:29;;7966:3;7959:4;7950:6;7942;7938:19;7934:30;7931:39;7928:59;;;7983:1;7980;7973:12;7928:59;7645:348;;;;;:::o;7998:1215::-;8129:6;8137;8145;8153;8161;8169;8177;8185;8238:3;8226:9;8217:7;8213:23;8209:33;8206:53;;;8255:1;8252;8245:12;8206:53;8295:9;8282:23;8324:18;8365:2;8357:6;8354:14;8351:34;;;8381:1;8378;8371:12;8351:34;8420:59;8471:7;8462:6;8451:9;8447:22;8420:59;:::i;:::-;8498:8;;-1:-1:-1;8394:85:64;-1:-1:-1;8586:2:64;8571:18;;8558:32;;-1:-1:-1;8602:16:64;;;8599:36;;;8631:1;8628;8621:12;8599:36;8670:61;8723:7;8712:8;8701:9;8697:24;8670:61;:::i;:::-;8750:8;;-1:-1:-1;8644:87:64;-1:-1:-1;8838:2:64;8823:18;;8810:32;;-1:-1:-1;8854:16:64;;;8851:36;;;8883:1;8880;8873:12;8851:36;;8922:61;8975:7;8964:8;8953:9;8949:24;8922:61;:::i;:::-;9002:8;;-1:-1:-1;8896:87:64;-1:-1:-1;;9087:2:64;9072:18;;9059:32;9100:31;9059:32;9100:31;:::i;:::-;9150:5;9140:15;;;9202:3;9191:9;9187:19;9174:33;9164:43;;7998:1215;;;;;;;;;;;:::o;9218:315::-;9286:6;9294;9347:2;9335:9;9326:7;9322:23;9318:32;9315:52;;;9363:1;9360;9353:12;9315:52;9399:9;9386:23;9376:33;;9459:2;9448:9;9444:18;9431:32;9472:31;9497:5;9472:31;:::i;9538:544::-;9624:6;9632;9640;9648;9701:2;9689:9;9680:7;9676:23;9672:32;9669:52;;;9717:1;9714;9707:12;9669:52;9753:9;9740:23;9730:33;;9810:2;9799:9;9795:18;9782:32;9772:42;;9865:2;9854:9;9850:18;9837:32;9892:18;9884:6;9881:30;9878:50;;;9924:1;9921;9914:12;9878:50;9963:59;10014:7;10005:6;9994:9;9990:22;9963:59;:::i;:::-;9538:544;;;;-1:-1:-1;10041:8:64;-1:-1:-1;;;;9538:544:64:o;10430:127::-;10491:10;10486:3;10482:20;10479:1;10472:31;10522:4;10519:1;10512:15;10546:4;10543:1;10536:15;10562:135;10601:3;10622:17;;;10619:43;;10642:18;;:::i;:::-;-1:-1:-1;10689:1:64;10678:13;;10562:135::o;10702:168::-;10775:9;;;10806;;10823:15;;;10817:22;;10803:37;10793:71;;10844:18;;:::i;10875:127::-;10936:10;10931:3;10927:20;10924:1;10917:31;10967:4;10964:1;10957:15;10991:4;10988:1;10981:15;11007:120;11047:1;11073;11063:35;;11078:18;;:::i;:::-;-1:-1:-1;11112:9:64;;11007:120::o;11479:127::-;11540:10;11535:3;11531:20;11528:1;11521:31;11571:4;11568:1;11561:15;11595:4;11592:1;11585:15;11611:250;11678:2;11672:9;11720:6;11708:19;;11757:18;11742:34;;11778:22;;;11739:62;11736:88;;;11804:18;;:::i;:::-;11840:2;11833:22;11611:250;:::o;11866:719::-;11909:5;11962:3;11955:4;11947:6;11943:17;11939:27;11929:55;;11980:1;11977;11970:12;11929:55;12016:6;12003:20;12042:18;12079:2;12075;12072:10;12069:36;;;12085:18;;:::i;:::-;12160:2;12154:9;12128:2;12214:13;;-1:-1:-1;;12210:22:64;;;12234:2;12206:31;12202:40;12190:53;;;12258:18;;;12278:22;;;12255:46;12252:72;;;12304:18;;:::i;:::-;12344:10;12340:2;12333:22;12379:2;12371:6;12364:18;12425:3;12418:4;12413:2;12405:6;12401:15;12397:26;12394:35;12391:55;;;12442:1;12439;12432:12;12391:55;12506:2;12499:4;12491:6;12487:17;12480:4;12472:6;12468:17;12455:54;12553:1;12546:4;12541:2;12533:6;12529:15;12525:26;12518:37;12573:6;12564:15;;;;;;11866:719;;;;:::o;12590:1266::-;12706:9;12765:6;12757:5;12741:14;12737:26;12733:39;12730:59;;;12785:1;12782;12775:12;12730:59;12813:17;;:::i;:::-;12866:5;12853:19;12891:18;12932:2;12924:6;12921:14;12918:34;;;12948:1;12945;12938:12;12918:34;12977:53;13015:14;13006:6;12999:5;12995:18;12977:53;:::i;:::-;12968:7;12961:70;13080:2;13073:5;13069:14;13056:28;13040:44;;13109:2;13099:8;13096:16;13093:36;;;13125:1;13122;13115:12;13093:36;13163:55;13203:14;13192:8;13185:5;13181:20;13163:55;:::i;:::-;13158:2;13149:7;13145:16;13138:81;13268:2;13261:5;13257:14;13244:28;13228:44;;13297:2;13287:8;13284:16;13281:36;;;13313:1;13310;13303:12;13281:36;;13351:55;13391:14;13380:8;13373:5;13369:20;13351:55;:::i;:::-;13346:2;13337:7;13333:16;13326:81;;13465:2;13458:5;13454:14;13441:28;13436:2;13427:7;13423:16;13416:54;13505:35;13535:3;13528:5;13524:15;13505:35;:::i;:::-;13499:3;13490:7;13486:17;13479:62;13600:3;13593:5;13589:15;13576:29;13570:3;13561:7;13557:17;13550:56;13665:3;13658:5;13654:15;13641:29;13635:3;13626:7;13622:17;13615:56;13730:3;13723:5;13719:15;13706:29;13700:3;13691:7;13687:17;13680:56;13755:3;13816:2;13809:5;13805:14;13792:28;13787:2;13778:7;13774:16;13767:54;;13843:7;13830:20;;;12590:1266;;;:::o;14215:644::-;14392:5;14379:19;14407:33;14432:7;14407:33;:::i;:::-;14469:11;;-1:-1:-1;;;;;;14465:54:64;-1:-1:-1;;;;;14521:33:64;;;;14462:93;14449:107;;14610:2;14599:14;;14586:28;14551:1;14572:12;;14565:50;14669:2;14658:14;;14645:28;14641:1;14631:12;;14624:50;14728:2;14717:14;;14704:28;14700:1;14690:12;;14683:50;14787:3;14776:15;;14763:29;14759:1;14749:12;;14742:51;14542:3;14836:15;;;;14823:29;14819:1;14809:12;;;14802:51;14215:644::o;15555:128::-;15622:9;;;15643:11;;;15640:37;;;15657:18;;:::i;15688:184::-;15758:6;15811:2;15799:9;15790:7;15786:23;15782:32;15779:52;;;15827:1;15824;15817:12;15779:52;-1:-1:-1;15850:16:64;;15688:184;-1:-1:-1;15688:184:64:o;16630:251::-;16700:6;16753:2;16741:9;16732:7;16728:23;16724:32;16721:52;;;16769:1;16766;16759:12;16721:52;16801:9;16795:16;16820:31;16845:5;16820:31;:::i;16886:125::-;16951:9;;;16972:10;;;16969:36;;;16985:18;;:::i;17699:127::-;17760:10;17755:3;17751:20;17748:1;17741:31;17791:4;17788:1;17781:15;17815:4;17812:1;17805:15;18412:245;18491:6;18499;18552:2;18540:9;18531:7;18527:23;18523:32;18520:52;;;18568:1;18565;18558:12;18520:52;-1:-1:-1;;18591:16:64;;18647:2;18632:18;;;18626:25;18591:16;;18626:25;;-1:-1:-1;18412:245:64:o;22572:408::-;22689:12;;-1:-1:-1;;;;;22685:21:64;;;22673:34;;22760:4;22749:16;;;22743:23;22739:32;;22723:14;;;22716:56;22835:4;22824:16;;;22818:23;22811:31;22804:39;22788:14;;;22781:63;22897:4;22886:16;;;22880:23;22876:32;;22860:14;;;22853:56;22962:4;22951:16;;;22945:23;22941:32;22925:14;;22918:56;22572:408::o;22985:469::-;-1:-1:-1;;;;;23307:32:64;;23289:51;;23276:3;23261:19;;23349:55;23400:2;23385:18;;23377:6;23349:55;:::i;:::-;23441:6;23435:3;23424:9;23420:19;23413:35;22985:469;;;;;;:::o;25150:423::-;25192:3;25230:5;25224:12;25257:6;25252:3;25245:19;25282:1;25292:162;25306:6;25303:1;25300:13;25292:162;;;25368:4;25424:13;;;25420:22;;25414:29;25396:11;;;25392:20;;25385:59;25321:12;25292:162;;;25296:3;25499:1;25492:4;25483:6;25478:3;25474:16;25470:27;25463:38;25562:4;25555:2;25551:7;25546:2;25538:6;25534:15;25530:29;25525:3;25521:39;25517:50;25510:57;;;25150:423;;;;:::o;25578:717::-;25879:3;25868:9;25861:22;25842:4;25906:46;25947:3;25936:9;25932:19;25924:6;25906:46;:::i;:::-;26000:9;25992:6;25988:22;25983:2;25972:9;25968:18;25961:50;26034:33;26060:6;26052;26034:33;:::i;:::-;26098:2;26083:18;;26076:34;;;-1:-1:-1;;;;;26146:32:64;;26141:2;26126:18;;26119:60;26216:22;;;26210:3;26195:19;;26188:51;26020:47;-1:-1:-1;26256:33:64;26020:47;26274:6;26256:33;:::i;26300:707::-;26580:4;26626:1;26622;26617:3;26613:11;26609:19;26667:2;26659:6;26655:15;26644:9;26637:34;26719:2;26711:6;26707:15;26702:2;26691:9;26687:18;26680:43;;26759:6;26754:2;26743:9;26739:18;26732:34;26802:6;26797:2;26786:9;26782:18;26775:34;26846:6;26840:3;26829:9;26825:19;26818:35;26890:6;26884:3;26873:9;26869:19;26862:35;26934:3;26928;26917:9;26913:19;26906:32;26955:46;26996:3;26985:9;26981:19;26973:6;26955:46;:::i;:::-;26947:54;26300:707;-1:-1:-1;;;;;;;;;26300:707:64:o;29640:163::-;29718:13;;29771:6;29760:18;;29750:29;;29740:57;;29793:1;29790;29783:12;29808:952;29922:6;29930;29938;29946;29954;29962;29970;30023:3;30011:9;30002:7;29998:23;29994:33;29991:53;;;30040:1;30037;30030:12;29991:53;30072:9;30066:16;30091:31;30116:5;30091:31;:::i;:::-;30141:5;30131:15;;;30191:2;30180:9;30176:18;30170:25;30240:7;30237:1;30226:22;30217:7;30214:35;30204:63;;30263:1;30260;30253:12;30204:63;30286:7;-1:-1:-1;30312:48:64;30356:2;30341:18;;30312:48;:::i;:::-;30302:58;;30379:48;30423:2;30412:9;30408:18;30379:48;:::i;:::-;30369:58;;30446:49;30490:3;30479:9;30475:19;30446:49;:::i;:::-;30436:59;;30540:3;30529:9;30525:19;30519:26;30589:4;30580:7;30576:18;30567:7;30564:31;30554:59;;30609:1;30606;30599:12;30554:59;30684:3;30669:19;;30663:26;30632:7;;-1:-1:-1;30698:30:64;30663:26;30698:30;:::i;:::-;30747:7;30737:17;;;29808:952;;;;;;;;;;:::o;31074:569::-;-1:-1:-1;;;;;31363:15:64;;;31345:34;;31422:14;;31415:22;31410:2;31395:18;;31388:50;31469:2;31454:18;;31447:34;;;31517:15;;31512:2;31497:18;;31490:43;31325:3;31564;31549:19;;31542:32;;;31288:4;;31591:46;;31617:19;;31609:6;31591:46;:::i;32249:541::-;-1:-1:-1;;;;;32599:32:64;;32581:51;;32568:3;32553:19;;32641:55;32692:2;32677:18;;32669:6;32641:55;:::i;:::-;32727:3;32712:19;;32705:35;;;;32771:3;32756:19;32749:35;32249:541;;-1:-1:-1;;32249:541:64:o;32795:368::-;32892:6;32900;32908;32916;32969:3;32957:9;32948:7;32944:23;32940:33;32937:53;;;32986:1;32983;32976:12;32937:53;-1:-1:-1;;33009:16:64;;33065:2;33050:18;;33044:25;33109:2;33094:18;;33088:25;33153:2;33138:18;;;33132:25;33009:16;;33044:25;;-1:-1:-1;33132:25:64;;-1:-1:-1;32795:368:64;-1:-1:-1;32795:368:64:o;36228:157::-;36258:1;36292:4;36289:1;36285:12;36316:3;36306:37;;36323:18;;:::i;:::-;36375:3;36368:4;36365:1;36361:12;36357:22;36352:27;;;36228:157;;;;:::o",
    "linkReferences": {
      "src/ReservePlacement.sol": {
        "ReservePlacement": [
          {
            "start": 9575,
            "length": 20
          },
          {
            "start": 12927,
            "length": 20
          },
          {
            "start": 13723,
            "length": 20
          }
        ]
      }
    },
    "immutableReferences": {
      "48644": [
        {
          "start": 2132,
          "length": 32
        },
        {
          "start": 5326,
          "length": 32
        },
        {
          "start": 6721,
          "length": 32
        },
        {
          "start": 9608,
          "length": 32
        },
        {
          "start": 13749,
          "length": 32
        }
      ],
      "48685": [
        {
          "start": 811,
          "length": 32
        },
        {
          "start": 1394,
          "length": 32
        },
        {
          "start": 5969,
          "length": 32
        },
        {
          "start": 10535,
          "length": 32
        },
        {
          "start": 15629,
          "length": 32
        }
      ]
    }
  },
  "methodIdentifiers": {
    "MAX_FEE_BPS()": "d55be8c6",
    "MAX_LP_FEE_SHARE_BPS()": "fdfae486",
    "MIN_LIQUIDITY_BPS()": "75f0c2f0",
    "POOL_FEE()": "dd1b9c4a",
    "acceptOwnership()": "79ba5097",
    "auctionCount()": "2ad71573",
    "auctions(uint256)": "571a26a0",
    "buyTokens(uint256,uint256,uint256)": "a4ce25a7",
    "buyTokensWithETH(uint256,uint256)": "1ae9898f",
    "claim(address)": "1e83409a",
    "claimProtocolFees(address)": "69ce6d47",
    "claimable(address,address)": "d4570c1c",
    "collectFees(uint256)": "b17acdcd",
    "createAuction((string,string,string,uint256,address,uint256,uint256,uint256,uint256),uint256)": "28e0f77e",
    "custodied(address)": "5c471ad5",
    "defaultFeeBps()": "bcae25a4",
    "defaultLpFeeShareBps()": "3edb917d",
    "getBuyCost(uint256,uint256)": "121a257f",
    "getSpotPrice(uint256)": "0fda366d",
    "heldTokens(uint256)": "b6f9ab4b",
    "launch(string,string,string,address,uint256)": "deb026ec",
    "launchPresets(address)": "8663efa4",
    "migrate(uint256)": "454b0608",
    "owner()": "8da5cb5b",
    "pause()": "8456cb59",
    "paused()": "5c975abb",
    "paymentTokenAllowed(address)": "06d49f92",
    "pendingOwner()": "e30c3978",
    "placeHeldTokens(uint256)": "fdd82d11",
    "poolOf(uint256)": "83966021",
    "positionId(uint256)": "54147e9e",
    "positionManager()": "791b98bc",
    "proceedsWithdrawn(uint256)": "48f719e5",
    "protocolFeeRecipient()": "64df049e",
    "protocolFees(address)": "dcf844a7",
    "renounceOwnership()": "715018a6",
    "sellTokens(uint256,uint256,uint256)": "709ef231",
    "sellTokensForETH(uint256,uint256,uint256)": "5e0a4acd",
    "setDefaultFeeBps(uint256)": "4373a286",
    "setDefaultLpFeeShareBps(uint256)": "09e06259",
    "setLaunchPreset((address,uint256,uint256,uint256,uint256,uint256))": "3ef068d2",
    "setPaymentTokenAllowed(address,bool)": "28336098",
    "setProtocolFeeRecipient(address)": "e521cb92",
    "sweep(address,address)": "b8dc491b",
    "termsVersion()": "76b0ff74",
    "transferOwnership(address)": "f2fde38b",
    "uniswapV3SwapCallback(int256,int256,bytes)": "fa461e33",
    "unpause()": "3f4ba83a",
    "userPurchases(uint256,address)": "efc20dad",
    "weth()": "3fc8cef3",
    "withdrawProceeds(uint256)": "d9f1aed9"
  },
  "rawMetadata": "{\"compiler\":{\"version\":\"0.8.24+commit.e11b9ed9\"},\"language\":\"Solidity\",\"output\":{\"abi\":[{\"inputs\":[{\"internalType\":\"address\",\"name\":\"feeRecipient_\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"defaultFeeBps_\",\"type\":\"uint256\"},{\"internalType\":\"contract INonfungiblePositionManager\",\"name\":\"positionManager_\",\"type\":\"address\"},{\"internalType\":\"contract IWETH9\",\"name\":\"weth_\",\"type\":\"address\"}],\"stateMutability\":\"nonpayable\",\"type\":\"constructor\"},{\"inputs\":[],\"name\":\"EnforcedPause\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"ExpectedPause\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"owner\",\"type\":\"address\"}],\"name\":\"OwnableInvalidOwner\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"account\",\"type\":\"address\"}],\"name\":\"OwnableUnauthorizedAccount\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"ReentrancyGuardReentrantCall\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"}],\"name\":\"SafeERC20FailedOperation\",\"type\":\"error\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"totalRaised\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"totalSold\",\"type\":\"uint256\"}],\"name\":\"AuctionCompleted\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"creator\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"string\",\"name\":\"metadataURI\",\"type\":\"string\"}],\"name\":\"AuctionCreated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"address\",\"name\":\"pool\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"positionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"tokenLiquidity\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"paymentLiquidity\",\"type\":\"uint256\"}],\"name\":\"AuctionMigrated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"account\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"Claimed\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"previous\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"current\",\"type\":\"uint256\"}],\"name\":\"DefaultFeeBpsUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"previous\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"current\",\"type\":\"uint256\"}],\"name\":\"DefaultLpFeeShareBpsUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"HeldTokensUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"maxSupply\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"}],\"name\":\"LaunchPresetUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"creatorTokenFees\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"creatorPaymentFees\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"protocolTokenFees\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"protocolPaymentFees\",\"type\":\"uint256\"}],\"name\":\"LpFeesCollected\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"previousOwner\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"newOwner\",\"type\":\"address\"}],\"name\":\"OwnershipTransferStarted\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"previousOwner\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"newOwner\",\"type\":\"address\"}],\"name\":\"OwnershipTransferred\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"address\",\"name\":\"account\",\"type\":\"address\"}],\"name\":\"Paused\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"bool\",\"name\":\"allowed\",\"type\":\"bool\"}],\"name\":\"PaymentTokenAllowedUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"creator\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"ProceedsWithdrawn\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"previous\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"current\",\"type\":\"address\"}],\"name\":\"ProtocolFeeRecipientUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"recipient\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"ProtocolFeesClaimed\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"to\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"Swept\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"buyer\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"cost\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"protocolFee\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"newTotalRaised\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"newTotalSold\",\"type\":\"uint256\"}],\"name\":\"TokensPurchased\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"seller\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"proceeds\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"protocolFee\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"newTotalRaised\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"newTotalSold\",\"type\":\"uint256\"}],\"name\":\"TokensSold\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"address\",\"name\":\"account\",\"type\":\"address\"}],\"name\":\"Unpaused\",\"type\":\"event\"},{\"inputs\":[],\"name\":\"MAX_FEE_BPS\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"MAX_LP_FEE_SHARE_BPS\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"MIN_LIQUIDITY_BPS\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"POOL_FEE\",\"outputs\":[{\"internalType\":\"uint24\",\"name\":\"\",\"type\":\"uint24\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"acceptOwnership\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"auctionCount\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"auctions\",\"outputs\":[{\"components\":[{\"internalType\":\"contract AuctionToken\",\"name\":\"token\",\"type\":\"address\"},{\"internalType\":\"contract IERC20\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"internalType\":\"address\",\"name\":\"creator\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"protocolFeeBps\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"lpFeeShareBps\",\"type\":\"uint256\"}],\"internalType\":\"struct TokenAuction.AuctionConfig\",\"name\":\"config\",\"type\":\"tuple\"},{\"internalType\":\"enum TokenAuction.AuctionState\",\"name\":\"state\",\"type\":\"uint8\"},{\"internalType\":\"uint256\",\"name\":\"totalRaised\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"totalSold\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxCost\",\"type\":\"uint256\"}],\"name\":\"buyTokens\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"buyTokensWithETH\",\"outputs\":[],\"stateMutability\":\"payable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"contract IERC20\",\"name\":\"token\",\"type\":\"address\"}],\"name\":\"claim\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"contract IERC20\",\"name\":\"token\",\"type\":\"address\"}],\"name\":\"claimProtocolFees\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"},{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"claimable\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"collectFees\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"tokenFees\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"paymentFees\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"components\":[{\"internalType\":\"string\",\"name\":\"name\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"symbol\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"metadataURI\",\"type\":\"string\"},{\"internalType\":\"uint256\",\"name\":\"maxSupply\",\"type\":\"uint256\"},{\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"}],\"internalType\":\"struct TokenAuction.AuctionParams\",\"name\":\"p\",\"type\":\"tuple\"},{\"internalType\":\"uint256\",\"name\":\"expectedTerms\",\"type\":\"uint256\"}],\"name\":\"createAuction\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"custodied\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"defaultFeeBps\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"defaultLpFeeShareBps\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"getBuyCost\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"cost\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"fee\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"getSpotPrice\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"heldTokens\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"string\",\"name\":\"name\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"symbol\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"metadataURI\",\"type\":\"string\"},{\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"expectedTerms\",\"type\":\"uint256\"}],\"name\":\"launch\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"launchPresets\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"maxSupply\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"migrate\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"owner\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"pause\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"paused\",\"outputs\":[{\"internalType\":\"bool\",\"name\":\"\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"paymentTokenAllowed\",\"outputs\":[{\"internalType\":\"bool\",\"name\":\"\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"pendingOwner\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"placeHeldTokens\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"poolOf\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"positionId\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"positionManager\",\"outputs\":[{\"internalType\":\"contract INonfungiblePositionManager\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"proceedsWithdrawn\",\"outputs\":[{\"internalType\":\"bool\",\"name\":\"\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"protocolFeeRecipient\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"protocolFees\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"renounceOwnership\",\"outputs\":[],\"stateMutability\":\"pure\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"minProceeds\",\"type\":\"uint256\"}],\"name\":\"sellTokens\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"minProceeds\",\"type\":\"uint256\"}],\"name\":\"sellTokensForETH\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"feeBps\",\"type\":\"uint256\"}],\"name\":\"setDefaultFeeBps\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"shareBps\",\"type\":\"uint256\"}],\"name\":\"setDefaultLpFeeShareBps\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"components\":[{\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"maxSupply\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"}],\"internalType\":\"struct TokenAuction.LaunchPreset\",\"name\":\"preset\",\"type\":\"tuple\"}],\"name\":\"setLaunchPreset\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"internalType\":\"bool\",\"name\":\"allowed\",\"type\":\"bool\"}],\"name\":\"setPaymentTokenAllowed\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"recipient\",\"type\":\"address\"}],\"name\":\"setProtocolFeeRecipient\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"contract IERC20\",\"name\":\"token\",\"type\":\"address\"},{\"internalType\":\"address\",\"name\":\"to\",\"type\":\"address\"}],\"name\":\"sweep\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"termsVersion\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"newOwner\",\"type\":\"address\"}],\"name\":\"transferOwnership\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"int256\",\"name\":\"amount0Delta\",\"type\":\"int256\"},{\"internalType\":\"int256\",\"name\":\"amount1Delta\",\"type\":\"int256\"},{\"internalType\":\"bytes\",\"name\":\"data\",\"type\":\"bytes\"}],\"name\":\"uniswapV3SwapCallback\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"unpause\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"},{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"userPurchases\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"weth\",\"outputs\":[{\"internalType\":\"contract IWETH9\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"withdrawProceeds\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"stateMutability\":\"payable\",\"type\":\"receive\"}],\"devdoc\":{\"errors\":{\"EnforcedPause()\":[{\"details\":\"The operation failed because the contract is paused.\"}],\"ExpectedPause()\":[{\"details\":\"The operation failed because the contract is not paused.\"}],\"OwnableInvalidOwner(address)\":[{\"details\":\"The owner is not a valid owner account. (eg. `address(0)`)\"}],\"OwnableUnauthorizedAccount(address)\":[{\"details\":\"The caller account is not authorized to perform an operation.\"}],\"ReentrancyGuardReentrantCall()\":[{\"details\":\"Unauthorized reentrant call.\"}],\"SafeERC20FailedOperation(address)\":[{\"details\":\"An operation with an ERC-20 token failed.\"}]},\"events\":{\"Paused(address)\":{\"details\":\"Emitted when the pause is triggered by `account`.\"},\"Unpaused(address)\":{\"details\":\"Emitted when the pause is lifted by `account`.\"}},\"kind\":\"dev\",\"methods\":{\"acceptOwnership()\":{\"details\":\"The new owner accepts the ownership transfer.\"},\"buyTokens(uint256,uint256,uint256)\":{\"details\":\"A purchase that would overshoot `maxRaise` is filled with what the        remaining budget buys and closes the auction, so the buyer may        receive less than `amount`; `TokensPurchased` reports the actual        amount.\",\"params\":{\"maxCost\":\"Most the buyer will pay in total (cost + protocol fee), in        payment-token units. The price rises with every purchase, so a        quote can be stale by the time a transaction lands; this bound        makes the buy revert instead of filling at a worse price.\"}},\"createAuction((string,string,string,uint256,address,uint256,uint256,uint256,uint256),uint256)\":{\"params\":{\"expectedTerms\":\"The `termsVersion` the creator saw the fees at.\"}},\"launch(string,string,string,address,uint256)\":{\"params\":{\"expectedTerms\":\"The `termsVersion` the creator saw the preset and        fees at.\"}},\"migrate(uint256)\":{\"details\":\"Opens (or raises) the pool at the auction's final price and         adds the reserved share of the raise plus newly minted tokens,         keeping the position NFT forever. If Uniswap refuses the         position the whole migration reverts: nothing about it can be         paid out instead, or refusing it would be worth forcing.\"},\"owner()\":{\"details\":\"Returns the address of the current owner.\"},\"paused()\":{\"details\":\"Returns true if the contract is paused, and false otherwise.\"},\"pendingOwner()\":{\"details\":\"Returns the address of the pending owner.\"},\"sellTokens(uint256,uint256,uint256)\":{\"params\":{\"minProceeds\":\"Least the seller will accept after the fee. Like        `maxCost` on purchases, it protects against the price moving        between quote and transaction.\"}},\"transferOwnership(address)\":{\"details\":\"Starts the ownership transfer of the contract to a new account. Replaces the pending transfer if there is one. Can only be called by the current owner. Setting `newOwner` to the zero address is allowed; this can be used to cancel an initiated ownership transfer.\"},\"withdrawProceeds(uint256)\":{\"details\":\"Callable once, by the creator, once the auction has completed,      before or after migration. Pays the part of the raise not reserved      for liquidity. Protocol fees are charged on top of the raise and      accrue to `protocolFees`, so none of them are in `totalRaised`.\"}},\"stateVariables\":{\"MAX_SUPPLY_BOUND\":{\"details\":\"Parameter bounds that keep every curve computation inside      uint256: supply up to 10^18 whole tokens, prices up to 10^27      payment units per token, and raises up to 10^40 units. All far      beyond any real launch.\"},\"MIN_POOL_LIQUIDITY\":{\"details\":\"Bounds on a curve's pool liquidity, about reserve / sqrt(price)      in raw units. Below the floor Uniswap could round a position down      to nothing; the ceiling keeps it under a billionth of a tick's      liquidity cap. A floor on the base price keeps every price a curve      reaches, and the reserve's span, well inside Uniswap's tick range.\"},\"RESERVE_TOKEN_SCALE\":{\"details\":\"Migration mints tokens worth the payment reserve at the final      price, plus 2% (`price` is WAD, hence SCALE). The reserve's range      stops short of zero (see ReservePlacement.RESERVE_SPAN), so its      position takes about 1% less payment per token than one at the      exact value; the spare tokens make the payment run out first, so      all of it goes into the pool. Tokens left over are burned.\"},\"_activePool\":{\"details\":\"Set only for the duration of a price-correction swap, so the swap      callback can be authenticated.\"},\"_tokenPositionId\":{\"details\":\"That second position, kept forever like the first, or zero. Only      `collectFees` needs it.\"},\"claimable\":{\"details\":\"Credited rather than sent so that no recipient can block a         fee collection. USDC can blacklist an address, and a transfer         to a blacklisted creator would otherwise revert it.\"}},\"version\":1},\"userdoc\":{\"events\":{\"HeldTokensUpdated(uint256,uint256)\":{\"notice\":\"`amount` reserve tokens are now held: all of them at migration,         or zero once they are placed.\"}},\"kind\":\"user\",\"methods\":{\"MAX_FEE_BPS()\":{\"notice\":\"Upper bound on the protocol fee, so the owner can never set a         fee that confiscates a meaningful share of a purchase.\"},\"MAX_LP_FEE_SHARE_BPS()\":{\"notice\":\"Upper bound on the protocol's share of trading fees, so a         creator always keeps at least half.\"},\"MIN_LIQUIDITY_BPS()\":{\"notice\":\"Smallest share of the raise a creator may commit to the         Uniswap pool. What isn't committed is paid to the creator, who         can graduate their own auction with a flash loan as soon as         buyers have paid in enough of the goal, take that payout and         sell. The larger it is, the less demand that takes and the less         the pool leaves for everyone else.\"},\"POOL_FEE()\":{\"notice\":\"Pool fee tier for migrated liquidity: 1%, the usual tier for         newly launched, volatile tokens.\"},\"buyTokens(uint256,uint256,uint256)\":{\"notice\":\"Buy `amount` tokens (in token wei) from an auction that hasn't         graduated yet.\"},\"buyTokensWithETH(uint256,uint256)\":{\"notice\":\"`buyTokens` for an auction priced in WETH, paid in plain ETH.         The ETH sent is the most the buyer will pay (`maxCost`); what         the purchase doesn't use is refunded.\"},\"claim(address)\":{\"notice\":\"Withdraw everything credited to you in `token`.\"},\"claimProtocolFees(address)\":{\"notice\":\"Send the protocol's unclaimed fees in `token` to the fee         recipient. Anyone may trigger it.\"},\"claimable(address,address)\":{\"notice\":\"Payouts credited to an account and not yet claimed, by token         then account: a creator's share of pool fees.\"},\"collectFees(uint256)\":{\"notice\":\"Collect the migrated pool's trading fees: the protocol's share         is added to `protocolFees` and the rest is credited to the         creator to `claim`. Anyone may trigger it.\"},\"createAuction((string,string,string,uint256,address,uint256,uint256,uint256,uint256),uint256)\":{\"notice\":\"Launch a token with custom curve parameters. Trading starts         immediately; the token graduates to Uniswap once `maxRaise` is         raised.\"},\"custodied(address)\":{\"notice\":\"Tokens this contract owes, per token: raises not yet withdrawn,         payouts not yet claimed and protocol fees not yet claimed.         Anything held above this is excess (e.g. tokens sent here         directly) and can be recovered with `sweep`.\"},\"getSpotPrice(uint256)\":{\"notice\":\"Price of the next whole token, in payment units \\u00d7 1e18.\"},\"heldTokens(uint256)\":{\"notice\":\"Reserve tokens waiting for their pool, opened above the auction         price, to trade back to it. Counted in `custodied`, and can only         leave into a locked position, with `placeHeldTokens`.\"},\"launch(string,string,string,address,uint256)\":{\"notice\":\"One-click launch: name, symbol, metadata and the payment token         from the creator, everything else from the protocol's standard         preset for that token.\"},\"launchPresets(address)\":{\"notice\":\"Parameters for one-click launches, per payment token. A token's         preset is unset (zero payment token) until the owner configures it.\"},\"migrate(uint256)\":{\"notice\":\"Move a completed auction's liquidity into Uniswap v3 and unlock         its token. Anyone may call it, so a creator can never hold the         token hostage by not migrating.\"},\"pause()\":{\"notice\":\"Emergency stop for new money: blocks launches and curve buys.         Every way out keeps working while paused (selling back to the         curve, migration, withdrawals, fee collection and claims), so         pausing can never trap a holder's or creator's funds.\"},\"paymentTokenAllowed(address)\":{\"notice\":\"Payment tokens new auctions may be priced in. A token the         creator controls could block transfers and strand buyers, so         only tokens the owner has approved can be used.\"},\"placeHeldTokens(uint256)\":{\"notice\":\"Add a migrated auction's held tokens to its pool, from the         auction price up, and lock them there. Anyone may call it once         the pool has traded back to that price, which holders' sales         do. Until then it reverts and can be retried. The rounding dust         Uniswap doesn't take can't be burned, as the token's ownership         is renounced by now: it stays here, unowed and sweepable.\"},\"positionId(uint256)\":{\"notice\":\"The Uniswap position NFT holding each auction's liquidity. This         contract keeps it forever, so the liquidity is permanently locked.         If the pool was opened above the auction price, it holds only         the payment and a second position holds the tokens, at once or         after `placeHeldTokens`.\"},\"protocolFees(address)\":{\"notice\":\"Protocol fees earned and not yet claimed, per token.         `claimProtocolFees` pays them to the current fee recipient.\"},\"renounceOwnership()\":{\"notice\":\"Always reverts. Without an owner no one could pause, sweep or         redirect fees again, and one mistaken call would do it.         Ownership can still be handed over with `transferOwnership`.\"},\"sellTokens(uint256,uint256,uint256)\":{\"notice\":\"Sell `amount` tokens (in token wei) back to the curve of an         auction that hasn't graduated yet. The tokens are burned and the         seller is paid from the raise, at the curve price minus the         protocol fee.\"},\"sellTokensForETH(uint256,uint256,uint256)\":{\"notice\":\"`sellTokens` for an auction priced in WETH, paid out in plain ETH.\"},\"setDefaultFeeBps(uint256)\":{\"notice\":\"Change the fee for auctions created from now on. Existing         auctions keep the fee they were created with, so a creator's         terms can never change mid-sale.\"},\"setDefaultLpFeeShareBps(uint256)\":{\"notice\":\"Change the protocol's share of trading fees for auctions created         from now on. Existing auctions keep the share they were created         with.\"},\"setLaunchPreset((address,uint256,uint256,uint256,uint256,uint256))\":{\"notice\":\"Set the parameters `launch` uses for `preset.paymentToken`.         Applies to launches from now on; existing auctions are         unaffected. Disallowing the token stops its launches.\"},\"setPaymentTokenAllowed(address,bool)\":{\"notice\":\"Allow or disallow a payment token for new auctions. Auctions         already priced in a token carry on if it is disallowed.\"},\"setProtocolFeeRecipient(address)\":{\"notice\":\"Change where protocol fees are sent, including fees earned but         not yet claimed.\"},\"sweep(address,address)\":{\"notice\":\"Recover tokens held above what is owed, such as tokens         transferred to this contract directly. Unwithdrawn raises,         unclaimed payouts and unclaimed fees can never be swept.\"},\"termsVersion()\":{\"notice\":\"Counts changes to what new auctions are created with: the two         default fees and the launch presets. A launch names the version         its creator saw, so a change landing first makes it revert         rather than apply to it. Read it before the terms themselves:         then a change in between is caught as well.\"},\"weth()\":{\"notice\":\"Wrapped ether. Auctions priced in it can also be bought and         sold with plain ETH, which is wrapped and unwrapped here. Zero         disables the ETH entry points.\"},\"withdrawProceeds(uint256)\":{\"notice\":\"Transfer an auction's raised payment tokens to its creator.\"}},\"version\":1}},\"settings\":{\"compilationTarget\":{\"src/TokenAuction.sol\":\"TokenAuction\"},\"evmVersion\":\"cancun\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\"},\"optimizer\":{\"enabled\":true,\"runs\":200},\"remappings\":[\":@openzeppelin/contracts/=lib/openzeppelin-contracts/contracts/\",\":erc4626-tests/=lib/openzeppelin-contracts/lib/erc4626-tests/\",\":forge-std/=lib/forge-std/src/\",\":halmos-cheatcodes/=lib/openzeppelin-contracts/lib/halmos-cheatcodes/src/\",\":openzeppelin-contracts/=lib/openzeppelin-contracts/\"]},\"sources\":{\"lib/openzeppelin-contracts/contracts/access/Ownable.sol\":{\"keccak256\":\"0xff6d0bb2e285473e5311d9d3caacb525ae3538a80758c10649a4d61029b017bb\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://8ed324d3920bb545059d66ab97d43e43ee85fd3bd52e03e401f020afb0b120f6\",\"dweb:/ipfs/QmfEckWLmZkDDcoWrkEvMWhms66xwTLff9DDhegYpvHo1a\"]},\"lib/openzeppelin-contracts/contracts/access/Ownable2Step.sol\":{\"keccak256\":\"0xdcad8898fda432696597752e8ec361b87d85c82cb258115427af006dacf7128c\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://e2c9d517f0c136d54bd00cd57959d25681d4d6273f5bbbc263afe228303772f0\",\"dweb:/ipfs/QmReNFjXBiufByiAAzfSQ2SM5r3qeUErn46BmN3yVRvrek\"]},\"lib/openzeppelin-contracts/contracts/interfaces/IERC1363.sol\":{\"keccak256\":\"0xd5ea07362ab630a6a3dee4285a74cf2377044ca2e4be472755ad64d7c5d4b69d\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://da5e832b40fc5c3145d3781e2e5fa60ac2052c9d08af7e300dc8ab80c4343100\",\"dweb:/ipfs/QmTzf7N5ZUdh5raqtzbM11yexiUoLC9z3Ws632MCuycq1d\"]},\"lib/openzeppelin-contracts/contracts/interfaces/IERC165.sol\":{\"keccak256\":\"0x0afcb7e740d1537b252cb2676f600465ce6938398569f09ba1b9ca240dde2dfc\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://1c299900ac4ec268d4570ecef0d697a3013cd11a6eb74e295ee3fbc945056037\",\"dweb:/ipfs/Qmab9owJoxcA7vJT5XNayCMaUR1qxqj1NDzzisduwaJMcZ\"]},\"lib/openzeppelin-contracts/contracts/interfaces/IERC20.sol\":{\"keccak256\":\"0x1a6221315ce0307746c2c4827c125d821ee796c74a676787762f4778671d4f44\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://1bb2332a7ee26dd0b0de9b7fe266749f54820c99ab6a3bcb6f7e6b751d47ee2d\",\"dweb:/ipfs/QmcRWpaBeCYkhy68PR3B4AgD7asuQk7PwkWxrvJbZcikLF\"]},\"lib/openzeppelin-contracts/contracts/interfaces/draft-IERC6093.sol\":{\"keccak256\":\"0x1b88b3fb3d85ba5496d7d5f396f83ee1fddcdd6762059ff65992655b67920998\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://89393bb3212da1c0889601b9706a07b39419ddc4d2faab9eaf6e7f9152cf6a1c\",\"dweb:/ipfs/QmcCfzzxv1Bkdz1c1yF4gQCeYb6Us5BJANnzTFqawfd1HL\"]},\"lib/openzeppelin-contracts/contracts/token/ERC20/ERC20.sol\":{\"keccak256\":\"0x669464167428061ee0f8618b73b3ee90aff8405683e7ddde8cd77dadaa1afe29\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://0dda78587a7358b4fdf6b9fca0fde5a5e34930f36d5268a16028627fc0170195\",\"dweb:/ipfs/QmQ1b6cCceDRWNxti9HifsTCzmVP25Haxs1bWugm52vTqH\"]},\"lib/openzeppelin-contracts/contracts/token/ERC20/IERC20.sol\":{\"keccak256\":\"0x74ed01eb66b923d0d0cfe3be84604ac04b76482a55f9dd655e1ef4d367f95bc2\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://5282825a626cfe924e504274b864a652b0023591fa66f06a067b25b51ba9b303\",\"dweb:/ipfs/QmeCfPykghhMc81VJTrHTC7sF6CRvaA1FXVq2pJhwYp1dV\"]},\"lib/openzeppelin-contracts/contracts/token/ERC20/extensions/IERC20Metadata.sol\":{\"keccak256\":\"0xd6fa4088198f04eef10c5bce8a2f4d60554b7ec4b987f684393c01bf79b94d9f\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://f95ee0bbd4dd3ac730d066ba3e785ded4565e890dbec2fa7d3b9fe3bad9d0d6e\",\"dweb:/ipfs/QmSLr6bHkPFWT7ntj34jmwfyskpwo97T9jZUrk5sz3sdtR\"]},\"lib/openzeppelin-contracts/contracts/token/ERC20/utils/SafeERC20.sol\":{\"keccak256\":\"0x304d732678032a9781ae85c8f204c8fba3d3a5e31c02616964e75cfdc5049098\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://299ced486011781dc98f638059678323c03079fefae1482abaa2135b22fa92d0\",\"dweb:/ipfs/QmbZNbcPTBxNvwChavN2kkZZs7xHhYL7mv51KrxMhsMs3j\"]},\"lib/openzeppelin-contracts/contracts/utils/Context.sol\":{\"keccak256\":\"0x493033a8d1b176a037b2cc6a04dad01a5c157722049bbecf632ca876224dd4b2\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://6a708e8a5bdb1011c2c381c9a5cfd8a9a956d7d0a9dc1bd8bcdaf52f76ef2f12\",\"dweb:/ipfs/Qmax9WHBnVsZP46ZxEMNRQpLQnrdE4dK8LehML1Py8FowF\"]},\"lib/openzeppelin-contracts/contracts/utils/Panic.sol\":{\"keccak256\":\"0xf7fe324703a64fc51702311dc51562d5cb1497734f074e4f483bfb6717572d7a\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://c6a5ff4f9fd8649b7ee20800b7fa387d3465bd77cf20c2d1068cd5c98e1ed57a\",\"dweb:/ipfs/QmVSaVJf9FXFhdYEYeCEfjMVHrxDh5qL4CGkxdMWpQCrqG\"]},\"lib/openzeppelin-contracts/contracts/utils/Pausable.sol\":{\"keccak256\":\"0xdb484371dfbb848cb6f5d70464e9ac9b2900e4164ead76bbce4fef0b44bcc68f\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://f9d6f6f6600a2bec622f699081b58350873b5e63ce05464d17d674a290bb8a7c\",\"dweb:/ipfs/QmQKVzSQY1PM3Bid4QhgVVZyx6B4Jx7XgaQzLKHj38vJz8\"]},\"lib/openzeppelin-contracts/contracts/utils/ReentrancyGuard.sol\":{\"keccak256\":\"0xa516cbf1c7d15d3517c2d668601ce016c54395bf5171918a14e2686977465f53\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://1e1d079e8edfb58efd23a311e315a4807b01b5d1cf153f8fa2d0608b9dec3e99\",\"dweb:/ipfs/QmTBExeX2SDTkn5xbk5ssbYSx7VqRp9H4Ux1CY4uQM4b9N\"]},\"lib/openzeppelin-contracts/contracts/utils/StorageSlot.sol\":{\"keccak256\":\"0xcf74f855663ce2ae00ed8352666b7935f6cddea2932fdf2c3ecd30a9b1cd0e97\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://9f660b1f351b757dfe01438e59888f31f33ded3afcf5cb5b0d9bf9aa6f320a8b\",\"dweb:/ipfs/QmarDJ5hZEgBtCmmrVzEZWjub9769eD686jmzb2XpSU1cM\"]},\"lib/openzeppelin-contracts/contracts/utils/introspection/IERC165.sol\":{\"keccak256\":\"0x8891738ffe910f0cf2da09566928589bf5d63f4524dd734fd9cedbac3274dd5c\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://971f954442df5c2ef5b5ebf1eb245d7105d9fbacc7386ee5c796df1d45b21617\",\"dweb:/ipfs/QmadRjHbkicwqwwh61raUEapaVEtaLMcYbQZWs9gUkgj3u\"]},\"lib/openzeppelin-contracts/contracts/utils/math/Math.sol\":{\"keccak256\":\"0x59973a93b1f983f94e10529f46ca46544a9fec2b5f56fb1390bbe9e0dc79f857\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://c55ef8f0b9719790c2ae6f81d80a59ffb89f2f0abe6bc065585bd79edce058c5\",\"dweb:/ipfs/QmNNmCbX9NjPXKqHJN8R1WC2rNeZSQrPZLd6FF6AKLyH5Y\"]},\"lib/openzeppelin-contracts/contracts/utils/math/SafeCast.sol\":{\"keccak256\":\"0xc8cae21c9ae4a46e5162ff9bf5b351d6fa6a6eba72d515f3bc1bdfeda7fdf083\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://ce830ebcf28e31643caba318996db3763c36d52cd0f23798ba83c135355d45e9\",\"dweb:/ipfs/QmdGPcvptHN7UBCbUYBbRX3hiRVRFLRwno8b4uga6uFNif\"]},\"src/AuctionToken.sol\":{\"keccak256\":\"0xb95a51fbf0d9f1b9fd907333184e49bbd9ed3d3483bff1d3b2219257b99f5489\",\"urls\":[\"bzz-raw://36ea7fdd539dbfb02f2fbfc86acf86c3292cda6b122ea0c142c8215bce742876\",\"dweb:/ipfs/QmcwmYt4GcLrAiQ9f66okET6LpBYnDmQPLNWKG8meKTZ4x\"]},\"src/BondingCurve.sol\":{\"keccak256\":\"0xcecf8452b4874a79822fb9220c7214bf457e68ed07930a0d4825859c2604cd52\",\"urls\":[\"bzz-raw://bd4f77a78f63bf53544a45cd0d37e1da20a0e1aac5a893a62aca3aaeecad5101\",\"dweb:/ipfs/QmYtjpeLoTpTZuZxvr3yZRkAQ7dmtewXmRnoY63Rp5Jd9X\"]},\"src/ReservePlacement.sol\":{\"keccak256\":\"0x665f125b7cfb1dde9c8b546ff42fffd02c51f5c62a805188f6bf04c6f6239799\",\"urls\":[\"bzz-raw://7221df6b7dad1151e5135d45d50cddb0c7766d3389400c3b7648886db0ccc520\",\"dweb:/ipfs/QmXq7hjsYSKgpLYd7cws2vzL8mgDB5y1CuwyizDk7o465a\"]},\"src/TokenAuction.sol\":{\"keccak256\":\"0xe6c192450ad5cd97567edacc1287e23f22b6ba345f312727dcb52ad0bb54fbb5\",\"urls\":[\"bzz-raw://697c2fba5f2c881732e0a645f8c18da396b36c904d01b73e5381f777c33dada3\",\"dweb:/ipfs/QmWu9mXr4o1AqYgdfKjAtTiQQjuWG6Ye8iC1WKPPForRkq\"]},\"src/interfaces/IUniswapV3.sol\":{\"keccak256\":\"0x773e06f4c1ff91c0a1ee79d5fe77a3340b79625edb29773ddad1ed88769d27d0\",\"urls\":[\"bzz-raw://17946a5bd6c253000d6b0a3d5691ac163b40273fde3645534a3ed050a70053de\",\"dweb:/ipfs/QmPLHEnBjx1bbpBmwVAYqiD7KJDMvQY3jWoeWTMs81fwsm\"]},\"src/interfaces/IWETH9.sol\":{\"keccak256\":\"0x7d420d99e9b9363324ee2fa56de4b3182a463e97195377b8621ee723529a1b9c\",\"urls\":[\"bzz-raw://67011c9c2b8eda3184bf647d902b548fa31a75a0453aec9de1a86b0df8ca42e2\",\"dweb:/ipfs/QmfMG45f3nhCzWRfE2HXxoUNrcPtoopALnZhvcdHfwvaSt\"]}},\"version\":1}",
  "metadata": {
    "compiler": {
      "version": "0.8.24+commit.e11b9ed9"
    },
    "language": "Solidity",
    "output": {
      "abi": [
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "feeRecipient_",
              "type": "address"
            },
            {
              "internalType": "uint256",
              "name": "defaultFeeBps_",
              "type": "uint256"
            },
            {
              "internalType": "contract INonfungiblePositionManager",
              "name": "positionManager_",
              "type": "address"
            },
            {
              "internalType": "contract IWETH9",
              "name": "weth_",
              "type": "address"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "constructor"
        },
        {
          "inputs": [],
          "type": "error",
          "name": "EnforcedPause"
        },
        {
          "inputs": [],
          "type": "error",
          "name": "ExpectedPause"
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "owner",
              "type": "address"
            }
          ],
          "type": "error",
          "name": "OwnableInvalidOwner"
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "account",
              "type": "address"
            }
          ],
          "type": "error",
          "name": "OwnableUnauthorizedAccount"
        },
        {
          "inputs": [],
          "type": "error",
          "name": "ReentrancyGuardReentrantCall"
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "token",
              "type": "address"
            }
          ],
          "type": "error",
          "name": "SafeERC20FailedOperation"
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "totalRaised",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "totalSold",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "AuctionCompleted",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "creator",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "token",
              "type": "address",
              "indexed": false
            },
            {
              "internalType": "address",
              "name": "paymentToken",
              "type": "address",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "basePrice",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "slope",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "maxRaise",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "liquidityBps",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "string",
              "name": "metadataURI",
              "type": "string",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "AuctionCreated",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "pool",
              "type": "address",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "positionId",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "tokenLiquidity",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "paymentLiquidity",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "AuctionMigrated",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "token",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "account",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "Claimed",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "previous",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "current",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "DefaultFeeBpsUpdated",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "previous",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "current",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "DefaultLpFeeShareBpsUpdated",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "HeldTokensUpdated",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "paymentToken",
              "type": "address",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "maxSupply",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "basePrice",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "slope",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "maxRaise",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "liquidityBps",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "LaunchPresetUpdated",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "creatorTokenFees",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "creatorPaymentFees",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "protocolTokenFees",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "protocolPaymentFees",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "LpFeesCollected",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "previousOwner",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "newOwner",
              "type": "address",
              "indexed": true
            }
          ],
          "type": "event",
          "name": "OwnershipTransferStarted",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "previousOwner",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "newOwner",
              "type": "address",
              "indexed": true
            }
          ],
          "type": "event",
          "name": "OwnershipTransferred",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "account",
              "type": "address",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "Paused",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "token",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "bool",
              "name": "allowed",
              "type": "bool",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "PaymentTokenAllowedUpdated",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "creator",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "ProceedsWithdrawn",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "previous",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "current",
              "type": "address",
              "indexed": true
            }
          ],
          "type": "event",
          "name": "ProtocolFeeRecipientUpdated",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "token",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "recipient",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "ProtocolFeesClaimed",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "token",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "to",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "Swept",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "buyer",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "cost",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "protocolFee",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "newTotalRaised",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "newTotalSold",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "TokensPurchased",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256",
              "indexed": true
            },
            {
              "internalType": "address",
              "name": "seller",
              "type": "address",
              "indexed": true
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "proceeds",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "protocolFee",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "newTotalRaised",
              "type": "uint256",
              "indexed": false
            },
            {
              "internalType": "uint256",
              "name": "newTotalSold",
              "type": "uint256",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "TokensSold",
          "anonymous": false
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "account",
              "type": "address",
              "indexed": false
            }
          ],
          "type": "event",
          "name": "Unpaused",
          "anonymous": false
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "MAX_FEE_BPS",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "MAX_LP_FEE_SHARE_BPS",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "MIN_LIQUIDITY_BPS",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "POOL_FEE",
          "outputs": [
            {
              "internalType": "uint24",
              "name": "",
              "type": "uint24"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "acceptOwnership"
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "auctionCount",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "auctions",
          "outputs": [
            {
              "internalType": "struct TokenAuction.AuctionConfig",
              "name": "config",
              "type": "tuple",
              "components": [
                {
                  "internalType": "contract AuctionToken",
                  "name": "token",
                  "type": "address"
                },
                {
                  "internalType": "contract IERC20",
                  "name": "paymentToken",
                  "type": "address"
                },
                {
                  "internalType": "uint256",
                  "name": "basePrice",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "slope",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "maxRaise",
                  "type": "uint256"
                },
                {
                  "internalType": "address",
                  "name": "creator",
                  "type": "address"
                },
                {
                  "internalType": "uint256",
                  "name": "protocolFeeBps",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "liquidityBps",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "lpFeeShareBps",
                  "type": "uint256"
                }
              ]
            },
            {
              "internalType": "enum TokenAuction.AuctionState",
              "name": "state",
              "type": "uint8"
            },
            {
              "internalType": "uint256",
              "name": "totalRaised",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "totalSold",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "maxCost",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "buyTokens"
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256"
            }
          ],
          "stateMutability": "payable",
          "type": "function",
          "name": "buyTokensWithETH"
        },
        {
          "inputs": [
            {
              "internalType": "contract IERC20",
              "name": "token",
              "type": "address"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "claim",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "contract IERC20",
              "name": "token",
              "type": "address"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "claimProtocolFees",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            },
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "claimable",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "collectFees",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "tokenFees",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "paymentFees",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "struct TokenAuction.AuctionParams",
              "name": "p",
              "type": "tuple",
              "components": [
                {
                  "internalType": "string",
                  "name": "name",
                  "type": "string"
                },
                {
                  "internalType": "string",
                  "name": "symbol",
                  "type": "string"
                },
                {
                  "internalType": "string",
                  "name": "metadataURI",
                  "type": "string"
                },
                {
                  "internalType": "uint256",
                  "name": "maxSupply",
                  "type": "uint256"
                },
                {
                  "internalType": "address",
                  "name": "paymentToken",
                  "type": "address"
                },
                {
                  "internalType": "uint256",
                  "name": "basePrice",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "slope",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "maxRaise",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "liquidityBps",
                  "type": "uint256"
                }
              ]
            },
            {
              "internalType": "uint256",
              "name": "expectedTerms",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "createAuction",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "custodied",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "defaultFeeBps",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "defaultLpFeeShareBps",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "getBuyCost",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "cost",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "fee",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "getSpotPrice",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "heldTokens",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "string",
              "name": "name",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "symbol",
              "type": "string"
            },
            {
              "internalType": "string",
              "name": "metadataURI",
              "type": "string"
            },
            {
              "internalType": "address",
              "name": "paymentToken",
              "type": "address"
            },
            {
              "internalType": "uint256",
              "name": "expectedTerms",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "launch",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "launchPresets",
          "outputs": [
            {
              "internalType": "address",
              "name": "paymentToken",
              "type": "address"
            },
            {
              "internalType": "uint256",
              "name": "maxSupply",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "basePrice",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "slope",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "maxRaise",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "liquidityBps",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "migrate"
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "owner",
          "outputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "pause"
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "paused",
          "outputs": [
            {
              "internalType": "bool",
              "name": "",
              "type": "bool"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "paymentTokenAllowed",
          "outputs": [
            {
              "internalType": "bool",
              "name": "",
              "type": "bool"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "pendingOwner",
          "outputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "placeHeldTokens"
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "poolOf",
          "outputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "positionId",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "positionManager",
          "outputs": [
            {
              "internalType": "contract INonfungiblePositionManager",
              "name": "",
              "type": "address"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "proceedsWithdrawn",
          "outputs": [
            {
              "internalType": "bool",
              "name": "",
              "type": "bool"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "protocolFeeRecipient",
          "outputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "protocolFees",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "pure",
          "type": "function",
          "name": "renounceOwnership"
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "minProceeds",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "sellTokens"
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "amount",
              "type": "uint256"
            },
            {
              "internalType": "uint256",
              "name": "minProceeds",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "sellTokensForETH"
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "feeBps",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "setDefaultFeeBps"
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "shareBps",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "setDefaultLpFeeShareBps"
        },
        {
          "inputs": [
            {
              "internalType": "struct TokenAuction.LaunchPreset",
              "name": "preset",
              "type": "tuple",
              "components": [
                {
                  "internalType": "address",
                  "name": "paymentToken",
                  "type": "address"
                },
                {
                  "internalType": "uint256",
                  "name": "maxSupply",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "basePrice",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "slope",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "maxRaise",
                  "type": "uint256"
                },
                {
                  "internalType": "uint256",
                  "name": "liquidityBps",
                  "type": "uint256"
                }
              ]
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "setLaunchPreset"
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "token",
              "type": "address"
            },
            {
              "internalType": "bool",
              "name": "allowed",
              "type": "bool"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "setPaymentTokenAllowed"
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "recipient",
              "type": "address"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "setProtocolFeeRecipient"
        },
        {
          "inputs": [
            {
              "internalType": "contract IERC20",
              "name": "token",
              "type": "address"
            },
            {
              "internalType": "address",
              "name": "to",
              "type": "address"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "sweep"
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "termsVersion",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "address",
              "name": "newOwner",
              "type": "address"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "transferOwnership"
        },
        {
          "inputs": [
            {
              "internalType": "int256",
              "name": "amount0Delta",
              "type": "int256"
            },
            {
              "internalType": "int256",
              "name": "amount1Delta",
              "type": "int256"
            },
            {
              "internalType": "bytes",
              "name": "data",
              "type": "bytes"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "uniswapV3SwapCallback"
        },
        {
          "inputs": [],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "unpause"
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            },
            {
              "internalType": "address",
              "name": "",
              "type": "address"
            }
          ],
          "stateMutability": "view",
          "type": "function",
          "name": "userPurchases",
          "outputs": [
            {
              "internalType": "uint256",
              "name": "",
              "type": "uint256"
            }
          ]
        },
        {
          "inputs": [],
          "stateMutability": "view",
          "type": "function",
          "name": "weth",
          "outputs": [
            {
              "internalType": "contract IWETH9",
              "name": "",
              "type": "address"
            }
          ]
        },
        {
          "inputs": [
            {
              "internalType": "uint256",
              "name": "auctionId",
              "type": "uint256"
            }
          ],
          "stateMutability": "nonpayable",
          "type": "function",
          "name": "withdrawProceeds"
        },
        {
          "inputs": [],
          "stateMutability": "payable",
          "type": "receive"
        }
      ],
      "devdoc": {
        "kind": "dev",
        "methods": {
          "acceptOwnership()": {
            "details": "The new owner accepts the ownership transfer."
          },
          "buyTokens(uint256,uint256,uint256)": {
            "details": "A purchase that would overshoot `maxRaise` is filled with what the        remaining budget buys and closes the auction, so the buyer may        receive less than `amount`; `TokensPurchased` reports the actual        amount.",
            "params": {
              "maxCost": "Most the buyer will pay in total (cost + protocol fee), in        payment-token units. The price rises with every purchase, so a        quote can be stale by the time a transaction lands; this bound        makes the buy revert instead of filling at a worse price."
            }
          },
          "createAuction((string,string,string,uint256,address,uint256,uint256,uint256,uint256),uint256)": {
            "params": {
              "expectedTerms": "The `termsVersion` the creator saw the fees at."
            }
          },
          "launch(string,string,string,address,uint256)": {
            "params": {
              "expectedTerms": "The `termsVersion` the creator saw the preset and        fees at."
            }
          },
          "migrate(uint256)": {
            "details": "Opens (or raises) the pool at the auction's final price and         adds the reserved share of the raise plus newly minted tokens,         keeping the position NFT forever. If Uniswap refuses the         position the whole migration reverts: nothing about it can be         paid out instead, or refusing it would be worth forcing."
          },
          "owner()": {
            "details": "Returns the address of the current owner."
          },
          "paused()": {
            "details": "Returns true if the contract is paused, and false otherwise."
          },
          "pendingOwner()": {
            "details": "Returns the address of the pending owner."
          },
          "sellTokens(uint256,uint256,uint256)": {
            "params": {
              "minProceeds": "Least the seller will accept after the fee. Like        `maxCost` on purchases, it protects against the price moving        between quote and transaction."
            }
          },
          "transferOwnership(address)": {
            "details": "Starts the ownership transfer of the contract to a new account. Replaces the pending transfer if there is one. Can only be called by the current owner. Setting `newOwner` to the zero address is allowed; this can be used to cancel an initiated ownership transfer."
          },
          "withdrawProceeds(uint256)": {
            "details": "Callable once, by the creator, once the auction has completed,      before or after migration. Pays the part of the raise not reserved      for liquidity. Protocol fees are charged on top of the raise and      accrue to `protocolFees`, so none of them are in `totalRaised`."
          }
        },
        "version": 1
      },
      "userdoc": {
        "kind": "user",
        "methods": {
          "MAX_FEE_BPS()": {
            "notice": "Upper bound on the protocol fee, so the owner can never set a         fee that confiscates a meaningful share of a purchase."
          },
          "MAX_LP_FEE_SHARE_BPS()": {
            "notice": "Upper bound on the protocol's share of trading fees, so a         creator always keeps at least half."
          },
          "MIN_LIQUIDITY_BPS()": {
            "notice": "Smallest share of the raise a creator may commit to the         Uniswap pool. What isn't committed is paid to the creator, who         can graduate their own auction with a flash loan as soon as         buyers have paid in enough of the goal, take that payout and         sell. The larger it is, the less demand that takes and the less         the pool leaves for everyone else."
          },
          "POOL_FEE()": {
            "notice": "Pool fee tier for migrated liquidity: 1%, the usual tier for         newly launched, volatile tokens."
          },
          "buyTokens(uint256,uint256,uint256)": {
            "notice": "Buy `amount` tokens (in token wei) from an auction that hasn't         graduated yet."
          },
          "buyTokensWithETH(uint256,uint256)": {
            "notice": "`buyTokens` for an auction priced in WETH, paid in plain ETH.         The ETH sent is the most the buyer will pay (`maxCost`); what         the purchase doesn't use is refunded."
          },
          "claim(address)": {
            "notice": "Withdraw everything credited to you in `token`."
          },
          "claimProtocolFees(address)": {
            "notice": "Send the protocol's unclaimed fees in `token` to the fee         recipient. Anyone may trigger it."
          },
          "claimable(address,address)": {
            "notice": "Payouts credited to an account and not yet claimed, by token         then account: a creator's share of pool fees."
          },
          "collectFees(uint256)": {
            "notice": "Collect the migrated pool's trading fees: the protocol's share         is added to `protocolFees` and the rest is credited to the         creator to `claim`. Anyone may trigger it."
          },
          "createAuction((string,string,string,uint256,address,uint256,uint256,uint256,uint256),uint256)": {
            "notice": "Launch a token with custom curve parameters. Trading starts         immediately; the token graduates to Uniswap once `maxRaise` is         raised."
          },
          "custodied(address)": {
            "notice": "Tokens this contract owes, per token: raises not yet withdrawn,         payouts not yet claimed and protocol fees not yet claimed.         Anything held above this is excess (e.g. tokens sent here         directly) and can be recovered with `sweep`."
          },
          "getSpotPrice(uint256)": {
            "notice": "Price of the next whole token, in payment units \u00d7 1e18."
          },
          "heldTokens(uint256)": {
            "notice": "Reserve tokens waiting for their pool, opened above the auction         price, to trade back to it. Counted in `custodied`, and can only         leave into a locked position, with `placeHeldTokens`."
          },
          "launch(string,string,string,address,uint256)": {
            "notice": "One-click launch: name, symbol, metadata and the payment token         from the creator, everything else from the protocol's standard         preset for that token."
          },
          "launchPresets(address)": {
            "notice": "Parameters for one-click launches, per payment token. A token's         preset is unset (zero payment token) until the owner configures it."
          },
          "migrate(uint256)": {
            "notice": "Move a completed auction's liquidity into Uniswap v3 and unlock         its token. Anyone may call it, so a creator can never hold the         token hostage by not migrating."
          },
          "pause()": {
            "notice": "Emergency stop for new money: blocks launches and curve buys.         Every way out keeps working while paused (selling back to the         curve, migration, withdrawals, fee collection and claims), so         pausing can never trap a holder's or creator's funds."
          },
          "paymentTokenAllowed(address)": {
            "notice": "Payment tokens new auctions may be priced in. A token the         creator controls could block transfers and strand buyers, so         only tokens the owner has approved can be used."
          },
          "placeHeldTokens(uint256)": {
            "notice": "Add a migrated auction's held tokens to its pool, from the         auction price up, and lock them there. Anyone may call it once         the pool has traded back to that price, which holders' sales         do. Until then it reverts and can be retried. The rounding dust         Uniswap doesn't take can't be burned, as the token's ownership         is renounced by now: it stays here, unowed and sweepable."
          },
          "positionId(uint256)": {
            "notice": "The Uniswap position NFT holding each auction's liquidity. This         contract keeps it forever, so the liquidity is permanently locked.         If the pool was opened above the auction price, it holds only         the payment and a second position holds the tokens, at once or         after `placeHeldTokens`."
          },
          "protocolFees(address)": {
            "notice": "Protocol fees earned and not yet claimed, per token.         `claimProtocolFees` pays them to the current fee recipient."
          },
          "renounceOwnership()": {
            "notice": "Always reverts. Without an owner no one could pause, sweep or         redirect fees again, and one mistaken call would do it.         Ownership can still be handed over with `transferOwnership`."
          },
          "sellTokens(uint256,uint256,uint256)": {
            "notice": "Sell `amount` tokens (in token wei) back to the curve of an         auction that hasn't graduated yet. The tokens are burned and the         seller is paid from the raise, at the curve price minus the         protocol fee."
          },
          "sellTokensForETH(uint256,uint256,uint256)": {
            "notice": "`sellTokens` for an auction priced in WETH, paid out in plain ETH."
          },
          "setDefaultFeeBps(uint256)": {
            "notice": "Change the fee for auctions created from now on. Existing         auctions keep the fee they were created with, so a creator's         terms can never change mid-sale."
          },
          "setDefaultLpFeeShareBps(uint256)": {
            "notice": "Change the protocol's share of trading fees for auctions created         from now on. Existing auctions keep the share they were created         with."
          },
          "setLaunchPreset((address,uint256,uint256,uint256,uint256,uint256))": {
            "notice": "Set the parameters `launch` uses for `preset.paymentToken`.         Applies to launches from now on; existing auctions are         unaffected. Disallowing the token stops its launches."
          },
          "setPaymentTokenAllowed(address,bool)": {
            "notice": "Allow or disallow a payment token for new auctions. Auctions         already priced in a token carry on if it is disallowed."
          },
          "setProtocolFeeRecipient(address)": {
            "notice": "Change where protocol fees are sent, including fees earned but         not yet claimed."
          },
          "sweep(address,address)": {
            "notice": "Recover tokens held above what is owed, such as tokens         transferred to this contract directly. Unwithdrawn raises,         unclaimed payouts and unclaimed fees can never be swept."
          },
          "termsVersion()": {
            "notice": "Counts changes to what new auctions are created with: the two         default fees and the launch presets. A launch names the version         its creator saw, so a change landing first makes it revert         rather than apply to it. Read it before the terms themselves:         then a change in between is caught as well."
          },
          "weth()": {
            "notice": "Wrapped ether. Auctions priced in it can also be bought and         sold with plain ETH, which is wrapped and unwrapped here. Zero         disables the ETH entry points."
          },
          "withdrawProceeds(uint256)": {
            "notice": "Transfer an auction's raised payment tokens to its creator."
          }
        },
        "version": 1
      }
    },
    "settings": {
      "remappings": [
        "@openzeppelin/contracts/=lib/openzeppelin-contracts/contracts/",
        "erc4626-tests/=lib/openzeppelin-contracts/lib/erc4626-tests/",
        "forge-std/=lib/forge-std/src/",
        "halmos-cheatcodes/=lib/openzeppelin-contracts/lib/halmos-cheatcodes/src/",
        "openzeppelin-contracts/=lib/openzeppelin-contracts/"
      ],
      "optimizer": {
        "enabled": true,
        "runs": 200
      },
      "metadata": {
        "bytecodeHash": "ipfs"
      },
      "compilationTarget": {
        "src/TokenAuction.sol": "TokenAuction"
      },
      "evmVersion": "cancun",
      "libraries": {}
    },
    "sources": {
      "lib/openzeppelin-contracts/contracts/access/Ownable.sol": {
        "keccak256": "0xff6d0bb2e285473e5311d9d3caacb525ae3538a80758c10649a4d61029b017bb",
        "urls": [
          "bzz-raw://8ed324d3920bb545059d66ab97d43e43ee85fd3bd52e03e401f020afb0b120f6",
          "dweb:/ipfs/QmfEckWLmZkDDcoWrkEvMWhms66xwTLff9DDhegYpvHo1a"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/access/Ownable2Step.sol": {
        "keccak256": "0xdcad8898fda432696597752e8ec361b87d85c82cb258115427af006dacf7128c",
        "urls": [
          "bzz-raw://e2c9d517f0c136d54bd00cd57959d25681d4d6273f5bbbc263afe228303772f0",
          "dweb:/ipfs/QmReNFjXBiufByiAAzfSQ2SM5r3qeUErn46BmN3yVRvrek"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/interfaces/IERC1363.sol": {
        "keccak256": "0xd5ea07362ab630a6a3dee4285a74cf2377044ca2e4be472755ad64d7c5d4b69d",
        "urls": [
          "bzz-raw://da5e832b40fc5c3145d3781e2e5fa60ac2052c9d08af7e300dc8ab80c4343100",
          "dweb:/ipfs/QmTzf7N5ZUdh5raqtzbM11yexiUoLC9z3Ws632MCuycq1d"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/interfaces/IERC165.sol": {
        "keccak256": "0x0afcb7e740d1537b252cb2676f600465ce6938398569f09ba1b9ca240dde2dfc",
        "urls": [
          "bzz-raw://1c299900ac4ec268d4570ecef0d697a3013cd11a6eb74e295ee3fbc945056037",
          "dweb:/ipfs/Qmab9owJoxcA7vJT5XNayCMaUR1qxqj1NDzzisduwaJMcZ"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/interfaces/IERC20.sol": {
        "keccak256": "0x1a6221315ce0307746c2c4827c125d821ee796c74a676787762f4778671d4f44",
        "urls": [
          "bzz-raw://1bb2332a7ee26dd0b0de9b7fe266749f54820c99ab6a3bcb6f7e6b751d47ee2d",
          "dweb:/ipfs/QmcRWpaBeCYkhy68PR3B4AgD7asuQk7PwkWxrvJbZcikLF"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/interfaces/draft-IERC6093.sol": {
        "keccak256": "0x1b88b3fb3d85ba5496d7d5f396f83ee1fddcdd6762059ff65992655b67920998",
        "urls": [
          "bzz-raw://89393bb3212da1c0889601b9706a07b39419ddc4d2faab9eaf6e7f9152cf6a1c",
          "dweb:/ipfs/QmcCfzzxv1Bkdz1c1yF4gQCeYb6Us5BJANnzTFqawfd1HL"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/token/ERC20/ERC20.sol": {
        "keccak256": "0x669464167428061ee0f8618b73b3ee90aff8405683e7ddde8cd77dadaa1afe29",
        "urls": [
          "bzz-raw://0dda78587a7358b4fdf6b9fca0fde5a5e34930f36d5268a16028627fc0170195",
          "dweb:/ipfs/QmQ1b6cCceDRWNxti9HifsTCzmVP25Haxs1bWugm52vTqH"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/token/ERC20/IERC20.sol": {
        "keccak256": "0x74ed01eb66b923d0d0cfe3be84604ac04b76482a55f9dd655e1ef4d367f95bc2",
        "urls": [
          "bzz-raw://5282825a626cfe924e504274b864a652b0023591fa66f06a067b25b51ba9b303",
          "dweb:/ipfs/QmeCfPykghhMc81VJTrHTC7sF6CRvaA1FXVq2pJhwYp1dV"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/token/ERC20/extensions/IERC20Metadata.sol": {
        "keccak256": "0xd6fa4088198f04eef10c5bce8a2f4d60554b7ec4b987f684393c01bf79b94d9f",
        "urls": [
          "bzz-raw://f95ee0bbd4dd3ac730d066ba3e785ded4565e890dbec2fa7d3b9fe3bad9d0d6e",
          "dweb:/ipfs/QmSLr6bHkPFWT7ntj34jmwfyskpwo97T9jZUrk5sz3sdtR"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/token/ERC20/utils/SafeERC20.sol": {
        "keccak256": "0x304d732678032a9781ae85c8f204c8fba3d3a5e31c02616964e75cfdc5049098",
        "urls": [
          "bzz-raw://299ced486011781dc98f638059678323c03079fefae1482abaa2135b22fa92d0",
          "dweb:/ipfs/QmbZNbcPTBxNvwChavN2kkZZs7xHhYL7mv51KrxMhsMs3j"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/utils/Context.sol": {
        "keccak256": "0x493033a8d1b176a037b2cc6a04dad01a5c157722049bbecf632ca876224dd4b2",
        "urls": [
          "bzz-raw://6a708e8a5bdb1011c2c381c9a5cfd8a9a956d7d0a9dc1bd8bcdaf52f76ef2f12",
          "dweb:/ipfs/Qmax9WHBnVsZP46ZxEMNRQpLQnrdE4dK8LehML1Py8FowF"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/utils/Panic.sol": {
        "keccak256": "0xf7fe324703a64fc51702311dc51562d5cb1497734f074e4f483bfb6717572d7a",
        "urls": [
          "bzz-raw://c6a5ff4f9fd8649b7ee20800b7fa387d3465bd77cf20c2d1068cd5c98e1ed57a",
          "dweb:/ipfs/QmVSaVJf9FXFhdYEYeCEfjMVHrxDh5qL4CGkxdMWpQCrqG"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/utils/Pausable.sol": {
        "keccak256": "0xdb484371dfbb848cb6f5d70464e9ac9b2900e4164ead76bbce4fef0b44bcc68f",
        "urls": [
          "bzz-raw://f9d6f6f6600a2bec622f699081b58350873b5e63ce05464d17d674a290bb8a7c",
          "dweb:/ipfs/QmQKVzSQY1PM3Bid4QhgVVZyx6B4Jx7XgaQzLKHj38vJz8"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/utils/ReentrancyGuard.sol": {
        "keccak256": "0xa516cbf1c7d15d3517c2d668601ce016c54395bf5171918a14e2686977465f53",
        "urls": [
          "bzz-raw://1e1d079e8edfb58efd23a311e315a4807b01b5d1cf153f8fa2d0608b9dec3e99",
          "dweb:/ipfs/QmTBExeX2SDTkn5xbk5ssbYSx7VqRp9H4Ux1CY4uQM4b9N"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/utils/StorageSlot.sol": {
        "keccak256": "0xcf74f855663ce2ae00ed8352666b7935f6cddea2932fdf2c3ecd30a9b1cd0e97",
        "urls": [
          "bzz-raw://9f660b1f351b757dfe01438e59888f31f33ded3afcf5cb5b0d9bf9aa6f320a8b",
          "dweb:/ipfs/QmarDJ5hZEgBtCmmrVzEZWjub9769eD686jmzb2XpSU1cM"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/utils/introspection/IERC165.sol": {
        "keccak256": "0x8891738ffe910f0cf2da09566928589bf5d63f4524dd734fd9cedbac3274dd5c",
        "urls": [
          "bzz-raw://971f954442df5c2ef5b5ebf1eb245d7105d9fbacc7386ee5c796df1d45b21617",
          "dweb:/ipfs/QmadRjHbkicwqwwh61raUEapaVEtaLMcYbQZWs9gUkgj3u"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/utils/math/Math.sol": {
        "keccak256": "0x59973a93b1f983f94e10529f46ca46544a9fec2b5f56fb1390bbe9e0dc79f857",
        "urls": [
          "bzz-raw://c55ef8f0b9719790c2ae6f81d80a59ffb89f2f0abe6bc065585bd79edce058c5",
          "dweb:/ipfs/QmNNmCbX9NjPXKqHJN8R1WC2rNeZSQrPZLd6FF6AKLyH5Y"
        ],
        "license": "MIT"
      },
      "lib/openzeppelin-contracts/contracts/utils/math/SafeCast.sol": {
        "keccak256": "0xc8cae21c9ae4a46e5162ff9bf5b351d6fa6a6eba72d515f3bc1bdfeda7fdf083",
        "urls": [
          "bzz-raw://ce830ebcf28e31643caba318996db3763c36d52cd0f23798ba83c135355d45e9",
          "dweb:/ipfs/QmdGPcvptHN7UBCbUYBbRX3hiRVRFLRwno8b4uga6uFNif"
        ],
        "license": "MIT"
      },
      "src/AuctionToken.sol": {
        "keccak256": "0xb95a51fbf0d9f1b9fd907333184e49bbd9ed3d3483bff1d3b2219257b99f5489",
        "urls": [
          "bzz-raw://36ea7fdd539dbfb02f2fbfc86acf86c3292cda6b122ea0c142c8215bce742876",
          "dweb:/ipfs/QmcwmYt4GcLrAiQ9f66okET6LpBYnDmQPLNWKG8meKTZ4x"
        ],
        "license": null
      },
      "src/BondingCurve.sol": {
        "keccak256": "0xcecf8452b4874a79822fb9220c7214bf457e68ed07930a0d4825859c2604cd52",
        "urls": [
          "bzz-raw://bd4f77a78f63bf53544a45cd0d37e1da20a0e1aac5a893a62aca3aaeecad5101",
          "dweb:/ipfs/QmYtjpeLoTpTZuZxvr3yZRkAQ7dmtewXmRnoY63Rp5Jd9X"
        ],
        "license": null
      },
      "src/ReservePlacement.sol": {
        "keccak256": "0x665f125b7cfb1dde9c8b546ff42fffd02c51f5c62a805188f6bf04c6f6239799",
        "urls": [
          "bzz-raw://7221df6b7dad1151e5135d45d50cddb0c7766d3389400c3b7648886db0ccc520",
          "dweb:/ipfs/QmXq7hjsYSKgpLYd7cws2vzL8mgDB5y1CuwyizDk7o465a"
        ],
        "license": null
      },
      "src/TokenAuction.sol": {
        "keccak256": "0xe6c192450ad5cd97567edacc1287e23f22b6ba345f312727dcb52ad0bb54fbb5",
        "urls": [
          "bzz-raw://697c2fba5f2c881732e0a645f8c18da396b36c904d01b73e5381f777c33dada3",
          "dweb:/ipfs/QmWu9mXr4o1AqYgdfKjAtTiQQjuWG6Ye8iC1WKPPForRkq"
        ],
        "license": null
      },
      "src/interfaces/IUniswapV3.sol": {
        "keccak256": "0x773e06f4c1ff91c0a1ee79d5fe77a3340b79625edb29773ddad1ed88769d27d0",
        "urls": [
          "bzz-raw://17946a5bd6c253000d6b0a3d5691ac163b40273fde3645534a3ed050a70053de",
          "dweb:/ipfs/QmPLHEnBjx1bbpBmwVAYqiD7KJDMvQY3jWoeWTMs81fwsm"
        ],
        "license": null
      },
      "src/interfaces/IWETH9.sol": {
        "keccak256": "0x7d420d99e9b9363324ee2fa56de4b3182a463e97195377b8621ee723529a1b9c",
        "urls": [
          "bzz-raw://67011c9c2b8eda3184bf647d902b548fa31a75a0453aec9de1a86b0df8ca42e2",
          "dweb:/ipfs/QmfMG45f3nhCzWRfE2HXxoUNrcPtoopALnZhvcdHfwvaSt"
        ],
        "license": null
      }
    },
    "version": 1
  },
  "id": 45
} as const;
