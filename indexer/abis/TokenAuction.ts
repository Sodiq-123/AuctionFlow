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
      "stateMutability": "nonpayable"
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
    "object": "0x60c060405234801562000010575f80fd5b506040516200600338038062006003833981016040819052620000339162000233565b60017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f005533806200007e57604051631e4fbdf760e01b81525f60048201526024015b60405180910390fd5b6200008981620001b1565b506001600160a01b038416620000d75760405162461bcd60e51b815260206004820152601260248201527116995c9bc8199959481c9958da5c1a595b9d60721b604482015260640162000075565b6001600160a01b0382166200012f5760405162461bcd60e51b815260206004820152601560248201527f5a65726f20706f736974696f6e206d616e616765720000000000000000000000604482015260640162000075565b6001600160a01b03808316608052811660a0526103e8831115620001855760405162461bcd60e51b815260206004820152600c60248201526b08ccaca40e8dede40d0d2ced60a31b604482015260640162000075565b5050600680546001600160a01b0319166001600160a01b0393909316929092179091556007556200028c565b600180546001600160a01b0319169055620001cc81620001cf565b50565b5f80546001600160a01b038381166001600160a01b0319831681178455604051919092169283917f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e09190a35050565b6001600160a01b0381168114620001cc575f80fd5b5f805f806080858703121562000247575f80fd5b845162000254816200021e565b6020860151604087015191955093506200026e816200021e565b606086015190925062000281816200021e565b939692955090935050565b60805160a051615d1d620002e65f395f818161030f01528181610532015281816116b4015281816128890152613c2a01525f81816108210152818161143101528181611b6a015281816124ea01526132e60152615d1d5ff3fe608060405260043610620002fe575f3560e01c806375f0c2f0116200018e578063bcae25a411620000ea578063e30c3978116200009e578063f2fde38b1162000076578063f2fde38b1462000b7e578063fa461e331462000ba2578063fdd82d111462000bc6578063fdfae4861462000bea575f80fd5b8063e30c39781462000b01578063e521cb921462000b20578063efc20dad1462000b44575f80fd5b8063bcae25a41462000a1a578063d4570c1c1462000a31578063d55be8c61462000a6b578063d9f1aed91462000a82578063dcf844a71462000aa6578063dd1b9c4a1462000ad5575f80fd5b80638da5cb5b11620001425780638da5cb5b146200093d578063a4ce25a7146200095b578063ac813916146200097f578063b17acdcd14620009a3578063b6f9ab4b14620009c7578063b8dc491b14620009f6575f80fd5b806375f0c2f014620007f7578063791b98bc146200080e57806379ba5097146200084357806383966021146200085a5780638456cb5914620008925780638663efa414620008a9575f80fd5b80634373a286116200025a5780635c975abb116200020e578063683931b411620001e6578063683931b4146200077457806369ce6d471462000798578063709ef23114620007bc578063715018a614620007e0575f80fd5b80635c975abb146200070f5780635e0a4acd146200072f57806364df049e1462000753575f80fd5b80634373a286146200056d578063454b0608146200059157806348f719e514620005b557806354147e9e14620005e7578063571a26a014620006165780635c471ad514620006e0575f80fd5b80632833609811620002b25780632833609814620004925780632ad7157314620004b65780633edb917d14620004cd5780633ef068d214620004e45780633f4ba83a14620005085780633fc8cef3146200051f575f80fd5b806306d49f92146200037f57806309e0625914620003c65780630fda366d14620003ea578063121a257f146200041d5780631ae9898f14620004575780631e83409a146200046e575f80fd5b366200037b57336001600160a01b037f00000000000000000000000000000000000000000000000000000000000000001614620003795760405162461bcd60e51b81526020600482015260146024820152730aae6ca40c4eaf2a8ded6cadce6aed2e8d08aa8960631b60448201526064015b60405180910390fd5b005b5f80fd5b3480156200038b575f80fd5b50620003b16200039d36600462004381565b600b6020525f908152604090205460ff1681565b60405190151581526020015b60405180910390f35b348015620003d2575f80fd5b5062000379620003e43660046200439f565b62000c01565b348015620003f6575f80fd5b506200040e620004083660046200439f565b62000c91565b604051908152602001620003bd565b34801562000429575f80fd5b50620004416200043b366004620043b7565b62000cc2565b60408051928352602083019190915201620003bd565b6200037962000468366004620043b7565b62000d1e565b3480156200047a575f80fd5b506200040e6200048c36600462004381565b62000d4f565b3480156200049e575f80fd5b5062000379620004b0366004620043e6565b62000de0565b348015620004c2575f80fd5b506200040e60025481565b348015620004d9575f80fd5b506200040e600c5481565b348015620004f0575f80fd5b50620003796200050236600462004422565b62000e95565b34801562000514575f80fd5b506200037962001050565b3480156200052b575f80fd5b50620005547f000000000000000000000000000000000000000000000000000000000000000081565b6040516001600160a01b039091168152602001620003bd565b34801562000579575f80fd5b50620003796200058b3660046200439f565b62001066565b3480156200059d575f80fd5b5062000379620005af3660046200439f565b620010f4565b348015620005c1575f80fd5b50620003b1620005d33660046200439f565b60056020525f908152604090205460ff1681565b348015620005f3575f80fd5b506200040e620006053660046200439f565b600d6020525f908152604090205481565b34801562000622575f80fd5b50620006ce620006343660046200439f565b600360208181525f92835260409283902083516101208101855281546001600160a01b03908116825260018301548116938201939093526002820154948101949094529182015460608401526004820154608084015260058201541660a0830152600681015460c0830152600781015460e083015260088101546101008301526009810154600a820154600b9092015460ff909116919084565b604051620003bd94939291906200446e565b348015620006ec575f80fd5b506200040e620006fe36600462004381565b60086020525f908152604090205481565b3480156200071b575f80fd5b50600154600160a01b900460ff16620003b1565b3480156200073b575f80fd5b50620003796200074d3660046200451b565b62001681565b3480156200075f575f80fd5b5060065462000554906001600160a01b031681565b34801562000780575f80fd5b506200040e6200079236600462004545565b62001732565b348015620007a4575f80fd5b506200040e620007b636600462004381565b62001758565b348015620007c8575f80fd5b5062000379620007da3660046200451b565b620017d8565b348015620007ec575f80fd5b506200037962001819565b34801562000803575f80fd5b506200040e6107d081565b3480156200081a575f80fd5b50620005547f000000000000000000000000000000000000000000000000000000000000000081565b3480156200084f575f80fd5b50620003796200182e565b34801562000866575f80fd5b5062000554620008783660046200439f565b600e6020525f90815260409020546001600160a01b031681565b3480156200089e575f80fd5b506200037962001873565b348015620008b5575f80fd5b5062000905620008c736600462004381565b60126020525f90815260409020805460018201546002830154600384015460048501546005909501546001600160a01b039094169492939192909186565b604080516001600160a01b0390971687526020870195909552938501929092526060840152608083015260a082015260c001620003bd565b34801562000949575f80fd5b505f546001600160a01b031662000554565b34801562000967575f80fd5b5062000379620009793660046200451b565b62001887565b3480156200098b575f80fd5b506200040e6200099d366004620045c8565b620018b3565b348015620009af575f80fd5b5062000441620009c13660046200439f565b62001a78565b348015620009d3575f80fd5b506200040e620009e53660046200439f565b60106020525f908152604090205481565b34801562000a02575f80fd5b506200037962000a143660046200467a565b62001ddb565b34801562000a26575f80fd5b506200040e60075481565b34801562000a3d575f80fd5b506200040e62000a4f3660046200467a565b600a60209081525f928352604080842090915290825290205481565b34801562000a77575f80fd5b506200040e6103e881565b34801562000a8e575f80fd5b506200037962000aa03660046200439f565b62001f82565b34801562000ab2575f80fd5b506200040e62000ac436600462004381565b60096020525f908152604090205481565b34801562000ae1575f80fd5b5062000aec61271081565b60405162ffffff9091168152602001620003bd565b34801562000b0d575f80fd5b506001546001600160a01b031662000554565b34801562000b2c575f80fd5b506200037962000b3e36600462004381565b620021ea565b34801562000b50575f80fd5b506200040e62000b62366004620046ab565b600460209081525f928352604080842090915290825290205481565b34801562000b8a575f80fd5b506200037962000b9c36600462004381565b6200229c565b34801562000bae575f80fd5b506200037962000bc0366004620046d1565b6200230f565b34801562000bd2575f80fd5b506200037962000be43660046200439f565b620023d4565b34801562000bf6575f80fd5b506200040e61138881565b62000c0b620025b3565b61138881111562000c505760405162461bcd60e51b815260206004820152600e60248201526d0a6d0c2e4ca40e8dede40d0d2ced60931b604482015260640162000370565b600c5460408051918252602082018390527fafd7016dba95bc0c303b0838ae8e4829497ed18cc6a0ed00eec5fc7c50148e17910160405180910390a1600c55565b5f8181526003602081905260408220600b810154600282015492820154919262000cbb92620025e1565b9392505050565b5f8281526003602081905260408220600b810154600282015492820154849362000cf092918791906200260b565b60068201549093506127109062000d08908562004738565b62000d14919062004766565b9150509250929050565b62000d28620026a4565b62000d32620026d4565b62000d41828234600162002700565b62000d4b62002a4d565b5050565b5f62000d5a620026a4565b506001600160a01b0381165f908152600a602090815260408083203380855292528220805492905562000d909083908362002a73565b60405181815233906001600160a01b038416907ff7a40077ff7a04c7e61f6f26fb13774259ddf1b6bce9ecf26a8276cdd3992683906020015b60405180910390a362000ddb62002a4d565b919050565b62000dea620025b3565b6001600160a01b03821662000e375760405162461bcd60e51b81526020600482015260126024820152712d32b937903830bcb6b2b73a103a37b5b2b760711b604482015260640162000370565b6001600160a01b0382165f818152600b6020908152604091829020805460ff191685151590811790915591519182527f359d3f0085554124a1c9fc8f53602b98df473a1d955d73500399fb2ef8b8cf18910160405180910390a25050565b62000e9f620025b3565b5f62000eaf602083018362004381565b6001600160a01b03160362000efc5760405162461bcd60e51b81526020600482015260126024820152712d32b937903830bcb6b2b73a103a37b5b2b760711b604482015260640162000370565b600b5f62000f0e602084018462004381565b6001600160a01b0316815260208101919091526040015f205460ff1662000f745760405162461bcd60e51b815260206004820152601960248201527814185e5b595b9d081d1bdad95b881b9bdd08185b1b1bddd959603a1b604482015260640162000370565b62000f9781602001358260400135836060013584608001358560a0013562002afc565b8060125f62000faa602084018462004381565b6001600160a01b0316815260208101919091526040015f2062000fce82826200477c565b507f29f62c75478dac4ea9396c9b5e58b4e29d6f7812c6eb05ceaf5d0c776db6b576905062001001602083018362004381565b604080516001600160a01b039092168252602080850135908301528084013590820152606080840135908201526080808401359082015260a0808401359082015260c00160405180910390a150565b6200105a620025b3565b6200106462002e1c565b565b62001070620025b3565b6103e8811115620010b35760405162461bcd60e51b815260206004820152600c60248201526b08ccaca40e8dede40d0d2ced60a31b604482015260640162000370565b60075460408051918252602082018390527f3062378541f1b58e0547bfb13e7d7585153e442e477e263c6e63d4775b3072a6910160405180910390a1600755565b620010fe620026a4565b5f8181526003602052604090206002600982015460ff16600381111562001129576200112962004439565b14620011705760405162461bcd60e51b8152602060048201526015602482015274105d58dd1a5bdb881b9bdd0818dbdb5c1b195d1959605a1b604482015260640162000370565b5f6200117c8262002e73565b90505f6200119c83600b0154845f0160020154855f0160030154620025e1565b90505f620011da836064620011ba670de0b6b3a76400008062004738565b620011c790606662004738565b620011d3919062004766565b8462002e9b565b90505f620011e9858462002f55565b60098601805460ff191660031790556020808201516001600160a01b03165f908152600890915260408120805492935086929091906200122b908490620047db565b92505081905550805f01516001600160a01b031663af35c6c76040518163ffffffff1660e01b81526004015f604051808303815f87803b1580156200126e575f80fd5b505af115801562001281573d5f803e3d5ffd5b505050505f815f01516001600160a01b03166318160ddd6040518163ffffffff1660e01b8152600401602060405180830381865afa158015620012c6573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620012ec9190620047f1565b825f01516001600160a01b031663d5abeb016040518163ffffffff1660e01b8152600401602060405180830381865afa1580156200132c573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620013529190620047f1565b6200135e9190620047db565b9050808311156200136d578092505b5f851180156200137c57505f83115b156200161b5781516040516340c10f1960e01b8152306004820152602481018590526001600160a01b03909116906340c10f19906044015f604051808303815f87803b158015620013cb575f80fd5b505af1158015620013de573d5f803e3d5ffd5b505050505f80620013ef8462003023565b60608601516040516309f56ab160e11b81526001600160a01b0380851660048301528084166024830152612710604483015291821660648201529294509092507f000000000000000000000000000000000000000000000000000000000000000016906313ead562906084016020604051808303815f875af115801562001478573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200149e919062004809565b6001600160a01b03166080850152620014b884886200304d565b620014c68985878a620032c6565b5f0362001546575f89815260106020908152604080832088905586516001600160a01b031683526008909152812080548792906200150690849062004827565b909155505060405185815289907fcdb1d21eb5d0afc5770944e2d8725e4e6ff509b828458d1da18c29eda621ad5b9060200160405180910390a262001618565b83516040516370a0823160e01b81523060048201525f916001600160a01b0316906370a0823190602401602060405180830381865afa1580156200158c573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620015b29190620047f1565b9050801562001616578451604051630852cd8d60e31b8152600481018390526001600160a01b03909116906342966c68906024015f604051808303815f87803b158015620015fe575f80fd5b505af115801562001611573d5f803e3d5ffd5b505050505b505b50505b815f01516001600160a01b031663715018a66040518163ffffffff1660e01b81526004015f604051808303815f87803b15801562001657575f80fd5b505af11580156200166a573d5f803e3d5ffd5b505050505050505050506200167e62002a4d565b50565b6200168b620026a4565b5f6200169b848484600162003455565b604051632e1a7d4d60e01b8152600481018290529092507f00000000000000000000000000000000000000000000000000000000000000006001600160a01b03169150632e1a7d4d906024015f604051808303815f87803b158015620016ff575f80fd5b505af115801562001712573d5f803e3d5ffd5b50505050620017223382620036fc565b506200172d62002a4d565b505050565b5f6200173d620026d4565b620017526200174c836200490f565b620037a1565b92915050565b5f62001763620026a4565b506001600160a01b038082165f9081526009602052604081208054919055600654909162001795918491168362002a73565b6006546040518281526001600160a01b03918216918416907f4f8a50ec1fe3d316970fdadd1f94e0b822f92d31e2bac3c9dc2c6c287de071079060200162000dc9565b620017e2620026a4565b5f80620017f28585855f62003455565b90925090506200180d6001600160a01b03831633836200398d565b50506200172d62002a4d565b62001823620025b3565b620010645f620039c6565b60015433906001600160a01b03168114620018685760405163118cdaa760e01b81526001600160a01b038216600482015260240162000370565b6200167e81620039c6565b6200187d620025b3565b62001064620039e1565b62001891620026a4565b6200189b620026d4565b620018a98383835f62002700565b6200172d62002a4d565b5f620018be620026d4565b6001600160a01b038083165f90815260126020908152604091829020825160c0810184528154909416808552600182015492850192909252600281015492840192909252600382015460608401526004820154608084015260059091015460a0830152620019625760405162461bcd60e51b815260206004820152601060248201526f139bc81b185d5b98da081c1c995cd95d60821b604482015260640162000370565b604080516101406020601f8c01819004028201810190925261012081018a815262001a6b928291908d908d90819085018382808284375f92019190915250505090825250604080516020601f8c018190048102820181019092528a815291810191908b908b90819084018382808284375f92019190915250505090825250604080516020601f8a01819004810282018101909252888152918101919089908990819084018382808284375f920191909152505050908252506020848101519082015283516001600160a01b031660408083019190915284015160608083019190915284015160808083019190915284015160a08083019190915284015160c090910152620037a1565b9998505050505050505050565b5f8062001a84620026a4565b5f83815260036020819052604090912090600982015460ff16600381111562001ab15762001ab162004439565b14801562001acb57505f848152600d602052604090205415155b62001b075760405162461bcd60e51b815260206004820152600b60248201526a2737903837b9b4ba34b7b760a91b604482015260640162000370565b6040805180820182525f868152600d6020908152838220548352878252600f815292812054928201929092529080805b60028110801562001b60575083816002811062001b585762001b58620049f3565b602002015115155b1562001ca8575f807f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031663fc6f7865604051806080016040528089876002811062001bb75762001bb7620049f3565b60209081029190910151825230828201526fffffffffffffffffffffffffffffffff6040808401829052606093840182905280516001600160e01b031960e088901b16815285516004820152928501516001600160a01b03166024840152840151811660448301529290910151909116606482015260840160408051808303815f875af115801562001c4b573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001c71919062004a07565b909250905062001c82828662004827565b945062001c90818562004827565b935050508062001ca09062004a2a565b905062001b37565b50600184015484546001600160a01b039182169116108062001ccc57818362001ccf565b82825b600887015491985096505f906127109062001ceb908a62004738565b62001cf7919062004766565b90505f612710875f01600801548962001d11919062004738565b62001d1d919062004766565b8754600589015491925062001d41916001600160a01b039182169116848c62003a27565b6001870154600588015462001d65916001600160a01b039081169116838b62003a27565b897f8dcde09e464f5c324d7cbf62dbc0c647b8ad9242592ae364153f2549f4898d0462001d93848c620047db565b62001d9f848c620047db565b60408051928352602083019190915281018590526060810184905260800160405180910390a25050505050505062001dd662002a4d565b915091565b62001de5620026a4565b62001def620025b3565b6001600160a01b03811662001e385760405162461bcd60e51b815260206004820152600e60248201526d16995c9bc81c9958da5c1a595b9d60921b604482015260640162000370565b6040516370a0823160e01b81523060048201525f906001600160a01b038416906370a0823190602401602060405180830381865afa15801562001e7d573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001ea39190620047f1565b6001600160a01b0384165f9081526008602052604090205490915080821162001f025760405162461bcd60e51b815260206004820152601060248201526f04e6f7468696e6720746f2073776565760841b604482015260640162000370565b5f62001f0f8284620047db565b905062001f276001600160a01b03861685836200398d565b836001600160a01b0316856001600160a01b03167f7b09c29f9106defeccc9ac3b823f3aad0b470d120e5df7aed033b5c43a4bf7188360405162001f6d91815260200190565b60405180910390a350505062000d4b62002a4d565b62001f8c620026a4565b5f81815260036020526040902060058101546001600160a01b0316331462001fe55760405162461bcd60e51b815260206004820152600b60248201526a2737ba1031b932b0ba37b960a91b604482015260640162000370565b6002600982015460ff16600381111562002003576200200362004439565b14806200202b57506003600982015460ff16600381111562002029576200202962004439565b145b620020715760405162461bcd60e51b8152602060048201526015602482015274105d58dd1a5bdb881b9bdd0818dbdb5c1b195d1959605a1b604482015260640162000370565b5f8281526005602052604090205460ff1615620020c55760405162461bcd60e51b815260206004820152601160248201527020b63932b0b23c903bb4ba34323930bbb760791b604482015260640162000370565b5f620020d18262002e73565b82600a0154620020e29190620047db565b90505f81116200212b5760405162461bcd60e51b81526020600482015260136024820152724e6f7468696e6720746f20776974686472617760681b604482015260640162000370565b5f838152600560209081526040808320805460ff191660019081179091558501546001600160a01b0316835260089091528120805483929062002170908490620047db565b90915550506005820154600183015462002198916001600160a01b039182169116836200398d565b60058201546040518281526001600160a01b039091169084907f579e0e2d0cfdb23711bb6034ac9f2ba41e8965a8e24589d1c3cf5604868661fc9060200160405180910390a350506200167e62002a4d565b620021f4620025b3565b6001600160a01b038116620022415760405162461bcd60e51b815260206004820152601260248201527116995c9bc8199959481c9958da5c1a595b9d60721b604482015260640162000370565b6006546040516001600160a01b038084169216907fd3890fc76afcfc31cba1dcf2c27b50e2541e4d75039c981855b5b5e03682aea0905f90a3600680546001600160a01b0319166001600160a01b0392909216919091179055565b620022a6620025b3565b600180546001600160a01b0383166001600160a01b03199091168117909155620022d75f546001600160a01b031690565b6001600160a01b03167f38d16b8cac22d99fc7c124b9cd0de2d3fa1faef420bfe791d8c362d765e2270060405160405180910390a350565b6011546001600160a01b0316158015906200233457506011546001600160a01b031633145b6200237a5760405162461bcd60e51b8152602060048201526015602482015274556e617574686f72697a65642063616c6c6261636b60581b604482015260640162000370565b5f806200238a838501856200467a565b915091505f861315620023ad57620023ad6001600160a01b03831633886200398d565b5f851315620023cc57620023cc6001600160a01b03821633876200398d565b505050505050565b620023de620026a4565b5f81815260106020526040902054806200242a5760405162461bcd60e51b815260206004820152600c60248201526b139bdd1a1a5b99c81a195b1960a21b604482015260640162000370565b5f8281526003602081905260408220600b810154600282015492820154919392620024649285926200245e929091620025e1565b62002f55565b5f858152600e60209081526040808320546001600160a01b0390811660808601528884526010835281842084905584511683526008909152812080549293508592909190620024b5908490620047db565b909155505060405163f84e9dcf60e01b815273__$78be89ebf948623d7b4f3f5b3f3a778bc4$__9063f84e9dcf9062002517907f0000000000000000000000000000000000000000000000000000000000000000908590889060040162004a84565b602060405180830381865af415801562002533573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620025599190620047f1565b5f858152600f602052604080822092909255905185917fcdb1d21eb5d0afc5770944e2d8725e4e6ff509b828458d1da18c29eda621ad5b916200259e91815260200190565b60405180910390a25050506200167e62002a4d565b5f546001600160a01b03163314620010645760405163118cdaa760e01b815233600482015260240162000370565b5f620025f78285670de0b6b3a764000062002e9b565b62002603908462004827565b949350505050565b5f806200262f848662002627670de0b6b3a76400008062004738565b600162003ad3565b90505f6200268b8487620026458a600262004738565b62002651919062004827565b6200265d908962004738565b670de0b6b3a764000062002672818062004738565b6200267f90600262004738565b62002627919062004738565b905062002699818362004827565b979650505050505050565b620026ae62003b29565b60027f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b600154600160a01b900460ff1615620010645760405163d93c066560e01b815260040160405180910390fd5b5f6200270e85858462003b6c565b90505f806200271e838762003c9a565b600686015492985090935091505f90612710906200273d908562004738565b62002749919062004766565b90505f62002758828562004827565b905086811115620027a05760405162461bcd60e51b815260206004820152601160248201527014db1a5c1c1859d948195e18d959591959607a1b604482015260640162000370565b8385600a015f828254620027b5919062004827565b925050819055508785600b015f828254620027d1919062004827565b90915550505f898152600460209081526040808320338452909152812080548a92906200280090849062004827565b909155505060018501546001600160a01b03165f90815260086020526040812080548392906200283290849062004827565b909155505060018501546001600160a01b03165f90815260096020526040812080548492906200286490849062004827565b90915550508215620028805760098501805460ff191660021790555b851562002918577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031663d0e30db0826040518263ffffffff1660e01b81526004015f604051808303818588803b158015620028e1575f80fd5b505af1158015620028f4573d5f803e3d5ffd5b5050505050620029123382896200290c9190620047db565b620036fc565b62002932565b600185015462002932906001600160a01b03168262003d5c565b84546040516340c10f1960e01b8152336004820152602481018a90526001600160a01b03909116906340c10f19906044015f604051808303815f87803b1580156200297b575f80fd5b505af11580156200298e573d5f803e3d5ffd5b50505050600a850154600b860154604080518b8152602081018890529081018590526060810192909252608082015233908a907fc938e879cd47aa84d5893377578d6c211ccd96f382228c42c1bb6a8eaa71a0849060a00160405180910390a3821562002a4257887fc7502df20ccf846bf5005f01564bb502b56dcec19f0e2d0575c4369cc5e3b53b86600a015487600b015460405162002a39929190918252602082015260400190565b60405180910390a25b505050505050505050565b60017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b5f811162002ab75760405162461bcd60e51b815260206004820152601060248201526f4e6f7468696e6720746f20636c61696d60801b604482015260640162000370565b6001600160a01b0383165f908152600860205260408120805483929062002ae0908490620047db565b909155506200172d90506001600160a01b03841683836200398d565b620f424084101562002b465760405162461bcd60e51b81526020600482015260126024820152714261736520707269636520746f6f206c6f7760701b604482015260640162000370565b5f821162002b885760405162461bcd60e51b815260206004820152600e60248201526d5a65726f206d617820726169736560901b604482015260640162000370565b6107d0811015801562002b9d57506127108111155b62002beb5760405162461bcd60e51b815260206004820152601760248201527f496e76616c6964206c6971756964697479207368617265000000000000000000604482015260640162000370565b6ec097ce7bc90715b34b9f1000000000851115801562002c1e5750722cd76fe086b93ce2f768a00b22a000000000008411155b801562002c3e5750722cd76fe086b93ce2f768a00b22a000000000008311155b801562002c5c5750701d6329f1c35ca4bfabb9f56100000000008211155b62002c9c5760405162461bcd60e51b815260206004820152600f60248201526e4375727665206f766572666c6f777360881b604482015260640162000370565b5f62002cac5f8487878a62003ea8565b90505f62002cbc828787620025e1565b90505f61271062002cce858762004738565b62002cda919062004766565b90505f62002d1a82606462002cf8670de0b6b3a76400008062004738565b62002d0590606662004738565b62002d11919062004766565b85600162003ad3565b90508862002d29828662004827565b111562002d795760405162461bcd60e51b815260206004820152601e60248201527f537570706c7920746f6f20736d616c6c20666f72206c69717569646974790000604482015260640162000370565b620f424062002d9c83670de0b6b3a764000062002d968762003f4f565b62002e9b565b1015801562002dce57506a084595161401484a00000062002dcb83670de0b6b3a764000062002d968c62003f4f565b11155b62002a425760405162461bcd60e51b815260206004820152601b60248201527f506f6f6c206c6971756964697479206f7574206f662072616e67650000000000604482015260640162000370565b62002e26620040c5565b6001805460ff60a01b191690557f5db9ee0a495bf2e6ff9c91a7834c1ba4fdd244a5e8aa4e537bd38aeae4b073aa335b6040516001600160a01b03909116815260200160405180910390a1565b5f612710825f016007015483600a015462002e8f919062004738565b62001752919062004766565b5f805f62002eaa8686620040f0565b91509150815f0362002ed35783818162002ec85762002ec862004752565b049250505062000cbb565b81841162002eed5762002eed60038515026011186200410c565b5f848688095f868103871696879004966002600389028118808a02820302808a02820302808a02820302808a02820302808a02820302808a02909103029181900381900460010185841190960395909502919093039390930492909217029150509392505050565b6040805160a0810182525f60608201819052608082015283546001600160a01b03908116808352600186015490911660208301819052118183018190529151631d0108e760e31b81526004810184905260248101929092529073__$78be89ebf948623d7b4f3f5b3f3a778bc4$__9063e808473890604401602060405180830381865af415801562002fe9573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200300f919062004809565b6001600160a01b0316606082015292915050565b5f8082604001516200303c576020830151835162003044565b825160208401515b91509150915091565b5f826080015190505f816001600160a01b0316633850c7bd6040518163ffffffff1660e01b815260040160e060405180830381865afa15801562003093573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620030b9919062004ac3565b50505050606087015192935050506001600160a01b03908116908216818111911480620030ed575084604001511515811515145b15620030fa575050505050565b5f80620031078762003023565b601180546001600160a01b0319166001600160a01b0389811691821790925560608b8101516040805187861660208201529486168582015280518086038201815292850190819052630251596160e31b90529496509294505f938493919263128acb0892620031809230928b928f929160640162004b9d565b60408051808303815f875af11580156200319c573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620031c2919062004a07565b601180546001600160a01b031916905560408051633850c7bd60e01b815290519294509092506001600160a01b03891691633850c7bd9160048082019260e0929091908290030181865afa1580156200321d573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003243919062004ac3565b5050505060608c015192985050506001600160a01b0380881691161480156200327857508462003274578062003276565b815b155b62002a425760405162461bcd60e51b815260206004820152601860248201527f506f6f6c207072696365206e6f7420636f727265637465640000000000000000604482015260640162000370565b5f805f8073__$78be89ebf948623d7b4f3f5b3f3a778bc4$__631be4c7d37f00000000000000000000000000000000000000000000000000000000000000008989896040518563ffffffff1660e01b815260040162003329949392919062004bd9565b608060405180830381865af415801562003345573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200336b919062004c0b565b909650919450925090505f839003620033be5760405162461bcd60e51b8152602060048201526014602482015273131a5c5d5a591a5d1e481b9bdd081c1b1858d95960621b604482015260640162000370565b5f888152600d60209081526040808320869055600f825280832085905560808a81018051600e85529483902080546001600160a01b0319166001600160a01b039687161790555182519416845291830186905282018690526060820183905289917f0d9e69eea1226c3cc6b24c170c2b55d6c198272e003451d42e20a842c1d9b914910160405180910390a2505050949350505050565b5f805f6200346587878662003b6c565b5f888152600460209081526040808320338452909152902054909150861115620034c45760405162461bcd60e51b815260206004820152600f60248201526e457863656564732062616c616e636560881b604482015260640162000370565b5f620034e382600b015488845f0160020154855f01600301546200411d565b90505f612710835f016006015483620034fd919062004738565b62003509919062004766565b9050620035178183620047db565b9350868410156200355f5760405162461bcd60e51b815260206004820152601160248201527014db1a5c1c1859d948195e18d959591959607a1b604482015260640162000370565b6001830154600a840180546001600160a01b03909216965083915f9062003588908490620047db565b925050819055508783600b015f828254620035a49190620047db565b90915550505f898152600460209081526040808320338452909152812080548a9290620035d3908490620047db565b90915550506001600160a01b0385165f908152600860205260408120805486929062003601908490620047db565b90915550506001600160a01b0385165f90815260096020526040812080548392906200362f90849062004827565b9091555050825460405163079cc67960e41b8152336004820152602481018a90526001600160a01b03909116906379cc6790906044015f604051808303815f87803b1580156200367d575f80fd5b505af115801562003690573d5f803e3d5ffd5b50505050600a830154600b840154604080518b8152602081018690529081018490526060810192909252608082015233908a907fd7fd93110c86e222ad62b2a786fdc3afd88c4c21f9092614ca01365ba432073c9060a00160405180910390a350505094509492505050565b805f0362003708575050565b5f826001600160a01b0316826040515f6040518083038185875af1925050503d805f811462003753576040519150601f19603f3d011682016040523d82523d5f602084013e62003758565b606091505b50509050806200172d5760405162461bcd60e51b8152602060048201526013602482015272115512081d1c985b9cd9995c8819985a5b1959606a1b604482015260640162000370565b60808101516001600160a01b03165f908152600b602052604081205460ff166200380a5760405162461bcd60e51b815260206004820152601960248201527814185e5b595b9d081d1bdad95b881b9bdd08185b1b1bddd959603a1b604482015260640162000370565b6200382e82606001518360a001518460c001518560e0015186610100015162002afc565b60028054905f6200383f8362004a2a565b9190505590505f825f015183602001518460600151308660400151604051620038689062004351565b6200387895949392919062004c3f565b604051809103905ff08015801562003892573d5f803e3d5ffd5b505f8381526003602081905260409182902080546001600160a01b03199081166001600160a01b0386811691909117835560808901516001808501805485169383169390931790925560a08a01516002850181905560c08b015195850186905560e08b015160048601819055600586018054339616861790556007805460068801556101008d0151908701819055600c54600888015560098701805460ff19169095179094558b88015197519899509497889794968b967f78f87bd22347e4e37db1ab310c6ce7e1780121e5e48207cd0b02d39ee87d2834966200397d968d96959490919062004c93565b60405180910390a3505050919050565b6200399c8383836001620041be565b6200172d57604051635274afe760e01b81526001600160a01b038416600482015260240162000370565b600180546001600160a01b03191690556200167e8162004222565b620039eb620026d4565b6001805460ff60a01b1916600160a01b1790557f62e78cea01bee320cd4e420270b5ea74000d11b0c9f74754ebdbfc544b05a25862002e563390565b6001600160a01b0384165f908152600960205260408120805484929062003a5090849062004827565b9091555062003a6290508282620047db565b6001600160a01b038086165f908152600a602090815260408083209388168352929052908120805490919062003a9a90849062004827565b90915550506001600160a01b0384165f908152600860205260408120805483929062003ac890849062004827565b909155505050505050565b5f62003b0762003ae38362004271565b801562003b0257505f848062003afd5762003afd62004752565b868809115b151590565b62003b1486868662002e9b565b62003b20919062004827565b95945050505050565b7f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f00546002036200106457604051633ee5aeb560e01b815260040160405180910390fd5b5f8381526003602052604090206001600982015460ff16600381111562003b975762003b9762004439565b1462003bdb5760405162461bcd60e51b815260206004820152601260248201527141756374696f6e206e6f742061637469766560701b604482015260640162000370565b5f831162003c1a5760405162461bcd60e51b815260206004820152600b60248201526a16995c9bc8185b5bdd5b9d60aa1b604482015260640162000370565b81158062003c58575060018101547f00000000000000000000000000000000000000000000000000000000000000006001600160a01b039081169116145b62000cbb5760405162461bcd60e51b815260206004820152601160248201527009cdee840e0e4d2c6cac840d2dc408aa89607b1b604482015260640162000370565b600b8201546002830154600384015483925f92839262003cbd929186916200260b565b91505f85600a0154865f016004015462003cd89190620047db565b90508083101562003ced57505f905062003d55565b8083111562003d4f57600b8601546002870154600388015462003d14929184918962003ea8565b9350835f0362003d2f575f8060019350935093505062003d55565b600b8601546002870154600388015462003d4c929187916200260b565b92505b50600190505b9250925092565b6040516370a0823160e01b81523060048201525f906001600160a01b038416906370a0823190602401602060405180830381865afa15801562003da1573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003dc79190620047f1565b905062003de06001600160a01b038416333085620042a2565b6040516370a0823160e01b8152306004820152829082906001600160a01b038616906370a0823190602401602060405180830381865afa15801562003e27573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003e4d9190620047f1565b62003e599190620047db565b146200172d5760405162461bcd60e51b815260206004820152601960248201527f556e737570706f72746564207061796d656e7420746f6b656e00000000000000604482015260640162000370565b5f8062003eca8662003ec3670de0b6b3a76400008062004738565b8762002e9b565b62003ed790600162004827565b90508281111562003ee55750815b5f5b8181101562002699575f600262003eff848462004827565b62003f0c90600162004827565b62003f18919062004766565b90508762003f298a838a8a6200260b565b1162003f385780915062003f48565b62003f45600182620047db565b92505b5062003ee7565b5f6001821162003f5d575090565b816001600160801b821062003f775760809190911c9060401b5b68010000000000000000821062003f935760409190911c9060201b5b640100000000821062003fab5760209190911c9060101b5b62010000821062003fc15760109190911c9060081b5b610100821062003fd65760089190911c9060041b5b6010821062003fea5760049190911c9060021b5b6004821062003ff75760011b5b600302600190811c9081858162004012576200401262004752565b048201901c905060018185816200402d576200402d62004752565b048201901c9050600181858162004048576200404862004752565b048201901c9050600181858162004063576200406362004752565b048201901c905060018185816200407e576200407e62004752565b048201901c9050600181858162004099576200409962004752565b048201901c9050620040bc818581620040b657620040b662004752565b04821190565b90039392505050565b600154600160a01b900460ff166200106457604051638dfc202b60e01b815260040160405180910390fd5b5f805f1983850993909202808410938190039390930393915050565b634e487b715f52806020526024601cfd5b5f806200412b8587620047db565b90505f62004148858762002d96670de0b6b3a76400008062004738565b90505f620041a485886200415e86600262004738565b6200416a919062004827565b62004176908a62004738565b670de0b6b3a76400006200418b818062004738565b6200419890600262004738565b62002d96919062004738565b9050620041b2818362004827565b98975050505050505050565b60405163a9059cbb60e01b5f8181526001600160a01b038616600452602485905291602083604481808b5af1925060015f51148316620042165783831516156200420a573d5f823e3d81fd5b5f873b113d1516831692505b60405250949350505050565b5f80546001600160a01b038381166001600160a01b0319831681178455604051919092169283917f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e09190a35050565b5f600282600381111562004289576200428962004439565b62004295919062004cd7565b60ff166001149050919050565b620042b2848484846001620042e2565b620042dc57604051635274afe760e01b81526001600160a01b038516600482015260240162000370565b50505050565b6040516323b872dd60e01b5f8181526001600160a01b038781166004528616602452604485905291602083606481808c5af1925060015f511483166200434057838315161562004334573d5f823e3d81fd5b5f883b113d1516831692505b604052505f60605295945050505050565b610fec8062004cfc83390190565b6001600160a01b03811681146200167e575f80fd5b803562000ddb816200435f565b5f6020828403121562004392575f80fd5b813562000cbb816200435f565b5f60208284031215620043b0575f80fd5b5035919050565b5f8060408385031215620043c9575f80fd5b50508035926020909101359150565b80151581146200167e575f80fd5b5f8060408385031215620043f8575f80fd5b823562004405816200435f565b915060208301356200441781620043d8565b809150509250929050565b5f60c0828403121562004433575f80fd5b50919050565b634e487b7160e01b5f52602160045260245ffd5b600481106200446a57634e487b7160e01b5f52602160045260245ffd5b9052565b84516001600160a01b031681526020808601516101808301916200449c908401826001600160a01b03169052565b5060408601516040830152606086015160608301526080860151608083015260a0860151620044d660a08401826001600160a01b03169052565b5060c086015160c083015260e086015160e0830152610100808701518184015250620045076101208301866200444d565b610140820193909352610160015292915050565b5f805f606084860312156200452e575f80fd5b505081359360208301359350604090920135919050565b5f6020828403121562004556575f80fd5b813567ffffffffffffffff8111156200456d575f80fd5b8201610120818503121562000cbb575f80fd5b5f8083601f84011262004591575f80fd5b50813567ffffffffffffffff811115620045a9575f80fd5b602083019150836020828501011115620045c1575f80fd5b9250929050565b5f805f805f805f6080888a031215620045df575f80fd5b873567ffffffffffffffff80821115620045f7575f80fd5b620046058b838c0162004580565b909950975060208a01359150808211156200461e575f80fd5b6200462c8b838c0162004580565b909750955060408a013591508082111562004645575f80fd5b50620046548a828b0162004580565b90945092505060608801356200466a816200435f565b8091505092959891949750929550565b5f80604083850312156200468c575f80fd5b823562004699816200435f565b9150602083013562004417816200435f565b5f8060408385031215620046bd575f80fd5b82359150602083013562004417816200435f565b5f805f8060608587031215620046e5575f80fd5b8435935060208501359250604085013567ffffffffffffffff8111156200470a575f80fd5b620047188782880162004580565b95989497509550505050565b634e487b7160e01b5f52601160045260245ffd5b808202811582820484141762001752576200175262004724565b634e487b7160e01b5f52601260045260245ffd5b5f8262004777576200477762004752565b500490565b813562004789816200435f565b81546001600160a01b0319166001600160a01b03919091161781556020820135600182015560408201356002820155606082013560038201556080820135600482015560a09190910135600590910155565b8181038181111562001752576200175262004724565b5f6020828403121562004802575f80fd5b5051919050565b5f602082840312156200481a575f80fd5b815162000cbb816200435f565b8082018082111562001752576200175262004724565b634e487b7160e01b5f52604160045260245ffd5b604051610120810167ffffffffffffffff811182821017156200487857620048786200483d565b60405290565b5f82601f8301126200488e575f80fd5b813567ffffffffffffffff80821115620048ac57620048ac6200483d565b604051601f8301601f19908116603f01168101908282118183101715620048d757620048d76200483d565b81604052838152866020858801011115620048f0575f80fd5b836020870160208301375f602085830101528094505050505092915050565b5f610120823603121562004921575f80fd5b6200492b62004851565b823567ffffffffffffffff8082111562004943575f80fd5b62004951368387016200487e565b8352602085013591508082111562004967575f80fd5b62004975368387016200487e565b602084015260408501359150808211156200498e575f80fd5b506200499d368286016200487e565b60408301525060608301356060820152620049bb6080840162004374565b608082015260a083013560a082015260c083013560c082015260e083013560e082015261010080840135818301525080915050919050565b634e487b7160e01b5f52603260045260245ffd5b5f806040838503121562004a19575f80fd5b505080516020909101519092909150565b5f6001820162004a3e5762004a3e62004724565b5060010190565b80516001600160a01b03908116835260208083015182169084015260408083015115159084015260608083015182169084015260809182015116910152565b6001600160a01b038416815260e0810162004aa3602083018562004a45565b8260c0830152949350505050565b805161ffff8116811462000ddb575f80fd5b5f805f805f805f60e0888a03121562004ada575f80fd5b875162004ae7816200435f565b8097505060208801518060020b811462004aff575f80fd5b955062004b0f6040890162004ab1565b945062004b1f6060890162004ab1565b935062004b2f6080890162004ab1565b925060a088015160ff8116811462004b45575f80fd5b60c08901519092506200466a81620043d8565b5f81518084525f5b8181101562004b7e5760208185018101518683018201520162004b60565b505f602082860101526020601f19601f83011685010191505092915050565b6001600160a01b0386811682528515156020830152604082018590528316606082015260a0608082018190525f90620026999083018462004b58565b6001600160a01b0385168152610100810162004bf9602083018662004a45565b60c082019390935260e0015292915050565b5f805f806080858703121562004c1f575f80fd5b505082516020840151604085015160609095015191969095509092509050565b60a081525f62004c5360a083018862004b58565b828103602084015262004c67818862004b58565b604084018790526001600160a01b038616606085015283810360808501529050620041b2818562004b58565b5f60018060a01b03808a1683528089166020840152508660408301528560608301528460808301528360a083015260e060c083015262001a6b60e083018462004b58565b5f60ff83168062004cec5762004cec62004752565b8060ff8416069150509291505056fe60a060405234801562000010575f80fd5b5060405162000fec38038062000fec8339810160408190526200003391620001c1565b818585600362000044838262000300565b50600462000053828262000300565b5050506001600160a01b0381166200008457604051631e4fbdf760e01b81525f600482015260240160405180910390fd5b6200008f81620000af565b5060808390526006620000a3828262000300565b505050505050620003cc565b600580546001600160a01b038381166001600160a01b0319831681179093556040519116919082907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0905f90a35050565b634e487b7160e01b5f52604160045260245ffd5b5f82601f83011262000124575f80fd5b81516001600160401b038082111562000141576200014162000100565b604051601f8301601f19908116603f011681019082821181831017156200016c576200016c62000100565b816040528381526020925086602085880101111562000189575f80fd5b5f91505b83821015620001ac57858201830151818301840152908201906200018d565b5f602085830101528094505050505092915050565b5f805f805f60a08688031215620001d6575f80fd5b85516001600160401b0380821115620001ed575f80fd5b620001fb89838a0162000114565b9650602088015191508082111562000211575f80fd5b6200021f89838a0162000114565b604089015160608a0151919750955091506001600160a01b038216821462000245575f80fd5b6080880151919350808211156200025a575f80fd5b50620002698882890162000114565b9150509295509295909350565b600181811c908216806200028b57607f821691505b602082108103620002aa57634e487b7160e01b5f52602260045260245ffd5b50919050565b601f821115620002fb57805f5260205f20601f840160051c81016020851015620002d75750805b601f840160051c820191505b81811015620002f8575f8155600101620002e3565b50505b505050565b81516001600160401b038111156200031c576200031c62000100565b62000334816200032d845462000276565b84620002b0565b602080601f8311600181146200036a575f8415620003525750858301515b5f19600386901b1c1916600185901b178555620003c4565b5f85815260208120601f198616915b828110156200039a5788860151825594840194600190910190840162000379565b5085821015620003b857878501515f19600388901b60f8161c191681555b505060018460011b0185555b505050505050565b608051610c00620003ec5f395f818161025801526104270152610c005ff3fe608060405234801561000f575f80fd5b506004361061011c575f3560e01c8063715018a6116100a9578063af35c6c71161006e578063af35c6c71461023e578063bef97c8714610246578063d5abeb0114610253578063dd62ed3e1461027a578063f2fde38b146102b2575f80fd5b8063715018a6146101ed57806379cc6790146101f55780638da5cb5b1461020857806395d89b4114610223578063a9059cbb1461022b575f80fd5b806323b872dd116100ef57806323b872dd1461017b578063313ce5671461018e57806340c10f191461019d57806342966c68146101b257806370a08231146101c5575f80fd5b806303ee438c1461012057806306fdde031461013e578063095ea7b31461014657806318160ddd14610169575b5f80fd5b6101286102c5565b6040516101359190610a43565b60405180910390f35b610128610351565b610159610154366004610aaa565b6103e1565b6040519015158152602001610135565b6002545b604051908152602001610135565b610159610189366004610ad2565b6103fa565b60405160128152602001610135565b6101b06101ab366004610aaa565b61041d565b005b6101b06101c0366004610b0b565b6104b0565b61016d6101d3366004610b22565b6001600160a01b03165f9081526020819052604090205490565b6101b06104c5565b6101b0610203366004610aaa565b6104d8565b6005546040516001600160a01b039091168152602001610135565b610128610530565b610159610239366004610aaa565b61053f565b6101b061054c565b6007546101599060ff1681565b61016d7f000000000000000000000000000000000000000000000000000000000000000081565b61016d610288366004610b42565b6001600160a01b039182165f90815260016020908152604080832093909416825291909152205490565b6101b06102c0366004610b22565b6105d0565b600680546102d290610b73565b80601f01602080910402602001604051908101604052809291908181526020018280546102fe90610b73565b80156103495780601f1061032057610100808354040283529160200191610349565b820191905f5260205f20905b81548152906001019060200180831161032c57829003601f168201915b505050505081565b60606003805461036090610b73565b80601f016020809104026020016040519081016040528092919081815260200182805461038c90610b73565b80156103d75780601f106103ae576101008083540402835291602001916103d7565b820191905f5260205f20905b8154815290600101906020018083116103ba57829003601f168201915b5050505050905090565b5f336103ee81858561060a565b60019150505b92915050565b5f3361040785828561061c565b610412858585610698565b506001949350505050565b6104256106f5565b7f00000000000000000000000000000000000000000000000000000000000000008161045060025490565b61045a9190610bab565b11156104a25760405162461bcd60e51b815260206004820152601260248201527145786365656473206d617820737570706c7960701b60448201526064015b60405180910390fd5b6104ac8282610722565b5050565b6104b86106f5565b6104c23382610756565b50565b6104cd6106f5565b6104d65f61078a565b565b6104e06106f5565b60075460ff16156105265760405162461bcd60e51b815260206004820152601060248201526f151c98591a5b99c81b5a59dc985d195960821b6044820152606401610499565b6104ac8282610756565b60606004805461036090610b73565b5f336103ee818585610698565b6105546106f5565b60075460ff16156105995760405162461bcd60e51b815260206004820152600f60248201526e105b1c9958591e48195b98589b1959608a1b6044820152606401610499565b6007805460ff191660011790556040517feadb24812ab3c9a55c774958184293ebdb6c7f6a2dbab11f397d80c86feb65d3905f90a1565b6105d86106f5565b6001600160a01b03811661060157604051631e4fbdf760e01b81525f6004820152602401610499565b6104c28161078a565b61061783838360016107db565b505050565b6001600160a01b038381165f908152600160209081526040808320938616835292905220545f19811015610692578181101561068457604051637dc7a0d960e11b81526001600160a01b03841660048201526024810182905260448101839052606401610499565b61069284848484035f6107db565b50505050565b6001600160a01b0383166106c157604051634b637e8f60e11b81525f6004820152602401610499565b6001600160a01b0382166106ea5760405163ec442f0560e01b81525f6004820152602401610499565b6106178383836108ad565b6005546001600160a01b031633146104d65760405163118cdaa760e01b8152336004820152602401610499565b6001600160a01b03821661074b5760405163ec442f0560e01b81525f6004820152602401610499565b6104ac5f83836108ad565b6001600160a01b03821661077f57604051634b637e8f60e11b81525f6004820152602401610499565b6104ac825f836108ad565b600580546001600160a01b038381166001600160a01b0319831681179093556040519116919082907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0905f90a35050565b6001600160a01b0384166108045760405163e602df0560e01b81525f6004820152602401610499565b6001600160a01b03831661082d57604051634a1406b160e11b81525f6004820152602401610499565b6001600160a01b038085165f908152600160209081526040808320938716835292905220829055801561069257826001600160a01b0316846001600160a01b03167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9258460405161089f91815260200190565b60405180910390a350505050565b6001600160a01b038316158015906108cd57506001600160a01b03821615155b156109175760075460ff166109175760405162461bcd60e51b815260206004820152601060248201526f151c985b9cd9995c9cc81b1bd8dad95960821b6044820152606401610499565b6106178383836001600160a01b038316610947578060025f82825461093c9190610bab565b909155506109b79050565b6001600160a01b0383165f90815260208190526040902054818110156109995760405163391434e360e21b81526001600160a01b03851660048201526024810182905260448101839052606401610499565b6001600160a01b0384165f9081526020819052604090209082900390555b6001600160a01b0382166109d3576002805482900390556109f1565b6001600160a01b0382165f9081526020819052604090208054820190555b816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef83604051610a3691815260200190565b60405180910390a3505050565b5f602080835283518060208501525f5b81811015610a6f57858101830151858201604001528201610a53565b505f604082860101526040601f19601f8301168501019250505092915050565b80356001600160a01b0381168114610aa5575f80fd5b919050565b5f8060408385031215610abb575f80fd5b610ac483610a8f565b946020939093013593505050565b5f805f60608486031215610ae4575f80fd5b610aed84610a8f565b9250610afb60208501610a8f565b9150604084013590509250925092565b5f60208284031215610b1b575f80fd5b5035919050565b5f60208284031215610b32575f80fd5b610b3b82610a8f565b9392505050565b5f8060408385031215610b53575f80fd5b610b5c83610a8f565b9150610b6a60208401610a8f565b90509250929050565b600181811c90821680610b8757607f821691505b602082108103610ba557634e487b7160e01b5f52602260045260245ffd5b50919050565b808201808211156103f457634e487b7160e01b5f52601160045260245ffdfea264697066735822122090ddc87471e0ddf973a593ecb42949413d62fd9a4d0b7b7eed4e63589596f38964736f6c63430008180033a26469706673582212208ce2578db6b885d561a8cf8972d33ba798a4d477ffa5597d3f7e9b364669082264736f6c63430008180033",
    "sourceMap": "538:40541:43:-:0;;;10803:551;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;2365:1:34;1505:66;2539;10968:10:43;;1269:95:20;;1322:31;;-1:-1:-1;;;1322:31:20;;1350:1;1322:31;;;935:51:63;908:18;;1322:31:20;;;;;;;;1269:95;1373:32;1392:12;1373:18;:32::i;:::-;-1:-1:-1;;;;;;10998:27:43;::::1;10990:58;;;::::0;-1:-1:-1;;;10990:58:43;;1199:2:63;10990:58:43::1;::::0;::::1;1181:21:63::0;1238:2;1218:18;;;1211:30;-1:-1:-1;;;1257:18:63;;;1250:48;1315:18;;10990:58:43::1;997:342:63::0;10990:58:43::1;-1:-1:-1::0;;;;;11066:39:43;::::1;11058:73;;;::::0;-1:-1:-1;;;11058:73:43;;1546:2:63;11058:73:43::1;::::0;::::1;1528:21:63::0;1585:2;1565:18;;;1558:30;1624:23;1604:18;;;1597:51;1665:18;;11058:73:43::1;1344:345:63::0;11058:73:43::1;-1:-1:-1::0;;;;;11141:34:43;;::::1;;::::0;11185:12;::::1;;::::0;3407:4:::1;11215:29:::0;::::1;;11207:54;;;::::0;-1:-1:-1;;;11207:54:43;;1896:2:63;11207:54:43::1;::::0;::::1;1878:21:63::0;1935:2;1915:18;;;1908:30;-1:-1:-1;;;1954:18:63;;;1947:42;2006:18;;11207:54:43::1;1694:336:63::0;11207:54:43::1;-1:-1:-1::0;;11271:20:43::1;:36:::0;;-1:-1:-1;;;;;;11271:36:43::1;-1:-1:-1::0;;;;;11271:36:43;;;::::1;::::0;;;::::1;::::0;;;11317:13:::1;:30:::0;538:40541;;2011:153:21;2100:13;2093:20;;-1:-1:-1;;;;;;2093:20:21;;;2123:34;2148:8;2123:24;:34::i;:::-;2011:153;:::o;2912:187:20:-;2985:16;3004:6;;-1:-1:-1;;;;;3020:17:20;;;-1:-1:-1;;;;;;3020:17:20;;;;;;3052:40;;3004:6;;;;;;;3052:40;;2985:16;3052:40;2975:124;2912:187;:::o;14:131:63:-;-1:-1:-1;;;;;89:31:63;;79:42;;69:70;;135:1;132;125:12;150:634;300:6;308;316;324;377:3;365:9;356:7;352:23;348:33;345:53;;;394:1;391;384:12;345:53;426:9;420:16;445:31;470:5;445:31;:::i;:::-;540:2;525:18;;519:25;589:2;574:18;;568:25;495:5;;-1:-1:-1;519:25:63;-1:-1:-1;602:33:63;568:25;602:33;:::i;:::-;706:2;691:18;;685:25;654:7;;-1:-1:-1;719:33:63;685:25;719:33;:::i;:::-;150:634;;;;-1:-1:-1;150:634:63;;-1:-1:-1;;150:634:63:o;1694:336::-;538:40541:43;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;",
    "linkReferences": {
      "src/ReservePlacement.sol": {
        "ReservePlacement": [
          {
            "start": 10159,
            "length": 20
          },
          {
            "start": 12950,
            "length": 20
          },
          {
            "start": 13746,
            "length": 20
          }
        ]
      }
    }
  },
  "deployedBytecode": {
    "object": "0x608060405260043610620002fe575f3560e01c806375f0c2f0116200018e578063bcae25a411620000ea578063e30c3978116200009e578063f2fde38b1162000076578063f2fde38b1462000b7e578063fa461e331462000ba2578063fdd82d111462000bc6578063fdfae4861462000bea575f80fd5b8063e30c39781462000b01578063e521cb921462000b20578063efc20dad1462000b44575f80fd5b8063bcae25a41462000a1a578063d4570c1c1462000a31578063d55be8c61462000a6b578063d9f1aed91462000a82578063dcf844a71462000aa6578063dd1b9c4a1462000ad5575f80fd5b80638da5cb5b11620001425780638da5cb5b146200093d578063a4ce25a7146200095b578063ac813916146200097f578063b17acdcd14620009a3578063b6f9ab4b14620009c7578063b8dc491b14620009f6575f80fd5b806375f0c2f014620007f7578063791b98bc146200080e57806379ba5097146200084357806383966021146200085a5780638456cb5914620008925780638663efa414620008a9575f80fd5b80634373a286116200025a5780635c975abb116200020e578063683931b411620001e6578063683931b4146200077457806369ce6d471462000798578063709ef23114620007bc578063715018a614620007e0575f80fd5b80635c975abb146200070f5780635e0a4acd146200072f57806364df049e1462000753575f80fd5b80634373a286146200056d578063454b0608146200059157806348f719e514620005b557806354147e9e14620005e7578063571a26a014620006165780635c471ad514620006e0575f80fd5b80632833609811620002b25780632833609814620004925780632ad7157314620004b65780633edb917d14620004cd5780633ef068d214620004e45780633f4ba83a14620005085780633fc8cef3146200051f575f80fd5b806306d49f92146200037f57806309e0625914620003c65780630fda366d14620003ea578063121a257f146200041d5780631ae9898f14620004575780631e83409a146200046e575f80fd5b366200037b57336001600160a01b037f00000000000000000000000000000000000000000000000000000000000000001614620003795760405162461bcd60e51b81526020600482015260146024820152730aae6ca40c4eaf2a8ded6cadce6aed2e8d08aa8960631b60448201526064015b60405180910390fd5b005b5f80fd5b3480156200038b575f80fd5b50620003b16200039d36600462004381565b600b6020525f908152604090205460ff1681565b60405190151581526020015b60405180910390f35b348015620003d2575f80fd5b5062000379620003e43660046200439f565b62000c01565b348015620003f6575f80fd5b506200040e620004083660046200439f565b62000c91565b604051908152602001620003bd565b34801562000429575f80fd5b50620004416200043b366004620043b7565b62000cc2565b60408051928352602083019190915201620003bd565b6200037962000468366004620043b7565b62000d1e565b3480156200047a575f80fd5b506200040e6200048c36600462004381565b62000d4f565b3480156200049e575f80fd5b5062000379620004b0366004620043e6565b62000de0565b348015620004c2575f80fd5b506200040e60025481565b348015620004d9575f80fd5b506200040e600c5481565b348015620004f0575f80fd5b50620003796200050236600462004422565b62000e95565b34801562000514575f80fd5b506200037962001050565b3480156200052b575f80fd5b50620005547f000000000000000000000000000000000000000000000000000000000000000081565b6040516001600160a01b039091168152602001620003bd565b34801562000579575f80fd5b50620003796200058b3660046200439f565b62001066565b3480156200059d575f80fd5b5062000379620005af3660046200439f565b620010f4565b348015620005c1575f80fd5b50620003b1620005d33660046200439f565b60056020525f908152604090205460ff1681565b348015620005f3575f80fd5b506200040e620006053660046200439f565b600d6020525f908152604090205481565b34801562000622575f80fd5b50620006ce620006343660046200439f565b600360208181525f92835260409283902083516101208101855281546001600160a01b03908116825260018301548116938201939093526002820154948101949094529182015460608401526004820154608084015260058201541660a0830152600681015460c0830152600781015460e083015260088101546101008301526009810154600a820154600b9092015460ff909116919084565b604051620003bd94939291906200446e565b348015620006ec575f80fd5b506200040e620006fe36600462004381565b60086020525f908152604090205481565b3480156200071b575f80fd5b50600154600160a01b900460ff16620003b1565b3480156200073b575f80fd5b50620003796200074d3660046200451b565b62001681565b3480156200075f575f80fd5b5060065462000554906001600160a01b031681565b34801562000780575f80fd5b506200040e6200079236600462004545565b62001732565b348015620007a4575f80fd5b506200040e620007b636600462004381565b62001758565b348015620007c8575f80fd5b5062000379620007da3660046200451b565b620017d8565b348015620007ec575f80fd5b506200037962001819565b34801562000803575f80fd5b506200040e6107d081565b3480156200081a575f80fd5b50620005547f000000000000000000000000000000000000000000000000000000000000000081565b3480156200084f575f80fd5b50620003796200182e565b34801562000866575f80fd5b5062000554620008783660046200439f565b600e6020525f90815260409020546001600160a01b031681565b3480156200089e575f80fd5b506200037962001873565b348015620008b5575f80fd5b5062000905620008c736600462004381565b60126020525f90815260409020805460018201546002830154600384015460048501546005909501546001600160a01b039094169492939192909186565b604080516001600160a01b0390971687526020870195909552938501929092526060840152608083015260a082015260c001620003bd565b34801562000949575f80fd5b505f546001600160a01b031662000554565b34801562000967575f80fd5b5062000379620009793660046200451b565b62001887565b3480156200098b575f80fd5b506200040e6200099d366004620045c8565b620018b3565b348015620009af575f80fd5b5062000441620009c13660046200439f565b62001a78565b348015620009d3575f80fd5b506200040e620009e53660046200439f565b60106020525f908152604090205481565b34801562000a02575f80fd5b506200037962000a143660046200467a565b62001ddb565b34801562000a26575f80fd5b506200040e60075481565b34801562000a3d575f80fd5b506200040e62000a4f3660046200467a565b600a60209081525f928352604080842090915290825290205481565b34801562000a77575f80fd5b506200040e6103e881565b34801562000a8e575f80fd5b506200037962000aa03660046200439f565b62001f82565b34801562000ab2575f80fd5b506200040e62000ac436600462004381565b60096020525f908152604090205481565b34801562000ae1575f80fd5b5062000aec61271081565b60405162ffffff9091168152602001620003bd565b34801562000b0d575f80fd5b506001546001600160a01b031662000554565b34801562000b2c575f80fd5b506200037962000b3e36600462004381565b620021ea565b34801562000b50575f80fd5b506200040e62000b62366004620046ab565b600460209081525f928352604080842090915290825290205481565b34801562000b8a575f80fd5b506200037962000b9c36600462004381565b6200229c565b34801562000bae575f80fd5b506200037962000bc0366004620046d1565b6200230f565b34801562000bd2575f80fd5b506200037962000be43660046200439f565b620023d4565b34801562000bf6575f80fd5b506200040e61138881565b62000c0b620025b3565b61138881111562000c505760405162461bcd60e51b815260206004820152600e60248201526d0a6d0c2e4ca40e8dede40d0d2ced60931b604482015260640162000370565b600c5460408051918252602082018390527fafd7016dba95bc0c303b0838ae8e4829497ed18cc6a0ed00eec5fc7c50148e17910160405180910390a1600c55565b5f8181526003602081905260408220600b810154600282015492820154919262000cbb92620025e1565b9392505050565b5f8281526003602081905260408220600b810154600282015492820154849362000cf092918791906200260b565b60068201549093506127109062000d08908562004738565b62000d14919062004766565b9150509250929050565b62000d28620026a4565b62000d32620026d4565b62000d41828234600162002700565b62000d4b62002a4d565b5050565b5f62000d5a620026a4565b506001600160a01b0381165f908152600a602090815260408083203380855292528220805492905562000d909083908362002a73565b60405181815233906001600160a01b038416907ff7a40077ff7a04c7e61f6f26fb13774259ddf1b6bce9ecf26a8276cdd3992683906020015b60405180910390a362000ddb62002a4d565b919050565b62000dea620025b3565b6001600160a01b03821662000e375760405162461bcd60e51b81526020600482015260126024820152712d32b937903830bcb6b2b73a103a37b5b2b760711b604482015260640162000370565b6001600160a01b0382165f818152600b6020908152604091829020805460ff191685151590811790915591519182527f359d3f0085554124a1c9fc8f53602b98df473a1d955d73500399fb2ef8b8cf18910160405180910390a25050565b62000e9f620025b3565b5f62000eaf602083018362004381565b6001600160a01b03160362000efc5760405162461bcd60e51b81526020600482015260126024820152712d32b937903830bcb6b2b73a103a37b5b2b760711b604482015260640162000370565b600b5f62000f0e602084018462004381565b6001600160a01b0316815260208101919091526040015f205460ff1662000f745760405162461bcd60e51b815260206004820152601960248201527814185e5b595b9d081d1bdad95b881b9bdd08185b1b1bddd959603a1b604482015260640162000370565b62000f9781602001358260400135836060013584608001358560a0013562002afc565b8060125f62000faa602084018462004381565b6001600160a01b0316815260208101919091526040015f2062000fce82826200477c565b507f29f62c75478dac4ea9396c9b5e58b4e29d6f7812c6eb05ceaf5d0c776db6b576905062001001602083018362004381565b604080516001600160a01b039092168252602080850135908301528084013590820152606080840135908201526080808401359082015260a0808401359082015260c00160405180910390a150565b6200105a620025b3565b6200106462002e1c565b565b62001070620025b3565b6103e8811115620010b35760405162461bcd60e51b815260206004820152600c60248201526b08ccaca40e8dede40d0d2ced60a31b604482015260640162000370565b60075460408051918252602082018390527f3062378541f1b58e0547bfb13e7d7585153e442e477e263c6e63d4775b3072a6910160405180910390a1600755565b620010fe620026a4565b5f8181526003602052604090206002600982015460ff16600381111562001129576200112962004439565b14620011705760405162461bcd60e51b8152602060048201526015602482015274105d58dd1a5bdb881b9bdd0818dbdb5c1b195d1959605a1b604482015260640162000370565b5f6200117c8262002e73565b90505f6200119c83600b0154845f0160020154855f0160030154620025e1565b90505f620011da836064620011ba670de0b6b3a76400008062004738565b620011c790606662004738565b620011d3919062004766565b8462002e9b565b90505f620011e9858462002f55565b60098601805460ff191660031790556020808201516001600160a01b03165f908152600890915260408120805492935086929091906200122b908490620047db565b92505081905550805f01516001600160a01b031663af35c6c76040518163ffffffff1660e01b81526004015f604051808303815f87803b1580156200126e575f80fd5b505af115801562001281573d5f803e3d5ffd5b505050505f815f01516001600160a01b03166318160ddd6040518163ffffffff1660e01b8152600401602060405180830381865afa158015620012c6573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620012ec9190620047f1565b825f01516001600160a01b031663d5abeb016040518163ffffffff1660e01b8152600401602060405180830381865afa1580156200132c573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620013529190620047f1565b6200135e9190620047db565b9050808311156200136d578092505b5f851180156200137c57505f83115b156200161b5781516040516340c10f1960e01b8152306004820152602481018590526001600160a01b03909116906340c10f19906044015f604051808303815f87803b158015620013cb575f80fd5b505af1158015620013de573d5f803e3d5ffd5b505050505f80620013ef8462003023565b60608601516040516309f56ab160e11b81526001600160a01b0380851660048301528084166024830152612710604483015291821660648201529294509092507f000000000000000000000000000000000000000000000000000000000000000016906313ead562906084016020604051808303815f875af115801562001478573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200149e919062004809565b6001600160a01b03166080850152620014b884886200304d565b620014c68985878a620032c6565b5f0362001546575f89815260106020908152604080832088905586516001600160a01b031683526008909152812080548792906200150690849062004827565b909155505060405185815289907fcdb1d21eb5d0afc5770944e2d8725e4e6ff509b828458d1da18c29eda621ad5b9060200160405180910390a262001618565b83516040516370a0823160e01b81523060048201525f916001600160a01b0316906370a0823190602401602060405180830381865afa1580156200158c573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620015b29190620047f1565b9050801562001616578451604051630852cd8d60e31b8152600481018390526001600160a01b03909116906342966c68906024015f604051808303815f87803b158015620015fe575f80fd5b505af115801562001611573d5f803e3d5ffd5b505050505b505b50505b815f01516001600160a01b031663715018a66040518163ffffffff1660e01b81526004015f604051808303815f87803b15801562001657575f80fd5b505af11580156200166a573d5f803e3d5ffd5b505050505050505050506200167e62002a4d565b50565b6200168b620026a4565b5f6200169b848484600162003455565b604051632e1a7d4d60e01b8152600481018290529092507f00000000000000000000000000000000000000000000000000000000000000006001600160a01b03169150632e1a7d4d906024015f604051808303815f87803b158015620016ff575f80fd5b505af115801562001712573d5f803e3d5ffd5b50505050620017223382620036fc565b506200172d62002a4d565b505050565b5f6200173d620026d4565b620017526200174c836200490f565b620037a1565b92915050565b5f62001763620026a4565b506001600160a01b038082165f9081526009602052604081208054919055600654909162001795918491168362002a73565b6006546040518281526001600160a01b03918216918416907f4f8a50ec1fe3d316970fdadd1f94e0b822f92d31e2bac3c9dc2c6c287de071079060200162000dc9565b620017e2620026a4565b5f80620017f28585855f62003455565b90925090506200180d6001600160a01b03831633836200398d565b50506200172d62002a4d565b62001823620025b3565b620010645f620039c6565b60015433906001600160a01b03168114620018685760405163118cdaa760e01b81526001600160a01b038216600482015260240162000370565b6200167e81620039c6565b6200187d620025b3565b62001064620039e1565b62001891620026a4565b6200189b620026d4565b620018a98383835f62002700565b6200172d62002a4d565b5f620018be620026d4565b6001600160a01b038083165f90815260126020908152604091829020825160c0810184528154909416808552600182015492850192909252600281015492840192909252600382015460608401526004820154608084015260059091015460a0830152620019625760405162461bcd60e51b815260206004820152601060248201526f139bc81b185d5b98da081c1c995cd95d60821b604482015260640162000370565b604080516101406020601f8c01819004028201810190925261012081018a815262001a6b928291908d908d90819085018382808284375f92019190915250505090825250604080516020601f8c018190048102820181019092528a815291810191908b908b90819084018382808284375f92019190915250505090825250604080516020601f8a01819004810282018101909252888152918101919089908990819084018382808284375f920191909152505050908252506020848101519082015283516001600160a01b031660408083019190915284015160608083019190915284015160808083019190915284015160a08083019190915284015160c090910152620037a1565b9998505050505050505050565b5f8062001a84620026a4565b5f83815260036020819052604090912090600982015460ff16600381111562001ab15762001ab162004439565b14801562001acb57505f848152600d602052604090205415155b62001b075760405162461bcd60e51b815260206004820152600b60248201526a2737903837b9b4ba34b7b760a91b604482015260640162000370565b6040805180820182525f868152600d6020908152838220548352878252600f815292812054928201929092529080805b60028110801562001b60575083816002811062001b585762001b58620049f3565b602002015115155b1562001ca8575f807f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031663fc6f7865604051806080016040528089876002811062001bb75762001bb7620049f3565b60209081029190910151825230828201526fffffffffffffffffffffffffffffffff6040808401829052606093840182905280516001600160e01b031960e088901b16815285516004820152928501516001600160a01b03166024840152840151811660448301529290910151909116606482015260840160408051808303815f875af115801562001c4b573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001c71919062004a07565b909250905062001c82828662004827565b945062001c90818562004827565b935050508062001ca09062004a2a565b905062001b37565b50600184015484546001600160a01b039182169116108062001ccc57818362001ccf565b82825b600887015491985096505f906127109062001ceb908a62004738565b62001cf7919062004766565b90505f612710875f01600801548962001d11919062004738565b62001d1d919062004766565b8754600589015491925062001d41916001600160a01b039182169116848c62003a27565b6001870154600588015462001d65916001600160a01b039081169116838b62003a27565b897f8dcde09e464f5c324d7cbf62dbc0c647b8ad9242592ae364153f2549f4898d0462001d93848c620047db565b62001d9f848c620047db565b60408051928352602083019190915281018590526060810184905260800160405180910390a25050505050505062001dd662002a4d565b915091565b62001de5620026a4565b62001def620025b3565b6001600160a01b03811662001e385760405162461bcd60e51b815260206004820152600e60248201526d16995c9bc81c9958da5c1a595b9d60921b604482015260640162000370565b6040516370a0823160e01b81523060048201525f906001600160a01b038416906370a0823190602401602060405180830381865afa15801562001e7d573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062001ea39190620047f1565b6001600160a01b0384165f9081526008602052604090205490915080821162001f025760405162461bcd60e51b815260206004820152601060248201526f04e6f7468696e6720746f2073776565760841b604482015260640162000370565b5f62001f0f8284620047db565b905062001f276001600160a01b03861685836200398d565b836001600160a01b0316856001600160a01b03167f7b09c29f9106defeccc9ac3b823f3aad0b470d120e5df7aed033b5c43a4bf7188360405162001f6d91815260200190565b60405180910390a350505062000d4b62002a4d565b62001f8c620026a4565b5f81815260036020526040902060058101546001600160a01b0316331462001fe55760405162461bcd60e51b815260206004820152600b60248201526a2737ba1031b932b0ba37b960a91b604482015260640162000370565b6002600982015460ff16600381111562002003576200200362004439565b14806200202b57506003600982015460ff16600381111562002029576200202962004439565b145b620020715760405162461bcd60e51b8152602060048201526015602482015274105d58dd1a5bdb881b9bdd0818dbdb5c1b195d1959605a1b604482015260640162000370565b5f8281526005602052604090205460ff1615620020c55760405162461bcd60e51b815260206004820152601160248201527020b63932b0b23c903bb4ba34323930bbb760791b604482015260640162000370565b5f620020d18262002e73565b82600a0154620020e29190620047db565b90505f81116200212b5760405162461bcd60e51b81526020600482015260136024820152724e6f7468696e6720746f20776974686472617760681b604482015260640162000370565b5f838152600560209081526040808320805460ff191660019081179091558501546001600160a01b0316835260089091528120805483929062002170908490620047db565b90915550506005820154600183015462002198916001600160a01b039182169116836200398d565b60058201546040518281526001600160a01b039091169084907f579e0e2d0cfdb23711bb6034ac9f2ba41e8965a8e24589d1c3cf5604868661fc9060200160405180910390a350506200167e62002a4d565b620021f4620025b3565b6001600160a01b038116620022415760405162461bcd60e51b815260206004820152601260248201527116995c9bc8199959481c9958da5c1a595b9d60721b604482015260640162000370565b6006546040516001600160a01b038084169216907fd3890fc76afcfc31cba1dcf2c27b50e2541e4d75039c981855b5b5e03682aea0905f90a3600680546001600160a01b0319166001600160a01b0392909216919091179055565b620022a6620025b3565b600180546001600160a01b0383166001600160a01b03199091168117909155620022d75f546001600160a01b031690565b6001600160a01b03167f38d16b8cac22d99fc7c124b9cd0de2d3fa1faef420bfe791d8c362d765e2270060405160405180910390a350565b6011546001600160a01b0316158015906200233457506011546001600160a01b031633145b6200237a5760405162461bcd60e51b8152602060048201526015602482015274556e617574686f72697a65642063616c6c6261636b60581b604482015260640162000370565b5f806200238a838501856200467a565b915091505f861315620023ad57620023ad6001600160a01b03831633886200398d565b5f851315620023cc57620023cc6001600160a01b03821633876200398d565b505050505050565b620023de620026a4565b5f81815260106020526040902054806200242a5760405162461bcd60e51b815260206004820152600c60248201526b139bdd1a1a5b99c81a195b1960a21b604482015260640162000370565b5f8281526003602081905260408220600b810154600282015492820154919392620024649285926200245e929091620025e1565b62002f55565b5f858152600e60209081526040808320546001600160a01b0390811660808601528884526010835281842084905584511683526008909152812080549293508592909190620024b5908490620047db565b909155505060405163f84e9dcf60e01b815273__$78be89ebf948623d7b4f3f5b3f3a778bc4$__9063f84e9dcf9062002517907f0000000000000000000000000000000000000000000000000000000000000000908590889060040162004a84565b602060405180830381865af415801562002533573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620025599190620047f1565b5f858152600f602052604080822092909255905185917fcdb1d21eb5d0afc5770944e2d8725e4e6ff509b828458d1da18c29eda621ad5b916200259e91815260200190565b60405180910390a25050506200167e62002a4d565b5f546001600160a01b03163314620010645760405163118cdaa760e01b815233600482015260240162000370565b5f620025f78285670de0b6b3a764000062002e9b565b62002603908462004827565b949350505050565b5f806200262f848662002627670de0b6b3a76400008062004738565b600162003ad3565b90505f6200268b8487620026458a600262004738565b62002651919062004827565b6200265d908962004738565b670de0b6b3a764000062002672818062004738565b6200267f90600262004738565b62002627919062004738565b905062002699818362004827565b979650505050505050565b620026ae62003b29565b60027f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b600154600160a01b900460ff1615620010645760405163d93c066560e01b815260040160405180910390fd5b5f6200270e85858462003b6c565b90505f806200271e838762003c9a565b600686015492985090935091505f90612710906200273d908562004738565b62002749919062004766565b90505f62002758828562004827565b905086811115620027a05760405162461bcd60e51b815260206004820152601160248201527014db1a5c1c1859d948195e18d959591959607a1b604482015260640162000370565b8385600a015f828254620027b5919062004827565b925050819055508785600b015f828254620027d1919062004827565b90915550505f898152600460209081526040808320338452909152812080548a92906200280090849062004827565b909155505060018501546001600160a01b03165f90815260086020526040812080548392906200283290849062004827565b909155505060018501546001600160a01b03165f90815260096020526040812080548492906200286490849062004827565b90915550508215620028805760098501805460ff191660021790555b851562002918577f00000000000000000000000000000000000000000000000000000000000000006001600160a01b031663d0e30db0826040518263ffffffff1660e01b81526004015f604051808303818588803b158015620028e1575f80fd5b505af1158015620028f4573d5f803e3d5ffd5b5050505050620029123382896200290c9190620047db565b620036fc565b62002932565b600185015462002932906001600160a01b03168262003d5c565b84546040516340c10f1960e01b8152336004820152602481018a90526001600160a01b03909116906340c10f19906044015f604051808303815f87803b1580156200297b575f80fd5b505af11580156200298e573d5f803e3d5ffd5b50505050600a850154600b860154604080518b8152602081018890529081018590526060810192909252608082015233908a907fc938e879cd47aa84d5893377578d6c211ccd96f382228c42c1bb6a8eaa71a0849060a00160405180910390a3821562002a4257887fc7502df20ccf846bf5005f01564bb502b56dcec19f0e2d0575c4369cc5e3b53b86600a015487600b015460405162002a39929190918252602082015260400190565b60405180910390a25b505050505050505050565b60017f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f0055565b5f811162002ab75760405162461bcd60e51b815260206004820152601060248201526f4e6f7468696e6720746f20636c61696d60801b604482015260640162000370565b6001600160a01b0383165f908152600860205260408120805483929062002ae0908490620047db565b909155506200172d90506001600160a01b03841683836200398d565b620f424084101562002b465760405162461bcd60e51b81526020600482015260126024820152714261736520707269636520746f6f206c6f7760701b604482015260640162000370565b5f821162002b885760405162461bcd60e51b815260206004820152600e60248201526d5a65726f206d617820726169736560901b604482015260640162000370565b6107d0811015801562002b9d57506127108111155b62002beb5760405162461bcd60e51b815260206004820152601760248201527f496e76616c6964206c6971756964697479207368617265000000000000000000604482015260640162000370565b6ec097ce7bc90715b34b9f1000000000851115801562002c1e5750722cd76fe086b93ce2f768a00b22a000000000008411155b801562002c3e5750722cd76fe086b93ce2f768a00b22a000000000008311155b801562002c5c5750701d6329f1c35ca4bfabb9f56100000000008211155b62002c9c5760405162461bcd60e51b815260206004820152600f60248201526e4375727665206f766572666c6f777360881b604482015260640162000370565b5f62002cac5f8487878a62003ea8565b90505f62002cbc828787620025e1565b90505f61271062002cce858762004738565b62002cda919062004766565b90505f62002d1a82606462002cf8670de0b6b3a76400008062004738565b62002d0590606662004738565b62002d11919062004766565b85600162003ad3565b90508862002d29828662004827565b111562002d795760405162461bcd60e51b815260206004820152601e60248201527f537570706c7920746f6f20736d616c6c20666f72206c69717569646974790000604482015260640162000370565b620f424062002d9c83670de0b6b3a764000062002d968762003f4f565b62002e9b565b1015801562002dce57506a084595161401484a00000062002dcb83670de0b6b3a764000062002d968c62003f4f565b11155b62002a425760405162461bcd60e51b815260206004820152601b60248201527f506f6f6c206c6971756964697479206f7574206f662072616e67650000000000604482015260640162000370565b62002e26620040c5565b6001805460ff60a01b191690557f5db9ee0a495bf2e6ff9c91a7834c1ba4fdd244a5e8aa4e537bd38aeae4b073aa335b6040516001600160a01b03909116815260200160405180910390a1565b5f612710825f016007015483600a015462002e8f919062004738565b62001752919062004766565b5f805f62002eaa8686620040f0565b91509150815f0362002ed35783818162002ec85762002ec862004752565b049250505062000cbb565b81841162002eed5762002eed60038515026011186200410c565b5f848688095f868103871696879004966002600389028118808a02820302808a02820302808a02820302808a02820302808a02820302808a02909103029181900381900460010185841190960395909502919093039390930492909217029150509392505050565b6040805160a0810182525f60608201819052608082015283546001600160a01b03908116808352600186015490911660208301819052118183018190529151631d0108e760e31b81526004810184905260248101929092529073__$78be89ebf948623d7b4f3f5b3f3a778bc4$__9063e808473890604401602060405180830381865af415801562002fe9573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200300f919062004809565b6001600160a01b0316606082015292915050565b5f8082604001516200303c576020830151835162003044565b825160208401515b91509150915091565b5f826080015190505f816001600160a01b0316633850c7bd6040518163ffffffff1660e01b815260040160e060405180830381865afa15801562003093573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620030b9919062004ac3565b50505050606087015192935050506001600160a01b03908116908216818111911480620030ed575084604001511515811515145b15620030fa575050505050565b5f80620031078762003023565b601180546001600160a01b0319166001600160a01b0389811691821790925560608b8101516040805187861660208201529486168582015280518086038201815292850190819052630251596160e31b90529496509294505f938493919263128acb0892620031809230928b928f929160640162004b9d565b60408051808303815f875af11580156200319c573d5f803e3d5ffd5b505050506040513d601f19601f82011682018060405250810190620031c2919062004a07565b601180546001600160a01b031916905560408051633850c7bd60e01b815290519294509092506001600160a01b03891691633850c7bd9160048082019260e0929091908290030181865afa1580156200321d573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003243919062004ac3565b5050505060608c015192985050506001600160a01b0380881691161480156200327857508462003274578062003276565b815b155b62002a425760405162461bcd60e51b815260206004820152601860248201527f506f6f6c207072696365206e6f7420636f727265637465640000000000000000604482015260640162000370565b5f805f8073__$78be89ebf948623d7b4f3f5b3f3a778bc4$__631be4c7d37f00000000000000000000000000000000000000000000000000000000000000008989896040518563ffffffff1660e01b815260040162003329949392919062004bd9565b608060405180830381865af415801562003345573d5f803e3d5ffd5b505050506040513d601f19601f820116820180604052508101906200336b919062004c0b565b909650919450925090505f839003620033be5760405162461bcd60e51b8152602060048201526014602482015273131a5c5d5a591a5d1e481b9bdd081c1b1858d95960621b604482015260640162000370565b5f888152600d60209081526040808320869055600f825280832085905560808a81018051600e85529483902080546001600160a01b0319166001600160a01b039687161790555182519416845291830186905282018690526060820183905289917f0d9e69eea1226c3cc6b24c170c2b55d6c198272e003451d42e20a842c1d9b914910160405180910390a2505050949350505050565b5f805f6200346587878662003b6c565b5f888152600460209081526040808320338452909152902054909150861115620034c45760405162461bcd60e51b815260206004820152600f60248201526e457863656564732062616c616e636560881b604482015260640162000370565b5f620034e382600b015488845f0160020154855f01600301546200411d565b90505f612710835f016006015483620034fd919062004738565b62003509919062004766565b9050620035178183620047db565b9350868410156200355f5760405162461bcd60e51b815260206004820152601160248201527014db1a5c1c1859d948195e18d959591959607a1b604482015260640162000370565b6001830154600a840180546001600160a01b03909216965083915f9062003588908490620047db565b925050819055508783600b015f828254620035a49190620047db565b90915550505f898152600460209081526040808320338452909152812080548a9290620035d3908490620047db565b90915550506001600160a01b0385165f908152600860205260408120805486929062003601908490620047db565b90915550506001600160a01b0385165f90815260096020526040812080548392906200362f90849062004827565b9091555050825460405163079cc67960e41b8152336004820152602481018a90526001600160a01b03909116906379cc6790906044015f604051808303815f87803b1580156200367d575f80fd5b505af115801562003690573d5f803e3d5ffd5b50505050600a830154600b840154604080518b8152602081018690529081018490526060810192909252608082015233908a907fd7fd93110c86e222ad62b2a786fdc3afd88c4c21f9092614ca01365ba432073c9060a00160405180910390a350505094509492505050565b805f0362003708575050565b5f826001600160a01b0316826040515f6040518083038185875af1925050503d805f811462003753576040519150601f19603f3d011682016040523d82523d5f602084013e62003758565b606091505b50509050806200172d5760405162461bcd60e51b8152602060048201526013602482015272115512081d1c985b9cd9995c8819985a5b1959606a1b604482015260640162000370565b60808101516001600160a01b03165f908152600b602052604081205460ff166200380a5760405162461bcd60e51b815260206004820152601960248201527814185e5b595b9d081d1bdad95b881b9bdd08185b1b1bddd959603a1b604482015260640162000370565b6200382e82606001518360a001518460c001518560e0015186610100015162002afc565b60028054905f6200383f8362004a2a565b9190505590505f825f015183602001518460600151308660400151604051620038689062004351565b6200387895949392919062004c3f565b604051809103905ff08015801562003892573d5f803e3d5ffd5b505f8381526003602081905260409182902080546001600160a01b03199081166001600160a01b0386811691909117835560808901516001808501805485169383169390931790925560a08a01516002850181905560c08b015195850186905560e08b015160048601819055600586018054339616861790556007805460068801556101008d0151908701819055600c54600888015560098701805460ff19169095179094558b88015197519899509497889794968b967f78f87bd22347e4e37db1ab310c6ce7e1780121e5e48207cd0b02d39ee87d2834966200397d968d96959490919062004c93565b60405180910390a3505050919050565b6200399c8383836001620041be565b6200172d57604051635274afe760e01b81526001600160a01b038416600482015260240162000370565b600180546001600160a01b03191690556200167e8162004222565b620039eb620026d4565b6001805460ff60a01b1916600160a01b1790557f62e78cea01bee320cd4e420270b5ea74000d11b0c9f74754ebdbfc544b05a25862002e563390565b6001600160a01b0384165f908152600960205260408120805484929062003a5090849062004827565b9091555062003a6290508282620047db565b6001600160a01b038086165f908152600a602090815260408083209388168352929052908120805490919062003a9a90849062004827565b90915550506001600160a01b0384165f908152600860205260408120805483929062003ac890849062004827565b909155505050505050565b5f62003b0762003ae38362004271565b801562003b0257505f848062003afd5762003afd62004752565b868809115b151590565b62003b1486868662002e9b565b62003b20919062004827565b95945050505050565b7f9b779b17422d0df92223018b32b4d1fa46e071723d6817e2486d003becc55f00546002036200106457604051633ee5aeb560e01b815260040160405180910390fd5b5f8381526003602052604090206001600982015460ff16600381111562003b975762003b9762004439565b1462003bdb5760405162461bcd60e51b815260206004820152601260248201527141756374696f6e206e6f742061637469766560701b604482015260640162000370565b5f831162003c1a5760405162461bcd60e51b815260206004820152600b60248201526a16995c9bc8185b5bdd5b9d60aa1b604482015260640162000370565b81158062003c58575060018101547f00000000000000000000000000000000000000000000000000000000000000006001600160a01b039081169116145b62000cbb5760405162461bcd60e51b815260206004820152601160248201527009cdee840e0e4d2c6cac840d2dc408aa89607b1b604482015260640162000370565b600b8201546002830154600384015483925f92839262003cbd929186916200260b565b91505f85600a0154865f016004015462003cd89190620047db565b90508083101562003ced57505f905062003d55565b8083111562003d4f57600b8601546002870154600388015462003d14929184918962003ea8565b9350835f0362003d2f575f8060019350935093505062003d55565b600b8601546002870154600388015462003d4c929187916200260b565b92505b50600190505b9250925092565b6040516370a0823160e01b81523060048201525f906001600160a01b038416906370a0823190602401602060405180830381865afa15801562003da1573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003dc79190620047f1565b905062003de06001600160a01b038416333085620042a2565b6040516370a0823160e01b8152306004820152829082906001600160a01b038616906370a0823190602401602060405180830381865afa15801562003e27573d5f803e3d5ffd5b505050506040513d601f19601f8201168201806040525081019062003e4d9190620047f1565b62003e599190620047db565b146200172d5760405162461bcd60e51b815260206004820152601960248201527f556e737570706f72746564207061796d656e7420746f6b656e00000000000000604482015260640162000370565b5f8062003eca8662003ec3670de0b6b3a76400008062004738565b8762002e9b565b62003ed790600162004827565b90508281111562003ee55750815b5f5b8181101562002699575f600262003eff848462004827565b62003f0c90600162004827565b62003f18919062004766565b90508762003f298a838a8a6200260b565b1162003f385780915062003f48565b62003f45600182620047db565b92505b5062003ee7565b5f6001821162003f5d575090565b816001600160801b821062003f775760809190911c9060401b5b68010000000000000000821062003f935760409190911c9060201b5b640100000000821062003fab5760209190911c9060101b5b62010000821062003fc15760109190911c9060081b5b610100821062003fd65760089190911c9060041b5b6010821062003fea5760049190911c9060021b5b6004821062003ff75760011b5b600302600190811c9081858162004012576200401262004752565b048201901c905060018185816200402d576200402d62004752565b048201901c9050600181858162004048576200404862004752565b048201901c9050600181858162004063576200406362004752565b048201901c905060018185816200407e576200407e62004752565b048201901c9050600181858162004099576200409962004752565b048201901c9050620040bc818581620040b657620040b662004752565b04821190565b90039392505050565b600154600160a01b900460ff166200106457604051638dfc202b60e01b815260040160405180910390fd5b5f805f1983850993909202808410938190039390930393915050565b634e487b715f52806020526024601cfd5b5f806200412b8587620047db565b90505f62004148858762002d96670de0b6b3a76400008062004738565b90505f620041a485886200415e86600262004738565b6200416a919062004827565b62004176908a62004738565b670de0b6b3a76400006200418b818062004738565b6200419890600262004738565b62002d96919062004738565b9050620041b2818362004827565b98975050505050505050565b60405163a9059cbb60e01b5f8181526001600160a01b038616600452602485905291602083604481808b5af1925060015f51148316620042165783831516156200420a573d5f823e3d81fd5b5f873b113d1516831692505b60405250949350505050565b5f80546001600160a01b038381166001600160a01b0319831681178455604051919092169283917f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e09190a35050565b5f600282600381111562004289576200428962004439565b62004295919062004cd7565b60ff166001149050919050565b620042b2848484846001620042e2565b620042dc57604051635274afe760e01b81526001600160a01b038516600482015260240162000370565b50505050565b6040516323b872dd60e01b5f8181526001600160a01b038781166004528616602452604485905291602083606481808c5af1925060015f511483166200434057838315161562004334573d5f823e3d81fd5b5f883b113d1516831692505b604052505f60605295945050505050565b610fec8062004cfc83390190565b6001600160a01b03811681146200167e575f80fd5b803562000ddb816200435f565b5f6020828403121562004392575f80fd5b813562000cbb816200435f565b5f60208284031215620043b0575f80fd5b5035919050565b5f8060408385031215620043c9575f80fd5b50508035926020909101359150565b80151581146200167e575f80fd5b5f8060408385031215620043f8575f80fd5b823562004405816200435f565b915060208301356200441781620043d8565b809150509250929050565b5f60c0828403121562004433575f80fd5b50919050565b634e487b7160e01b5f52602160045260245ffd5b600481106200446a57634e487b7160e01b5f52602160045260245ffd5b9052565b84516001600160a01b031681526020808601516101808301916200449c908401826001600160a01b03169052565b5060408601516040830152606086015160608301526080860151608083015260a0860151620044d660a08401826001600160a01b03169052565b5060c086015160c083015260e086015160e0830152610100808701518184015250620045076101208301866200444d565b610140820193909352610160015292915050565b5f805f606084860312156200452e575f80fd5b505081359360208301359350604090920135919050565b5f6020828403121562004556575f80fd5b813567ffffffffffffffff8111156200456d575f80fd5b8201610120818503121562000cbb575f80fd5b5f8083601f84011262004591575f80fd5b50813567ffffffffffffffff811115620045a9575f80fd5b602083019150836020828501011115620045c1575f80fd5b9250929050565b5f805f805f805f6080888a031215620045df575f80fd5b873567ffffffffffffffff80821115620045f7575f80fd5b620046058b838c0162004580565b909950975060208a01359150808211156200461e575f80fd5b6200462c8b838c0162004580565b909750955060408a013591508082111562004645575f80fd5b50620046548a828b0162004580565b90945092505060608801356200466a816200435f565b8091505092959891949750929550565b5f80604083850312156200468c575f80fd5b823562004699816200435f565b9150602083013562004417816200435f565b5f8060408385031215620046bd575f80fd5b82359150602083013562004417816200435f565b5f805f8060608587031215620046e5575f80fd5b8435935060208501359250604085013567ffffffffffffffff8111156200470a575f80fd5b620047188782880162004580565b95989497509550505050565b634e487b7160e01b5f52601160045260245ffd5b808202811582820484141762001752576200175262004724565b634e487b7160e01b5f52601260045260245ffd5b5f8262004777576200477762004752565b500490565b813562004789816200435f565b81546001600160a01b0319166001600160a01b03919091161781556020820135600182015560408201356002820155606082013560038201556080820135600482015560a09190910135600590910155565b8181038181111562001752576200175262004724565b5f6020828403121562004802575f80fd5b5051919050565b5f602082840312156200481a575f80fd5b815162000cbb816200435f565b8082018082111562001752576200175262004724565b634e487b7160e01b5f52604160045260245ffd5b604051610120810167ffffffffffffffff811182821017156200487857620048786200483d565b60405290565b5f82601f8301126200488e575f80fd5b813567ffffffffffffffff80821115620048ac57620048ac6200483d565b604051601f8301601f19908116603f01168101908282118183101715620048d757620048d76200483d565b81604052838152866020858801011115620048f0575f80fd5b836020870160208301375f602085830101528094505050505092915050565b5f610120823603121562004921575f80fd5b6200492b62004851565b823567ffffffffffffffff8082111562004943575f80fd5b62004951368387016200487e565b8352602085013591508082111562004967575f80fd5b62004975368387016200487e565b602084015260408501359150808211156200498e575f80fd5b506200499d368286016200487e565b60408301525060608301356060820152620049bb6080840162004374565b608082015260a083013560a082015260c083013560c082015260e083013560e082015261010080840135818301525080915050919050565b634e487b7160e01b5f52603260045260245ffd5b5f806040838503121562004a19575f80fd5b505080516020909101519092909150565b5f6001820162004a3e5762004a3e62004724565b5060010190565b80516001600160a01b03908116835260208083015182169084015260408083015115159084015260608083015182169084015260809182015116910152565b6001600160a01b038416815260e0810162004aa3602083018562004a45565b8260c0830152949350505050565b805161ffff8116811462000ddb575f80fd5b5f805f805f805f60e0888a03121562004ada575f80fd5b875162004ae7816200435f565b8097505060208801518060020b811462004aff575f80fd5b955062004b0f6040890162004ab1565b945062004b1f6060890162004ab1565b935062004b2f6080890162004ab1565b925060a088015160ff8116811462004b45575f80fd5b60c08901519092506200466a81620043d8565b5f81518084525f5b8181101562004b7e5760208185018101518683018201520162004b60565b505f602082860101526020601f19601f83011685010191505092915050565b6001600160a01b0386811682528515156020830152604082018590528316606082015260a0608082018190525f90620026999083018462004b58565b6001600160a01b0385168152610100810162004bf9602083018662004a45565b60c082019390935260e0015292915050565b5f805f806080858703121562004c1f575f80fd5b505082516020840151604085015160609095015191969095509092509050565b60a081525f62004c5360a083018862004b58565b828103602084015262004c67818862004b58565b604084018790526001600160a01b038616606085015283810360808501529050620041b2818562004b58565b5f60018060a01b03808a1683528089166020840152508660408301528560608301528460808301528360a083015260e060c083015262001a6b60e083018462004b58565b5f60ff83168062004cec5762004cec62004752565b8060ff8416069150509291505056fe60a060405234801562000010575f80fd5b5060405162000fec38038062000fec8339810160408190526200003391620001c1565b818585600362000044838262000300565b50600462000053828262000300565b5050506001600160a01b0381166200008457604051631e4fbdf760e01b81525f600482015260240160405180910390fd5b6200008f81620000af565b5060808390526006620000a3828262000300565b505050505050620003cc565b600580546001600160a01b038381166001600160a01b0319831681179093556040519116919082907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0905f90a35050565b634e487b7160e01b5f52604160045260245ffd5b5f82601f83011262000124575f80fd5b81516001600160401b038082111562000141576200014162000100565b604051601f8301601f19908116603f011681019082821181831017156200016c576200016c62000100565b816040528381526020925086602085880101111562000189575f80fd5b5f91505b83821015620001ac57858201830151818301840152908201906200018d565b5f602085830101528094505050505092915050565b5f805f805f60a08688031215620001d6575f80fd5b85516001600160401b0380821115620001ed575f80fd5b620001fb89838a0162000114565b9650602088015191508082111562000211575f80fd5b6200021f89838a0162000114565b604089015160608a0151919750955091506001600160a01b038216821462000245575f80fd5b6080880151919350808211156200025a575f80fd5b50620002698882890162000114565b9150509295509295909350565b600181811c908216806200028b57607f821691505b602082108103620002aa57634e487b7160e01b5f52602260045260245ffd5b50919050565b601f821115620002fb57805f5260205f20601f840160051c81016020851015620002d75750805b601f840160051c820191505b81811015620002f8575f8155600101620002e3565b50505b505050565b81516001600160401b038111156200031c576200031c62000100565b62000334816200032d845462000276565b84620002b0565b602080601f8311600181146200036a575f8415620003525750858301515b5f19600386901b1c1916600185901b178555620003c4565b5f85815260208120601f198616915b828110156200039a5788860151825594840194600190910190840162000379565b5085821015620003b857878501515f19600388901b60f8161c191681555b505060018460011b0185555b505050505050565b608051610c00620003ec5f395f818161025801526104270152610c005ff3fe608060405234801561000f575f80fd5b506004361061011c575f3560e01c8063715018a6116100a9578063af35c6c71161006e578063af35c6c71461023e578063bef97c8714610246578063d5abeb0114610253578063dd62ed3e1461027a578063f2fde38b146102b2575f80fd5b8063715018a6146101ed57806379cc6790146101f55780638da5cb5b1461020857806395d89b4114610223578063a9059cbb1461022b575f80fd5b806323b872dd116100ef57806323b872dd1461017b578063313ce5671461018e57806340c10f191461019d57806342966c68146101b257806370a08231146101c5575f80fd5b806303ee438c1461012057806306fdde031461013e578063095ea7b31461014657806318160ddd14610169575b5f80fd5b6101286102c5565b6040516101359190610a43565b60405180910390f35b610128610351565b610159610154366004610aaa565b6103e1565b6040519015158152602001610135565b6002545b604051908152602001610135565b610159610189366004610ad2565b6103fa565b60405160128152602001610135565b6101b06101ab366004610aaa565b61041d565b005b6101b06101c0366004610b0b565b6104b0565b61016d6101d3366004610b22565b6001600160a01b03165f9081526020819052604090205490565b6101b06104c5565b6101b0610203366004610aaa565b6104d8565b6005546040516001600160a01b039091168152602001610135565b610128610530565b610159610239366004610aaa565b61053f565b6101b061054c565b6007546101599060ff1681565b61016d7f000000000000000000000000000000000000000000000000000000000000000081565b61016d610288366004610b42565b6001600160a01b039182165f90815260016020908152604080832093909416825291909152205490565b6101b06102c0366004610b22565b6105d0565b600680546102d290610b73565b80601f01602080910402602001604051908101604052809291908181526020018280546102fe90610b73565b80156103495780601f1061032057610100808354040283529160200191610349565b820191905f5260205f20905b81548152906001019060200180831161032c57829003601f168201915b505050505081565b60606003805461036090610b73565b80601f016020809104026020016040519081016040528092919081815260200182805461038c90610b73565b80156103d75780601f106103ae576101008083540402835291602001916103d7565b820191905f5260205f20905b8154815290600101906020018083116103ba57829003601f168201915b5050505050905090565b5f336103ee81858561060a565b60019150505b92915050565b5f3361040785828561061c565b610412858585610698565b506001949350505050565b6104256106f5565b7f00000000000000000000000000000000000000000000000000000000000000008161045060025490565b61045a9190610bab565b11156104a25760405162461bcd60e51b815260206004820152601260248201527145786365656473206d617820737570706c7960701b60448201526064015b60405180910390fd5b6104ac8282610722565b5050565b6104b86106f5565b6104c23382610756565b50565b6104cd6106f5565b6104d65f61078a565b565b6104e06106f5565b60075460ff16156105265760405162461bcd60e51b815260206004820152601060248201526f151c98591a5b99c81b5a59dc985d195960821b6044820152606401610499565b6104ac8282610756565b60606004805461036090610b73565b5f336103ee818585610698565b6105546106f5565b60075460ff16156105995760405162461bcd60e51b815260206004820152600f60248201526e105b1c9958591e48195b98589b1959608a1b6044820152606401610499565b6007805460ff191660011790556040517feadb24812ab3c9a55c774958184293ebdb6c7f6a2dbab11f397d80c86feb65d3905f90a1565b6105d86106f5565b6001600160a01b03811661060157604051631e4fbdf760e01b81525f6004820152602401610499565b6104c28161078a565b61061783838360016107db565b505050565b6001600160a01b038381165f908152600160209081526040808320938616835292905220545f19811015610692578181101561068457604051637dc7a0d960e11b81526001600160a01b03841660048201526024810182905260448101839052606401610499565b61069284848484035f6107db565b50505050565b6001600160a01b0383166106c157604051634b637e8f60e11b81525f6004820152602401610499565b6001600160a01b0382166106ea5760405163ec442f0560e01b81525f6004820152602401610499565b6106178383836108ad565b6005546001600160a01b031633146104d65760405163118cdaa760e01b8152336004820152602401610499565b6001600160a01b03821661074b5760405163ec442f0560e01b81525f6004820152602401610499565b6104ac5f83836108ad565b6001600160a01b03821661077f57604051634b637e8f60e11b81525f6004820152602401610499565b6104ac825f836108ad565b600580546001600160a01b038381166001600160a01b0319831681179093556040519116919082907f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0905f90a35050565b6001600160a01b0384166108045760405163e602df0560e01b81525f6004820152602401610499565b6001600160a01b03831661082d57604051634a1406b160e11b81525f6004820152602401610499565b6001600160a01b038085165f908152600160209081526040808320938716835292905220829055801561069257826001600160a01b0316846001600160a01b03167f8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b9258460405161089f91815260200190565b60405180910390a350505050565b6001600160a01b038316158015906108cd57506001600160a01b03821615155b156109175760075460ff166109175760405162461bcd60e51b815260206004820152601060248201526f151c985b9cd9995c9cc81b1bd8dad95960821b6044820152606401610499565b6106178383836001600160a01b038316610947578060025f82825461093c9190610bab565b909155506109b79050565b6001600160a01b0383165f90815260208190526040902054818110156109995760405163391434e360e21b81526001600160a01b03851660048201526024810182905260448101839052606401610499565b6001600160a01b0384165f9081526020819052604090209082900390555b6001600160a01b0382166109d3576002805482900390556109f1565b6001600160a01b0382165f9081526020819052604090208054820190555b816001600160a01b0316836001600160a01b03167fddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef83604051610a3691815260200190565b60405180910390a3505050565b5f602080835283518060208501525f5b81811015610a6f57858101830151858201604001528201610a53565b505f604082860101526040601f19601f8301168501019250505092915050565b80356001600160a01b0381168114610aa5575f80fd5b919050565b5f8060408385031215610abb575f80fd5b610ac483610a8f565b946020939093013593505050565b5f805f60608486031215610ae4575f80fd5b610aed84610a8f565b9250610afb60208501610a8f565b9150604084013590509250925092565b5f60208284031215610b1b575f80fd5b5035919050565b5f60208284031215610b32575f80fd5b610b3b82610a8f565b9392505050565b5f8060408385031215610b53575f80fd5b610b5c83610a8f565b9150610b6a60208401610a8f565b90509250929050565b600181811c90821680610b8757607f821691505b602082108103610ba557634e487b7160e01b5f52602260045260245ffd5b50919050565b808201808211156103f457634e487b7160e01b5f52601160045260245ffdfea264697066735822122090ddc87471e0ddf973a593ecb42949413d62fd9a4d0b7b7eed4e63589596f38964736f6c63430008180033a26469706673582212208ce2578db6b885d561a8cf8972d33ba798a4d477ffa5597d3f7e9b364669082264736f6c63430008180033",
    "sourceMap": "538:40541:43:-:0;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;36518:10;-1:-1:-1;;;;;36540:4:43;36518:27;;36510:60;;;;-1:-1:-1;;;36510:60:43;;216:2:63;36510:60:43;;;198:21:63;255:2;235:18;;;228:30;-1:-1:-1;;;274:18:63;;;267:50;334:18;;36510:60:43;;;;;;;;;538:40541;;;;;5277:51;;;;;;;;;;-1:-1:-1;5277:51:43;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;1055:14:63;;1048:22;1030:41;;1018:2;1003:18;5277:51:43;;;;;;;;37738:261;;;;;;;;;;-1:-1:-1;37738:261:43;;;;;:::i;:::-;;:::i;40392:291::-;;;;;;;;;;-1:-1:-1;40392:291:43;;;;;:::i;:::-;;:::i;:::-;;;1413:25:63;;;1401:2;1386:18;40392:291:43;1267:177:63;40689:388:43;;;;;;;;;;-1:-1:-1;40689:388:43;;;;;:::i;:::-;;:::i;:::-;;;;1876:25:63;;;1932:2;1917:18;;1910:34;;;;1849:18;40689:388:43;1702:248:63;16951:162:43;;;;;;:::i;:::-;;:::i;35048:292::-;;;;;;;;;;-1:-1:-1;35048:292:43;;;;;:::i;:::-;;:::i;38950:250::-;;;;;;;;;;-1:-1:-1;38950:250:43;;;;;:::i;:::-;;:::i;2912:27::-;;;;;;;;;;;;;;;;6897:35;;;;;;;;;;;;;;;;38222:573;;;;;;;;;;-1:-1:-1;38222:573:43;;;;;:::i;:::-;;:::i;40226:65::-;;;;;;;;;;;;;:::i;8439:28::-;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;;3235:32:63;;;3217:51;;3205:2;3190:18;8439:28:43;3055:219:63;37335:214:43;;;;;;;;;;-1:-1:-1;37335:214:43;;;;;:::i;:::-;;:::i;25626:2387::-;;;;;;;;;;-1:-1:-1;25626:2387:43;;;;;:::i;:::-;;:::i;3072:49::-;;;;;;;;;;-1:-1:-1;3072:49:43;;;;;:::i;:::-;;;;;;;;;;;;;;;;7300:45;;;;;;;;;;-1:-1:-1;7300:45:43;;;;;:::i;:::-;;;;;;;;;;;;;;2945:47;;;;;;;;;;-1:-1:-1;2945:47:43;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;;2945:47:43;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;4381:44::-;;;;;;;;;;-1:-1:-1;4381:44:43;;;;;:::i;:::-;;;;;;;;;;;;;;1726:84:33;;;;;;;;;;-1:-1:-1;1796:7:33;;-1:-1:-1;;;1796:7:33;;;;1726:84;;21912:245:43;;;;;;;;;;-1:-1:-1;21912:245:43;;;;;:::i;:::-;;:::i;3144:35::-;;;;;;;;;;-1:-1:-1;3144:35:43;;;;-1:-1:-1;;;;;3144:35:43;;;11539:141;;;;;;;;;;-1:-1:-1;11539:141:43;;;;;:::i;:::-;;:::i;35469:318::-;;;;;;;;;;-1:-1:-1;35469:318:43;;;;;:::i;:::-;;:::i;21585:238::-;;;;;;;;;;-1:-1:-1;21585:238:43;;;;;:::i;:::-;;:::i;2293:101:20:-;;;;;;;;;;;;;:::i;3607:48:43:-;;;;;;;;;;;;3651:4;3607:48;;6647:60;;;;;;;;;;;;;;;2244:229:21;;;;;;;;;;;;;:::i;7351:41:43:-;;;;;;;;;;-1:-1:-1;7351:41:43;;;;;:::i;:::-;;;;;;;;;;;;-1:-1:-1;;;;;7351:41:43;;;40159:61;;;;;;;;;;;;;:::i;8177:53::-;;;;;;;;;;-1:-1:-1;8177:53:43;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;;8177:53:43;;;;;;;;;;;;;;;;-1:-1:-1;;;;;6319:32:63;;;6301:51;;6383:2;6368:18;;6361:34;;;;6411:18;;;6404:34;;;;6469:2;6454:18;;6447:34;6512:3;6497:19;;6490:35;6339:3;6541:19;;6534:35;6288:3;6273:19;8177:53:43;6014:561:63;1638:85:20;;;;;;;;;;-1:-1:-1;1684:7:20;1710:6;-1:-1:-1;;;;;1710:6:20;1638:85;;16572:163:43;;;;;;;;;;-1:-1:-1;16572:163:43;;;;;:::i;:::-;;:::i;11883:765::-;;;;;;;;;;-1:-1:-1;11883:765:43;;;;;:::i;:::-;;:::i;33019:1624::-;;;;;;;;;;-1:-1:-1;33019:1624:43;;;;;:::i;:::-;;:::i;7804:45::-;;;;;;;;;;-1:-1:-1;7804:45:43;;;;;:::i;:::-;;;;;;;;;;;;;;39425:424;;;;;;;;;;-1:-1:-1;39425:424:43;;;;;:::i;:::-;;:::i;3185:28::-;;;;;;;;;;;;;;;;4991:64;;;;;;;;;;-1:-1:-1;4991:64:43;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;3369:42;;;;;;;;;;;;3407:4;3369:42;;24019:934;;;;;;;;;;-1:-1:-1;24019:934:43;;;;;:::i;:::-;;:::i;4577:47::-;;;;;;;;;;-1:-1:-1;4577:47:43;;;;;:::i;:::-;;;;;;;;;;;;;;5479:59;;;;;;;;;;;;779:5:42;5479:59:43;;;;;9060:8:63;9048:21;;;9030:40;;9018:2;9003:18;5479:59:43;8886:190:63;1232:99:21;;;;;;;;;;-1:-1:-1;1311:13:21;;-1:-1:-1;;;;;1311:13:21;1232:99;;36870:259:43;;;;;;;;;;-1:-1:-1;36870:259:43;;;;;:::i;:::-;;:::i;2998:68::-;;;;;;;;;;-1:-1:-1;2998:68:43;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;1649:178:21;;;;;;;;;;-1:-1:-1;1649:178:21;;;;;:::i;:::-;;:::i;32330:470:43:-;;;;;;;;;;-1:-1:-1;32330:470:43;;;;;:::i;:::-;;:::i;28483:706::-;;;;;;;;;;-1:-1:-1;28483:706:43;;;;;:::i;:::-;;:::i;6840:51::-;;;;;;;;;;;;6887:4;6840:51;;37738:261;1531:13:20;:11;:13::i;:::-;6887:4:43::1;37826:8;:32;;37818:59;;;::::0;-1:-1:-1;;;37818:59:43;;10152:2:63;37818:59:43::1;::::0;::::1;10134:21:63::0;10191:2;10171:18;;;10164:30;-1:-1:-1;;;10210:18:63;;;10203:44;10264:18;;37818:59:43::1;9950:338:63::0;37818:59:43::1;37920:20;::::0;37892:59:::1;::::0;;1876:25:63;;;1932:2;1917:18;;1910:34;;;37892:59:43::1;::::0;1849:18:63;37892:59:43::1;;;;;;;37961:20;:31:::0;37738:261::o;40392:291::-;40456:7;40505:19;;;:8;:19;;;;;;;40577:17;;;;40608:24;;;;40646:20;;;;40505:19;;40541:135;;:22;:135::i;:::-;40534:142;40392:291;-1:-1:-1;;;40392:291:43:o;40689:388::-;40767:12;40834:19;;;:8;:19;;;;;;;40913:17;;;;40952:24;;;;40978:20;;;;40767:12;;40870:138;;40913:17;40932:6;;40952:24;40870:29;:138::i;:::-;41032:29;;;;40863:145;;-1:-1:-1;41065:5:43;;41025:36;;40863:145;41025:36;:::i;:::-;41024:46;;;;:::i;:::-;41018:52;;40794:283;40689:388;;;;;:::o;16951:162::-;3023:21:34;:19;:21::i;:::-;1350:19:33::1;:17;:19::i;:::-;17066:40:43::2;17071:9;17082:6;17090:9;17101:4;17066;:40::i;:::-;3065:20:34::0;:18;:20::i;:::-;16951:162:43;;:::o;35048:292::-;35108:14;3023:21:34;:19;:21::i;:::-;-1:-1:-1;;;;;;35143:25:43;::::1;;::::0;;;:9:::1;:25;::::0;;;;;;;35169:10:::1;35143:37:::0;;;;;;;;;35190:41;;;35241:34:::1;::::0;35143:25;;:37;35241:7:::1;:34::i;:::-;35290:43;::::0;1413:25:63;;;35314:10:43::1;::::0;-1:-1:-1;;;;;35290:43:43;::::1;::::0;::::1;::::0;1401:2:63;1386:18;35290:43:43::1;;;;;;;;3065:20:34::0;:18;:20::i;:::-;35048:292:43;;;:::o;38950:250::-;1531:13:20;:11;:13::i;:::-;-1:-1:-1;;;;;39048:19:43;::::1;39040:50;;;::::0;-1:-1:-1;;;39040:50:43;;11057:2:63;39040:50:43::1;::::0;::::1;11039:21:63::0;11096:2;11076:18;;;11069:30;-1:-1:-1;;;11115:18:63;;;11108:48;11173:18;;39040:50:43::1;10855:342:63::0;39040:50:43::1;-1:-1:-1::0;;;;;39100:26:43;::::1;;::::0;;;:19:::1;:26;::::0;;;;;;;;:36;;-1:-1:-1;;39100:36:43::1;::::0;::::1;;::::0;;::::1;::::0;;;39151:42;;1030:41:63;;;39151:42:43::1;::::0;1003:18:63;39151:42:43::1;;;;;;;38950:250:::0;;:::o;38222:573::-;1531:13:20;:11;:13::i;:::-;38345:1:43::1;38314:19;;::::0;::::1;:6:::0;:19:::1;:::i;:::-;-1:-1:-1::0;;;;;38314:33:43::1;::::0;38306:64:::1;;;::::0;-1:-1:-1;;;38306:64:43;;11057:2:63;38306:64:43::1;::::0;::::1;11039:21:63::0;11096:2;11076:18;;;11069:30;-1:-1:-1;;;11115:18:63;;;11108:48;11173:18;;38306:64:43::1;10855:342:63::0;38306:64:43::1;38388:19;:40;38408:19;;::::0;::::1;:6:::0;:19:::1;:::i;:::-;-1:-1:-1::0;;;;;38388:40:43::1;::::0;;::::1;::::0;::::1;::::0;;;;;;-1:-1:-1;38388:40:43;;::::1;;38380:78;;;::::0;-1:-1:-1;;;38380:78:43;;11404:2:63;38380:78:43::1;::::0;::::1;11386:21:63::0;11443:2;11423:18;;;11416:30;-1:-1:-1;;;11462:18:63;;;11455:55;11527:18;;38380:78:43::1;11202:349:63::0;38380:78:43::1;38468:102;38483:6;:16;;;38501:6;:16;;;38519:6;:12;;;38533:6;:15;;;38550:6;:19;;;38468:14;:102::i;:::-;38617:6:::0;38580:13:::1;:34;38594:19;;::::0;::::1;38617:6:::0;38594:19:::1;:::i;:::-;-1:-1:-1::0;;;;;38580:34:43::1;::::0;;::::1;::::0;::::1;::::0;;;;;;-1:-1:-1;38580:34:43;:43:::1;::::0;:34;:43:::1;:::i;:::-;-1:-1:-1::0;38638:150:43::1;::::0;-1:-1:-1;38671:19:43::1;;::::0;::::1;:6:::0;:19:::1;:::i;:::-;38710:16;38638:150:::0;;-1:-1:-1;;;;;6319:32:63;;;6301:51;;38692:16:43::1;::::0;;::::1;;6368:18:63::0;;;6361:34;38710:16:43;;::::1;;6411:18:63::0;;;6404:34;38728:12:43::1;::::0;;::::1;;6454:18:63::0;;;6447:34;38742:15:43::1;::::0;;::::1;;6497:19:63::0;;;6490:35;38759:19:43::1;::::0;;::::1;;6541::63::0;;;6534:35;6288:3;6273:19;38638:150:43::1;;;;;;;38222:573:::0;:::o;40226:65::-;1531:13:20;:11;:13::i;:::-;40274:10:43::1;:8;:10::i;:::-;40226:65::o:0;37335:214::-;1531:13:20;:11;:13::i;:::-;3407:4:43::1;37414:6;:21;;37406:46;;;::::0;-1:-1:-1;;;37406:46:43;;12407:2:63;37406:46:43::1;::::0;::::1;12389:21:63::0;12446:2;12426:18;;;12419:30;-1:-1:-1;;;12465:18:63;;;12458:42;12517:18;;37406:46:43::1;12205:336:63::0;37406:46:43::1;37488:13;::::0;37467:43:::1;::::0;;1876:25:63;;;1932:2;1917:18;;1910:34;;;37467:43:43::1;::::0;1849:18:63;37467:43:43::1;;;;;;;37520:13;:22:::0;37335:214::o;25626:2387::-;3023:21:34;:19;:21::i;:::-;25694:27:43::1;25724:19:::0;;;:8:::1;:19;::::0;;;;25778:22:::1;25761:13;::::0;::::1;::::0;::::1;;:39;::::0;::::1;;;;;;:::i;:::-;;25753:73;;;::::0;-1:-1:-1;;;25753:73:43;;12748:2:63;25753:73:43::1;::::0;::::1;12730:21:63::0;12787:2;12767:18;;;12760:30;-1:-1:-1;;;12806:18:63;;;12799:51;12867:18;;25753:73:43::1;12546:345:63::0;25753:73:43::1;25837:21;25861:24;25877:7;25861:15;:24::i;:::-;25837:48;;25895:13;25911:89;25934:7;:17;;;25953:7;:14;;:24;;;25979:7;:14;;:20;;;25911:22;:89::i;:::-;25895:105:::0;-1:-1:-1;26010:19:43::1;26032:54;26044:13:::0;6637:3:::1;1118:25:41;991:4;::::0;1118:25:::1;:::i;:::-;6609:24:43;::::0;6630:3:::1;6609:24;:::i;:::-;6608:32;;;;:::i;:::-;26080:5;26032:11;:54::i;:::-;26010:76;;26097:35;26135:26;26146:7;26155:5;26135:10;:26::i;:::-;26212:13;::::0;::::1;:37:::0;;-1:-1:-1;;26212:37:43::1;26228:21;26212:37;::::0;;26277:9:::1;::::0;;::::1;::::0;-1:-1:-1;;;;;26259:29:43::1;-1:-1:-1::0;26259:29:43;;;:9:::1;:29:::0;;;;;;:46;;26097:64;;-1:-1:-1;26292:13:43;;26259:29;;-1:-1:-1;26259:46:43::1;::::0;26292:13;;26259:46:::1;:::i;:::-;;;;;;;;26316:1;:7;;;-1:-1:-1::0;;;;;26316:23:43::1;;:25;;;;;;;;;;;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;26568:12;26605:1;:7;;;-1:-1:-1::0;;;;;26605:19:43::1;;:21;;;;;;;;;;;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;26583:1;:7;;;-1:-1:-1::0;;;;;26583:17:43::1;;:19;;;;;;;;;;;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;:43;;;;:::i;:::-;26568:58;;26654:4;26640:11;:18;26636:42;;;26674:4;26660:18;;26636:42;26709:1;26693:13;:17;:36;;;;;26728:1;26714:11;:15;26693:36;26689:972;;;26745:7:::0;;:40:::1;::::0;-1:-1:-1;;;26745:40:43;;26766:4:::1;26745:40;::::0;::::1;13392:51:63::0;13459:18;;;13452:34;;;-1:-1:-1;;;;;26745:12:43;;::::1;::::0;::::1;::::0;13365:18:63;;26745:40:43::1;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;26800:10;26812::::0;26826:26:::1;26850:1;26826:23;:26::i;:::-;26944:17;::::0;::::1;::::0;26875:87:::1;::::0;-1:-1:-1;;;26875:87:43;;-1:-1:-1;;;;;13782:15:63;;;26875:87:43::1;::::0;::::1;13764:34:63::0;13834:15;;;13814:18;;;13807:43;779:5:42::1;13866:18:63::0;;;13859:49;13944:15;;;13924:18;;;13917:43;26799:53:43;;-1:-1:-1;26799:53:43;;-1:-1:-1;26875:15:43::1;:50;::::0;::::1;::::0;13698:19:63;;26875:87:43::1;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1::0;;;;;26866:96:43::1;:6;::::0;::::1;:96:::0;26976:33:::1;26866:1:::0;26995:13;26976:15:::1;:33::i;:::-;27027:55;27041:9;27052:1;27055:11;27068:13;27027;:55::i;:::-;27086:1;27027:60:::0;27023:628:::1;;27179:21;::::0;;;:10:::1;:21;::::0;;;;;;;:35;;;27250:7;;-1:-1:-1;;;;;27232:27:43::1;::::0;;:9:::1;:27:::0;;;;;:42;;27203:11;;27179:21;27232:42:::1;::::0;27203:11;;27232:42:::1;:::i;:::-;::::0;;;-1:-1:-1;;27297:41:43::1;::::0;1413:25:63;;;27315:9:43;;27297:41:::1;::::0;1401:2:63;1386:18;27297:41:43::1;;;;;;;27023:628;;;27542:7:::0;;:32:::1;::::0;-1:-1:-1;;;27542:32:43;;27568:4:::1;27542:32;::::0;::::1;3217:51:63::0;27521:18:43::1;::::0;-1:-1:-1;;;;;27542:17:43::1;::::0;::::1;::::0;3190:18:63;;27542:32:43::1;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;27521:53:::0;-1:-1:-1;27596:14:43;;27592:44:::1;;27612:7:::0;;:24:::1;::::0;-1:-1:-1;;;27612:24:43;;::::1;::::0;::::1;1413:25:63::0;;;-1:-1:-1;;;;;27612:12:43;;::::1;::::0;::::1;::::0;1386:18:63;;27612:24:43::1;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;27592:44;27359:292;27023:628;26731:930;;26689:972;27979:1;:7;;;-1:-1:-1::0;;;;;27979:25:43::1;;:27;;;;;;;;;;;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;25684:2329;;;;;;3065:20:34::0;:18;:20::i;:::-;25626:2387:43;:::o;21912:245::-;3023:21:34;:19;:21::i;:::-;22029:11:43::1;22044:43;22050:9;22061:6;22069:11;22082:4;22044:5;:43::i;:::-;22097:18;::::0;-1:-1:-1;;;22097:18:43;;::::1;::::0;::::1;1413:25:63::0;;;22026:61:43;;-1:-1:-1;22097:4:43::1;-1:-1:-1::0;;;;;22097:13:43::1;::::0;-1:-1:-1;22097:13:43::1;::::0;1386:18:63;;22097::43::1;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;::::0;::::1;;;;;;;;;22125:25;22134:10;22146:3;22125:8;:25::i;:::-;22016:141;3065:20:34::0;:18;:20::i;:::-;21912:245:43;;;:::o;11539:141::-;11620:17;1350:19:33;:17;:19::i;:::-;11656:17:43::1;;11671:1:::0;11656:17:::1;:::i;:::-;:14;:17::i;:::-;11649:24:::0;11539:141;-1:-1:-1;;11539:141:43:o;35469:318::-;35541:14;3023:21:34;:19;:21::i;:::-;-1:-1:-1;;;;;;35576:28:43;;::::1;;::::0;;;:12:::1;:28;::::0;;;;;;35614:32;;;35671:20:::1;::::0;35576:28;;35656:44:::1;::::0;35597:5;;35671:20:::1;35576:28:::0;35656:7:::1;:44::i;:::-;35751:20;::::0;35715:65:::1;::::0;1413:25:63;;;-1:-1:-1;;;;;35751:20:43;;::::1;::::0;35715:65;::::1;::::0;::::1;::::0;1401:2:63;1386:18;35715:65:43::1;1267:177:63::0;21585:238:43;3023:21:34;:19;:21::i;:::-;21694:14:43::1;21710:11:::0;21725:44:::1;21731:9;21742:6;21750:11;21763:5;21725;:44::i;:::-;21693:76:::0;;-1:-1:-1;21693:76:43;-1:-1:-1;21779:37:43::1;-1:-1:-1::0;;;;;21779:20:43;::::1;21800:10;21693:76:::0;21779:20:::1;:37::i;:::-;21683:140;;3065:20:34::0;:18;:20::i;2293:101:20:-;1531:13;:11;:13::i;:::-;2357:30:::1;2384:1;2357:18;:30::i;2244:229:21:-:0;1311:13;;735:10:31;;-1:-1:-1;;;;;1311:13:21;2339:24;;2335:96;;2386:34;;-1:-1:-1;;;2386:34:21;;-1:-1:-1;;;;;3235:32:63;;2386:34:21;;;3217:51:63;3190:18;;2386:34:21;3055:219:63;2335:96:21;2440:26;2459:6;2440:18;:26::i;40159:61:43:-;1531:13:20;:11;:13::i;:::-;40205:8:43::1;:6;:8::i;16572:163::-:0;3023:21:34;:19;:21::i;:::-;1350:19:33::1;:17;:19::i;:::-;16689:39:43::2;16694:9;16705:6;16713:7;16722:5;16689:4;:39::i;:::-;3065:20:34::0;:18;:20::i;11883:765:43:-;12066:17;1350:19:33;:17;:19::i;:::-;-1:-1:-1;;;;;12119:27:43;;::::1;12095:21;12119:27:::0;;;:13:::1;:27;::::0;;;;;;;;12095:51;;::::1;::::0;::::1;::::0;;;;;;::::1;::::0;;;;;::::1;::::0;;;::::1;::::0;;;;::::1;::::0;::::1;::::0;;;;;;;;::::1;::::0;::::1;::::0;;;;;::::1;::::0;::::1;::::0;;;;;::::1;::::0;;::::1;::::0;;;;;12156:57:::1;;;::::0;-1:-1:-1;;;12156:57:43;;16941:2:63;12156:57:43::1;::::0;::::1;16923:21:63::0;16980:2;16960:18;;;16953:30;-1:-1:-1;;;16999:18:63;;;16992:46;17055:18;;12156:57:43::1;16739:340:63::0;12156:57:43::1;12258:373;::::0;;;::::1;;::::0;::::1;::::0;;::::1;;::::0;;;;;;;::::1;::::0;::::1;::::0;;;12230:411:::1;::::0;12258:373;;;12296:4;;;;;;12258:373;;12296:4;;;;12258:373;::::1;;::::0;::::1;::::0;;;;-1:-1:-1;;;12258:373:43;;;-1:-1:-1;12258:373:43::1;::::0;;::::1;;::::0;::::1;::::0;;::::1;::::0;::::1;::::0;;;;;;;;;;;;::::1;::::0;;12326:6;;;;;;12258:373;::::1;12326:6:::0;;;;12258:373;::::1;;::::0;::::1;::::0;;;;-1:-1:-1;;;12258:373:43;;;-1:-1:-1;12258:373:43::1;::::0;;::::1;;::::0;::::1;::::0;;::::1;::::0;::::1;::::0;;;;;;;;;;;;::::1;::::0;;12363:11;;;;;;12258:373;::::1;12363:11:::0;;;;12258:373;::::1;;::::0;::::1;::::0;;;;-1:-1:-1;;;12258:373:43;;;-1:-1:-1;12258:373:43::1;12403:11:::0;;::::1;::::0;12258:373;;::::1;::::0;12446:14;;-1:-1:-1;;;;;12258:373:43::1;::::0;;;;;;;;12489:11;::::1;::::0;12258:373;;;;;;;;12525:7;::::1;::::0;12258:373;;;;;;;;12560:10;::::1;::::0;12258:373;;;;;;;;12602:14;::::1;::::0;12258:373;;;;;12230:14:::1;:411::i;:::-;12223:418:::0;11883:765;-1:-1:-1;;;;;;;;;11883:765:43:o;33019:1624::-;33090:17;33109:19;3023:21:34;:19;:21::i;:::-;33140:27:43::1;33170:19:::0;;;:8:::1;:19;::::0;;;;;;;;33207:13:::1;::::0;::::1;::::0;::::1;;:38;::::0;::::1;;;;;;:::i;:::-;;:68;;;;-1:-1:-1::0;33249:21:43::1;::::0;;;:10:::1;:21;::::0;;;;;:26;::::1;33207:68;33199:92;;;::::0;-1:-1:-1;;;33199:92:43;;17286:2:63;33199:92:43::1;::::0;::::1;17268:21:63::0;17325:2;17305:18;;;17298:30;-1:-1:-1;;;17344:18:63;;;17337:41;17395:18;;33199:92:43::1;17084:335:63::0;33199:92:43::1;33358:76;::::0;;;;::::1;::::0;;:21:::1;33383::::0;;;:10:::1;:21;::::0;;;;;;;33358:76;;33406:27;;;:16:::1;:27:::0;;;;;;33358:76;;::::1;::::0;;;;;:21;;33484:440:::1;33504:1;33500;:5;:20;;;;;33509:3;33513:1;33509:6;;;;;;;:::i;:::-;;;;::::0;:11;::::1;33500:20;33484:440;;;33542:10;33554::::0;33568:15:::1;-1:-1:-1::0;;;;;33568:23:43::1;;33609:246;;;;;;;;33682:3;33686:1;33682:6;;;;;;;:::i;:::-;;::::0;;::::1;::::0;;;::::1;::::0;33609:246;;33729:4:::1;33609:246:::0;;::::1;::::0;33768:17:::1;33609:246:::0;;;;;;;;;;;;;;33568:301;;-1:-1:-1;;;;;;33568:301:43::1;::::0;;;;;;17785:13:63;;33568:301:43::1;::::0;::::1;17767:32:63::0;17847:17;;;17841:24;-1:-1:-1;;;;;17837:50:63;17815:20;;;17808:80;17923:17;;17917:24;18032:21;;18010:20;;;18003:51;18102:17;;;;18096:24;18092:33;;;18070:20;;;18063:63;17739:19;;33568:301:43::1;::::0;::::1;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;33541:328:::0;;-1:-1:-1;33541:328:43;-1:-1:-1;33883:8:43::1;33541:328:::0;33883:8;::::1;:::i;:::-;::::0;-1:-1:-1;33905:8:43::1;33911:2:::0;33905:8;::::1;:::i;:::-;;;33527:397;;33522:3;;;;:::i;:::-;;;33484:440;;;-1:-1:-1::0;33994:27:43::1;::::0;::::1;::::0;33962:20;;-1:-1:-1;;;;;33994:27:43;;::::1;33962:20:::0;::::1;33954:68;::::0;34059:35:::1;;34087:2;34091;34059:35;;;34076:2;34080;34059:35;34142:28;::::0;::::1;::::0;34032:62;;-1:-1:-1;34032:62:43;-1:-1:-1;34105:21:43::1;::::0;34174:5:::1;::::0;34130:40:::1;::::0;34032:62;34130:40:::1;:::i;:::-;34129:50;;;;:::i;:::-;34105:74;;34189:23;34262:5;34230:7;:14;;:28;;;34216:11;:42;;;;:::i;:::-;34215:52;;;;:::i;:::-;34297:20:::0;;34320:22:::1;::::0;::::1;::::0;34189:78;;-1:-1:-1;34277:92:43::1;::::0;-1:-1:-1;;;;;34297:20:43;;::::1;::::0;34320:22:::1;34344:13:::0;34359:9;34277:11:::1;:92::i;:::-;34399:27;::::0;::::1;::::0;34429:22:::1;::::0;::::1;::::0;34379:103:::1;::::0;-1:-1:-1;;;;;34399:27:43;;::::1;::::0;34429:22:::1;34453:15:::0;34470:11;34379::::1;:103::i;:::-;34527:9:::0;34498:138:::1;34538:25;34550:13:::0;34538:9;:25:::1;:::i;:::-;34565:29;34579:15:::0;34565:11;:29:::1;:::i;:::-;34498:138;::::0;;18758:25:63;;;18814:2;18799:18;;18792:34;;;;18842:18;;18835:34;;;18900:2;18885:18;;18878:34;;;18745:3;18730:19;34498:138:43::1;;;;;;;33130:1513;;;;;;;3065:20:34::0;:18;:20::i;:::-;33019:1624:43;;;:::o;39425:424::-;3023:21:34;:19;:21::i;:::-;1531:13:20::1;:11;:13::i;:::-;-1:-1:-1::0;;;;;39516:16:43;::::2;39508:43;;;::::0;-1:-1:-1;;;39508:43:43;;19125:2:63;39508:43:43::2;::::0;::::2;19107:21:63::0;19164:2;19144:18;;;19137:30;-1:-1:-1;;;19183:18:63;;;19176:44;19237:18;;39508:43:43::2;18923:338:63::0;39508:43:43::2;39579:30;::::0;-1:-1:-1;;;39579:30:43;;39603:4:::2;39579:30;::::0;::::2;3217:51:63::0;39561:15:43::2;::::0;-1:-1:-1;;;;;39579:15:43;::::2;::::0;::::2;::::0;3190:18:63;;39579:30:43::2;;;;;;;;;;;;;;;;;::::0;::::2;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1::0;;;;;39634:25:43;::::2;39619:12;39634:25:::0;;;:9:::2;:25;::::0;;;;;39561:48;;-1:-1:-1;39677:14:43;;::::2;39669:43;;;::::0;-1:-1:-1;;;39669:43:43;;19468:2:63;39669:43:43::2;::::0;::::2;19450:21:63::0;19507:2;19487:18;;;19480:30;-1:-1:-1;;;19526:18:63;;;19519:46;19582:18;;39669:43:43::2;19266:340:63::0;39669:43:43::2;39723:14;39740;39750:4:::0;39740:7;:14:::2;:::i;:::-;39723:31:::0;-1:-1:-1;39764:30:43::2;-1:-1:-1::0;;;;;39764:18:43;::::2;39783:2:::0;39723:31;39764:18:::2;:30::i;:::-;39831:2;-1:-1:-1::0;;;;;39809:33:43::2;39823:5;-1:-1:-1::0;;;;;39809:33:43::2;;39835:6;39809:33;;;;1413:25:63::0;;1401:2;1386:18;;1267:177;39809:33:43::2;;;;;;;;39498:351;;;3065:20:34::0;:18;:20::i;24019:934:43:-;3023:21:34;:19;:21::i;:::-;24096:27:43::1;24126:19:::0;;;:8:::1;:19;::::0;;;;24177:22:::1;::::0;::::1;::::0;-1:-1:-1;;;;;24177:22:43::1;24163:10;:36;24155:60;;;::::0;-1:-1:-1;;;24155:60:43;;19813:2:63;24155:60:43::1;::::0;::::1;19795:21:63::0;19852:2;19832:18;;;19825:30;-1:-1:-1;;;19871:18:63;;;19864:41;19922:18;;24155:60:43::1;19611:335:63::0;24155:60:43::1;24263:22;24246:13;::::0;::::1;::::0;::::1;;:39;::::0;::::1;;;;;;:::i;:::-;;:81;;;-1:-1:-1::0;24306:21:43::1;24289:13;::::0;::::1;::::0;::::1;;:38;::::0;::::1;;;;;;:::i;:::-;;24246:81;24225:149;;;::::0;-1:-1:-1;;;24225:149:43;;12748:2:63;24225:149:43::1;::::0;::::1;12730:21:63::0;12787:2;12767:18;;;12760:30;-1:-1:-1;;;12806:18:63;;;12799:51;12867:18;;24225:149:43::1;12546:345:63::0;24225:149:43::1;24393:28;::::0;;;:17:::1;:28;::::0;;;;;::::1;;24392:29;24384:59;;;::::0;-1:-1:-1;;;24384:59:43;;20153:2:63;24384:59:43::1;::::0;::::1;20135:21:63::0;20192:2;20172:18;;;20165:30;-1:-1:-1;;;20211:18:63;;;20204:47;20268:18;;24384:59:43::1;19951:341:63::0;24384:59:43::1;24521:14;24560:24;24576:7;24560:15;:24::i;:::-;24538:7;:19;;;:46;;;;:::i;:::-;24521:63;;24611:1;24602:6;:10;24594:42;;;::::0;-1:-1:-1;;;24594:42:43;;20499:2:63;24594:42:43::1;::::0;::::1;20481:21:63::0;20538:2;20518:18;;;20511:30;-1:-1:-1;;;20557:18:63;;;20550:49;20616:18;;24594:42:43::1;20297:343:63::0;24594:42:43::1;24686:28;::::0;;;:17:::1;:28;::::0;;;;;;;:35;;-1:-1:-1;;24686:35:43::1;24717:4;24686:35:::0;;::::1;::::0;;;24749:27;::::1;::::0;-1:-1:-1;;;;;24749:27:43::1;24731:47:::0;;:9:::1;:47:::0;;;;;:57;;24782:6;;24686:28;24731:57:::1;::::0;24782:6;;24731:57:::1;:::i;:::-;::::0;;;-1:-1:-1;;24839:22:43::1;::::0;::::1;::::0;;24798:27;::::1;::::0;:72:::1;::::0;-1:-1:-1;;;;;24798:27:43;;::::1;::::0;24839:22:::1;24863:6:::0;24798:40:::1;:72::i;:::-;24915:22;::::0;::::1;::::0;24886:60:::1;::::0;1413:25:63;;;-1:-1:-1;;;;;24915:22:43;;::::1;::::0;24904:9;;24886:60:::1;::::0;1401:2:63;1386:18;24886:60:43::1;;;;;;;24086:867;;3065:20:34::0;:18;:20::i;36870:259:43:-;1531:13:20;:11;:13::i;:::-;-1:-1:-1;;;;;36959:23:43;::::1;36951:54;;;::::0;-1:-1:-1;;;36951:54:43;;20847:2:63;36951:54:43::1;::::0;::::1;20829:21:63::0;20886:2;20866:18;;;20859:30;-1:-1:-1;;;20905:18:63;;;20898:48;20963:18;;36951:54:43::1;20645:342:63::0;36951:54:43::1;37048:20;::::0;37020:60:::1;::::0;-1:-1:-1;;;;;37020:60:43;;::::1;::::0;37048:20:::1;::::0;37020:60:::1;::::0;37048:20:::1;::::0;37020:60:::1;37090:20;:32:::0;;-1:-1:-1;;;;;;37090:32:43::1;-1:-1:-1::0;;;;;37090:32:43;;;::::1;::::0;;;::::1;::::0;;36870:259::o;1649:178:21:-;1531:13:20;:11;:13::i;:::-;1738::21::1;:24:::0;;-1:-1:-1;;;;;1738:24:21;::::1;-1:-1:-1::0;;;;;;1738:24:21;;::::1;::::0;::::1;::::0;;;1802:7:::1;1684::20::0;1710:6;-1:-1:-1;;;;;1710:6:20;;1638:85;1802:7:21::1;-1:-1:-1::0;;;;;1777:43:21::1;;;;;;;;;;;1649:178:::0;:::o;32330:470:43:-;32460:11;;-1:-1:-1;;;;;32460:11:43;:25;;;;:54;;-1:-1:-1;32503:11:43;;-1:-1:-1;;;;;32503:11:43;32489:10;:25;32460:54;32452:88;;;;-1:-1:-1;;;32452:88:43;;21194:2:63;32452:88:43;;;21176:21:63;21233:2;21213:18;;;21206:30;-1:-1:-1;;;21252:18:63;;;21245:51;21313:18;;32452:88:43;20992:345:63;32452:88:43;32551:10;;32577:36;;;;32588:4;32577:36;:::i;:::-;32550:63;;;;32642:1;32627:12;:16;32623:80;;;32645:58;-1:-1:-1;;;;;32645:23:43;;32669:10;32689:12;32645:23;:58::i;:::-;32732:1;32717:12;:16;32713:80;;;32735:58;-1:-1:-1;;;;;32735:23:43;;32759:10;32779:12;32735:23;:58::i;:::-;32442:358;;32330:470;;;;:::o;28483:706::-;3023:21:34;:19;:21::i;:::-;28559:14:43::1;28576:21:::0;;;:10:::1;:21;::::0;;;;;28615:10;28607:35:::1;;;::::0;-1:-1:-1;;;28607:35:43;;21953:2:63;28607:35:43::1;::::0;::::1;21935:21:63::0;21992:2;21972:18;;;21965:30;-1:-1:-1;;;22011:18:63;;;22004:42;22063:18;;28607:35:43::1;21751:336:63::0;28607:35:43::1;28652:27;28682:19:::0;;;:8:::1;:19;::::0;;;;;;28805:17:::1;::::0;::::1;::::0;28824:24:::1;::::0;::::1;::::0;28850:20;;::::1;::::0;28682:19;;28652:27;28749:132:::1;::::0;28682:19;;28782:89:::1;::::0;28805:17;;28782:22:::1;:89::i;:::-;28749:10;:132::i;:::-;28900:17;::::0;;;:6:::1;:17;::::0;;;;;;;;-1:-1:-1;;;;;28900:17:43;;::::1;28891:6;::::0;::::1;:26:::0;28968:21;;;:10:::1;:21:::0;;;;;:25;;;29021:7;;29003:27:::1;::::0;;:9:::1;:27:::0;;;;;:37;;28711:170;;-1:-1:-1;29034:6:43;;29003:27;;28900:17;29003:37:::1;::::0;29034:6;;29003:37:::1;:::i;:::-;::::0;;;-1:-1:-1;;29080:56:43::1;::::0;-1:-1:-1;;;29080:56:43;;:16:::1;::::0;:28:::1;::::0;:56:::1;::::0;29109:15:::1;::::0;29126:1;;29129:6;;29080:56:::1;;;:::i;:::-;;;;;;;;;;;;;;;;;;::::0;::::1;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;29050:27;::::0;;;:16:::1;:27;::::0;;;;;:86;;;;29151:31;;29067:9;;29151:31:::1;::::0;::::1;::::0;1413:25:63;;1401:2;1386:18;;1267:177;29151:31:43::1;;;;;;;;28549:640;;;3065:20:34::0;:18;:20::i;1796:162:20:-;1684:7;1710:6;-1:-1:-1;;;;;1710:6:20;735:10:31;1855:23:20;1851:101;;1901:40;;-1:-1:-1;;;1901:40:20;;735:10:31;1901:40:20;;;3217:51:63;3190:18;;1901:40:20;3055:219:63;3204:220:41;3333:7;3371:46;3383:5;3390:13;873:4;3371:11;:46::i;:::-;3359:58;;:9;:58;:::i;:::-;3352:65;3204:220;-1:-1:-1;;;;3204:220:41:o;1612:441::-;1772:7;;1808:57;1820:9;1831:6;1118:25;991:4;;1118:25;:::i;:::-;1846:18;1808:11;:57::i;:::-;1791:74;-1:-1:-1;1875:13:41;1891:124;1916:5;1953:6;1933:17;1937:13;1933:1;:17;:::i;:::-;:26;;;;:::i;:::-;1923:37;;:6;:37;:::i;:::-;873:4;1118:25;873:4;;1118:25;:::i;:::-;1962:9;;:1;:9;:::i;:::-;:23;;;;:::i;1891:124::-;1875:140;-1:-1:-1;2032:14:41;1875:140;2032:6;:14;:::i;:::-;2025:21;1612:441;-1:-1:-1;;;;;;;1612:441:41:o;3749:292:34:-;3872:25;:23;:25::i;:::-;2407:1;1505:66;3972:62;3749:292::o;1878:128:33:-;1796:7;;-1:-1:-1;;;1796:7:33;;;;1939:61;;;1974:15;;-1:-1:-1;;;1974:15:33;;;;;;;;;;;17601:1394:43;17700:27;17730:38;17741:9;17752:6;17760:7;17730:10;:38::i;:::-;17700:68;;17779:12;17801:13;17851:22;17857:7;17866:6;17851:5;:22::i;:::-;17913:29;;;;17824:49;;-1:-1:-1;17824:49:43;;-1:-1:-1;17824:49:43;-1:-1:-1;17883:19:43;;17946:5;;17906:36;;17824:49;17906:36;:::i;:::-;17905:46;;;;:::i;:::-;17883:68;-1:-1:-1;17961:13:43;17977:18;17883:68;17977:4;:18;:::i;:::-;17961:34;;18022:7;18013:5;:16;;18005:46;;;;-1:-1:-1;;;18005:46:43;;23371:2:63;18005:46:43;;;23353:21:63;23410:2;23390:18;;;23383:30;-1:-1:-1;;;23429:18:63;;;23422:47;23486:18;;18005:46:43;23169:341:63;18005:46:43;18125:4;18102:7;:19;;;:27;;;;;;;:::i;:::-;;;;;;;;18160:6;18139:7;:17;;;:27;;;;;;;:::i;:::-;;;;-1:-1:-1;;18176:24:43;;;;:13;:24;;;;;;;;18201:10;18176:36;;;;;;;:46;;18216:6;;18176:24;:46;;18216:6;;18176:46;:::i;:::-;;;;-1:-1:-1;;18250:27:43;;;;-1:-1:-1;;;;;18250:27:43;18232:47;;;;:9;:47;;;;;:56;;18283:5;;18232:47;:56;;18283:5;;18232:56;:::i;:::-;;;;-1:-1:-1;;18319:27:43;;;;-1:-1:-1;;;;;18319:27:43;18298:50;;;;:12;:50;;;;;:65;;18352:11;;18298:50;:65;;18352:11;;18298:65;:::i;:::-;;;;-1:-1:-1;;18373:77:43;;;;18401:13;;;:38;;-1:-1:-1;;18401:38:43;18417:22;18401:38;;;18373:77;18464:7;18460:199;;;18487:4;-1:-1:-1;;;;;18487:12:43;;18507:5;18487:28;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;18529:37;18538:10;18560:5;18550:7;:15;;;;:::i;:::-;18529:8;:37::i;:::-;18460:199;;;18613:27;;;;18597:51;;-1:-1:-1;;;;;18613:27:43;18642:5;18597:15;:51::i;:::-;18668:20;;:45;;-1:-1:-1;;;18668:45:43;;18694:10;18668:45;;;13392:51:63;13459:18;;;13452:34;;;-1:-1:-1;;;;;18668:20:43;;;;:25;;13365:18:63;;18668:45:43;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;18820:19:43;;;;18841:17;;;;18729:139;;;23774:25:63;;;23830:2;23815:18;;23808:34;;;23858:18;;;23851:34;;;23916:2;23901:18;;23894:34;;;;23959:3;23944:19;;23937:35;18769:10:43;;18758:9;;18729:139;;23761:3:63;23746:19;18729:139:43;;;;;;;18882:8;18878:111;;;18928:9;18911:67;18939:7;:19;;;18960:7;:17;;;18911:67;;;;;;1876:25:63;;;1932:2;1917:18;;1910:34;1864:2;1849:18;;1702:248;18911:67:43;;;;;;;;18878:111;17690:1305;;;;;17601:1394;;;;:::o;4047:253:34:-;2365:1;1505:66;3972:62;3749:292::o;35852:209:43:-;35947:1;35938:6;:10;35930:39;;;;-1:-1:-1;;;35930:39:43;;24185:2:63;35930:39:43;;;24167:21:63;24224:2;24204:18;;;24197:30;-1:-1:-1;;;24243:18:63;;;24236:46;24299:18;;35930:39:43;23983:340:63;35930:39:43;-1:-1:-1;;;;;35979:25:43;;;;;;:9;:25;;;;;:35;;36008:6;;35979:25;:35;;36008:6;;35979:35;:::i;:::-;;;;-1:-1:-1;36024:30:43;;-1:-1:-1;;;;;;36024:18:43;;36043:2;36047:6;36024:18;:30::i;14483:1399::-;6093:3;14678:9;:27;;14670:58;;;;-1:-1:-1;;;14670:58:43;;24530:2:63;14670:58:43;;;24512:21:63;24569:2;24549:18;;;24542:30;-1:-1:-1;;;24588:18:63;;;24581:48;24646:18;;14670:58:43;24328:342:63;14670:58:43;14757:1;14746:8;:12;14738:39;;;;-1:-1:-1;;;14738:39:43;;24877:2:63;14738:39:43;;;24859:21:63;24916:2;24896:18;;;24889:30;-1:-1:-1;;;24935:18:63;;;24928:44;24989:18;;14738:39:43;24675:338:63;14738:39:43;3651:4;14808:12;:33;;:58;;;;;14861:5;14845:12;:21;;14808:58;14787:128;;;;-1:-1:-1;;;14787:128:43;;25220:2:63;14787:128:43;;;25202:21:63;25259:2;25239:18;;;25232:30;25298:25;25278:18;;;25271:53;25341:18;;14787:128:43;25018:347:63;14787:128:43;3972:4;14947:9;:29;;:61;;;;;4026:4;14980:9;:28;;14947:61;:89;;;;;4026:4;15012:5;:24;;14947:89;:136;;;;;4080:4;15056:8;:27;;14947:136;14926:198;;;;-1:-1:-1;;;14926:198:43;;25572:2:63;14926:198:43;;;25554:21:63;25611:2;25591:18;;;25584:30;-1:-1:-1;;;25630:18:63;;;25623:45;25685:18;;14926:198:43;25370:339:63;14926:198:43;15135:15;15153:65;15177:1;15180:8;15190:9;15201:5;15208:9;15153:23;:65::i;:::-;15135:83;;15228:18;15249:49;15272:7;15281:9;15292:5;15249:22;:49::i;:::-;15228:70;-1:-1:-1;15308:22:43;15361:5;15334:23;15345:12;15334:8;:23;:::i;:::-;15333:33;;;;:::i;:::-;15308:58;-1:-1:-1;15376:15:43;15394:80;15308:58;6637:3;1118:25:41;991:4;;1118:25;:::i;:::-;6609:24:43;;6630:3;6609:24;:::i;:::-;6608:32;;;;:::i;:::-;15443:10;15455:18;15394:11;:80::i;:::-;15376:98;-1:-1:-1;15513:9:43;15492:17;15376:98;15492:7;:17;:::i;:::-;:30;;15484:73;;;;-1:-1:-1;;;15484:73:43;;25916:2:63;15484:73:43;;;25898:21:63;25955:2;25935:18;;;25928:30;25994:32;25974:18;;;25967:60;26044:18;;15484:73:43;25714:354:63;15484:73:43;5984:3;15647:56;15659:14;15675:4;15681:21;15691:10;15681:9;:21::i;:::-;15647:11;:56::i;:::-;:78;;:175;;;;;6040:4;15745:55;15757:14;15773:4;15779:20;15789:9;15779;:20::i;15745:55::-;:77;;15647:175;15626:249;;;;-1:-1:-1;;;15626:249:43;;26275:2:63;15626:249:43;;;26257:21:63;26314:2;26294:18;;;26287:30;26353:29;26333:18;;;26326:57;26400:18;;15626:249:43;26073:351:63;2586:117:33;1597:16;:14;:16::i;:::-;2644:7:::1;:15:::0;;-1:-1:-1;;;;2644:15:33::1;::::0;;2674:22:::1;735:10:31::0;2683:12:33::1;2674:22;::::0;-1:-1:-1;;;;;3235:32:63;;;3217:51;;3205:2;3190:18;2674:22:33::1;;;;;;;2586:117::o:0;36583:169:43:-;36660:7;36740:5;36709:7;:14;;:27;;;36687:7;:19;;;:49;;;;:::i;:::-;36686:59;;;;:::i;7296:3683:37:-;7378:14;7429:12;7443:11;7458:12;7465:1;7468;7458:6;:12::i;:::-;7428:42;;;;7552:4;7560:1;7552:9;7548:365;;7887:11;7881:3;:17;;;;;:::i;:::-;;7874:24;;;;;;7548:365;8038:4;8023:11;:19;8019:142;;8062:84;5328:5;8082:16;;5327:36;940:4:32;5322:42:37;8062:11;:84::i;:::-;8413:17;8564:11;8561:1;8558;8551:25;8956:12;8986:15;;;8971:31;;9121:22;;;;;9854:1;9835;:15;;9834:21;;10087;;;10083:25;;10072:36;10157:21;;;10153:25;;10142:36;10229:21;;;10225:25;;10214:36;10300:21;;;10296:25;;10285:36;10373:21;;;10369:25;;10358:36;10447:21;;;10443:25;;;10432:36;9363:12;;;;9359:23;;;9384:1;9355:31;8676:18;;;8666:29;;;9470:11;;;;8719:19;;;;9214:14;;;;9463:18;;;;10922:13;;-1:-1:-1;;7296:3683:37;;;;;:::o;29195:396:43:-;-1:-1:-1;;;;;;;;;;;;;;;;;;;29367:20:43;;-1:-1:-1;;;;;29367:20:43;;;29357:30;;;29367:20;29409:27;;;;;;-1:-1:-1;;;29397:39:43;;;-1:-1:-1;;;;29446:55:43;;;29531:53;;-1:-1:-1;;;29531:53:43;;;;;26605:25:63;;;26646:18;;;26639:50;;;;-1:-1:-1;29531:16:43;;:29;;26578:18:63;;29531:53:43;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1;;;;;29511:73:43;:17;;;:73;:1;29195:396;-1:-1:-1;;29195:396:43:o;10191:212:42:-;10250:14;10266;10299:1;:15;;;:97;;10367:9;;;;10387:7;;10299:97;;;10326:7;;10344:9;;;;10299:97;10292:104;;;;10191:212;;;:::o;31194:1087:43:-;31298:19;31335:1;:6;;;31298:44;;31353:15;31378:4;-1:-1:-1;;;;;31378:10:43;;:12;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1;;;;31428:17:43;;;;31352:38;;-1:-1:-1;;;;;;;;31418:27:43;;;;;;;;;;31493:28;;:61;;;31539:1;:15;;;31525:29;;:10;:29;;;31493:61;31489:74;;;31556:7;;;31194:1087;;:::o;31489:74::-;31574:10;31586;31600:26;31624:1;31600:23;:26::i;:::-;31636:11;:27;;-1:-1:-1;;;;;;31636:27:43;-1:-1:-1;;;;;31636:27:43;;;;;;;;;31900:17;;;;;31919:18;;;28311:15:63;;;31919:18:43;;;28293:34:63;28363:15;;;28343:18;;;28336:43;31919:18:43;;;;;;;;;28228::63;;;31919::43;;;;-1:-1:-1;;;31840:98:43;;28311:15:63;;-1:-1:-1;28363:15:63;;-1:-1:-1;;;;;31636:27:43;;31840:9;;:98;;31858:4;;31865:10;;31884:13;;31900:17;31840:98;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;31948:11;:24;;-1:-1:-1;;;;;;31948:24:43;;;32146:12;;;-1:-1:-1;;;32146:12:43;;;;31793:145;;-1:-1:-1;31793:145:43;;-1:-1:-1;;;;;;32146:10:43;;;;;:12;;;;;;;;;;;;;;;:10;:12;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;-1:-1:-1;;;;32187:17:43;;;;32128:30;;-1:-1:-1;;;;;;;;32176:28:43;;;;;;:69;;;;;32209:10;:30;;32232:7;32209:30;;;32222:7;32209:30;32208:37;32176:69;32168:106;;;;-1:-1:-1;;;32168:106:43;;29840:2:63;32168:106:43;;;29822:21:63;29879:2;29859:18;;;29852:30;29918:26;29898:18;;;29891:54;29962:18;;32168:106:43;29638:348:63;29802:642:43;29948:17;29981:15;30006:19;30035;30113:16;:22;30136:15;30153:1;30156:6;30164:7;30113:59;;;;;;;;;;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;30064:108;;-1:-1:-1;30064:108:43;;-1:-1:-1;30064:108:43;-1:-1:-1;30064:108:43;-1:-1:-1;30201:1:43;30190:12;;;30182:45;;;;-1:-1:-1;;;30182:45:43;;31112:2:63;30182:45:43;;;31094:21:63;31151:2;31131:18;;;31124:30;-1:-1:-1;;;31170:18:63;;;31163:50;31230:18;;30182:45:43;30910:344:63;30182:45:43;30237:21;;;;:10;:21;;;;;;;;:31;;;30278:16;:27;;;;;:41;;;30349:6;;;;;;30329;:17;;;;;;:26;;-1:-1:-1;;;;;;30329:26:43;-1:-1:-1;;;;;30329:26:43;;;;;;30397:6;30370:67;;31508:32:63;;31490:51;;31557:18;;;31550:34;;;31600:18;;31593:34;;;-1:-1:-1;31643:18:63;;31636:34;;;30237:21:43;;30370:67;;31462:19:63;30370:67:43;;;;;;;29971:473;;;29802:642;;;;;;:::o;22302:1318::-;22421:14;22437:11;22464:27;22494:38;22505:9;22516:6;22524:7;22494:10;:38::i;:::-;22673:24;;;;:13;:24;;;;;;;;22698:10;22673:36;;;;;;;;22464:68;;-1:-1:-1;22673:46:43;-1:-1:-1;22673:46:43;22665:74;;;;-1:-1:-1;;;22665:74:43;;31883:2:63;22665:74:43;;;31865:21:63;31922:2;31902:18;;;31895:30;-1:-1:-1;;;31941:18:63;;;31934:45;31996:18;;22665:74:43;31681:339:63;22665:74:43;22750:16;22769:131;22817:7;:17;;;22836:6;22844:7;:14;;:24;;;22870:7;:14;;:20;;;22769:34;:131::i;:::-;22750:150;;22910:19;22977:5;22944:7;:14;;:29;;;22933:8;:40;;;;:::i;:::-;22932:50;;;;:::i;:::-;22910:72;-1:-1:-1;22998:22:43;22910:72;22998:8;:22;:::i;:::-;22992:28;;23045:11;23038:3;:18;;23030:48;;;;-1:-1:-1;;;23030:48:43;;23371:2:63;23030:48:43;;;23353:21:63;23410:2;23390:18;;;23383:30;-1:-1:-1;;;23429:18:63;;;23422:47;23486:18;;23030:48:43;23169:341:63;23030:48:43;23139:27;;;;23176:19;;;:31;;-1:-1:-1;;;;;23139:27:43;;;;-1:-1:-1;23199:8:43;;23139:14;;23176:31;;23199:8;;23176:31;:::i;:::-;;;;;;;;23238:6;23217:7;:17;;;:27;;;;;;;:::i;:::-;;;;-1:-1:-1;;23254:24:43;;;;:13;:24;;;;;;;;23279:10;23254:36;;;;;;;:46;;23294:6;;23254:24;:46;;23294:6;;23254:46;:::i;:::-;;;;-1:-1:-1;;;;;;;23310:27:43;;;;;;:9;:27;;;;;:34;;23341:3;;23310:27;:34;;23341:3;;23310:34;:::i;:::-;;;;-1:-1:-1;;;;;;;23354:30:43;;;;;;:12;:30;;;;;:45;;23388:11;;23354:30;:45;;23388:11;;23354:45;:::i;:::-;;;;-1:-1:-1;;23410:20:43;;:49;;-1:-1:-1;;;23410:49:43;;23440:10;23410:49;;;13392:51:63;13459:18;;;13452:34;;;-1:-1:-1;;;;;23410:20:43;;;;:29;;13365:18:63;;23410:49:43;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;;;;23565:19:43;;;;23586:17;;;;23475:138;;;23774:25:63;;;23830:2;23815:18;;23808:34;;;23858:18;;;23851:34;;;23916:2;23901:18;;23894:34;;;;23959:3;23944:19;;23937:35;23510:10:43;;23499:9;;23475:138;;23761:3:63;23746:19;23475:138:43;;;;;;;22454:1166;;;22302:1318;;;;;;;:::o;36067:188::-;36136:6;36146:1;36136:11;36132:24;;36067:188;;:::o;36132:24::-;36166:7;36178:2;-1:-1:-1;;;;;36178:7:43;36193:6;36178:26;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;36165:39;;;36222:2;36214:34;;;;-1:-1:-1;;;36214:34:43;;32437:2:63;36214:34:43;;;32419:21:63;32476:2;32456:18;;;32449:30;-1:-1:-1;;;32495:18:63;;;32488:49;32554:18;;36214:34:43;32235:343:63;12654:1326:43;12777:14;;;;-1:-1:-1;;;;;12757:35:43;12720:17;12757:35;;;:19;:35;;;;;;;;12749:73;;;;-1:-1:-1;;;12749:73:43;;11404:2:63;12749:73:43;;;11386:21:63;11443:2;11423:18;;;11416:30;-1:-1:-1;;;11462:18:63;;;11455:55;11527:18;;12749:73:43;11202:349:63;12749:73:43;12832:77;12847:1;:11;;;12860:1;:11;;;12873:1;:7;;;12882:1;:10;;;12894:1;:14;;;12832;:77::i;:::-;12932:12;:14;;;:12;:14;;;:::i;:::-;;;;;12920:26;;13022:18;13060:1;:6;;;13068:1;:8;;;13078:1;:11;;;13099:4;13106:1;:13;;;13043:77;;;;;:::i;:::-;;;;;;;;;:::i;:::-;;;;;;;;;;;;;;;;;;;;;;;-1:-1:-1;13263:27:43;13293:19;;;:8;:19;;;;;;;;;13377:20;;-1:-1:-1;;;;;;13377:20:43;;;-1:-1:-1;;;;;13377:20:43;;;;;;;;;13436:14;;;;-1:-1:-1;13407:19:43;;;:44;;;;;;;;;;;;;;13480:11;;;;13461:16;;;:30;;;13516:7;;;;13501:12;;;:22;;;13551:10;;;;13533:15;;;:28;;;13571:14;;;:27;;13588:10;13571:27;;;;;;13632:13;;;13608:21;;;:37;13377:20;13677:14;;;13655:19;;;:36;;;13724:20;;13701;;;:43;13754:13;;;:35;;-1:-1:-1;;13754:35:43;;;;;;;13950:13;;;;13805:168;;13377:20;;-1:-1:-1;13293:19:43;;;;13588:10;;13293:19;;13805:168;;;;13377:20;;13436:14;13480:11;13677:14;;13950:13;13805:168;:::i;:::-;;;;;;;;12739:1241;;;12654:1326;;;:::o;1219:204:29:-;1306:37;1320:5;1327:2;1331:5;1338:4;1306:13;:37::i;:::-;1301:116;;1366:40;;-1:-1:-1;;;1366:40:29;;-1:-1:-1;;;;;3235:32:63;;1366:40:29;;;3217:51:63;3190:18;;1366:40:29;3055:219:63;2011:153:21;2100:13;2093:20;;-1:-1:-1;;;;;;2093:20:21;;;2123:34;2148:8;2123:24;:34::i;2339:115:33:-;1350:19;:17;:19::i;:::-;2408:4:::1;2398:14:::0;;-1:-1:-1;;;;2398:14:33::1;-1:-1:-1::0;;;2398:14:33::1;::::0;;2427:20:::1;2434:12;735:10:31::0;;656:96;34649:248:43;-1:-1:-1;;;;;34759:19:43;;;;;;:12;:19;;;;;:36;;34782:13;;34759:19;:36;;34782:13;;34759:36;:::i;:::-;;;;-1:-1:-1;34834:21:43;;-1:-1:-1;34842:13:43;34834:5;:21;:::i;:::-;-1:-1:-1;;;;;34805:16:43;;;;;;;:9;:16;;;;;;;;:25;;;;;;;;;;;:50;;:25;;:16;:50;;;;;:::i;:::-;;;;-1:-1:-1;;;;;;;34865:16:43;;;;;;:9;:16;;;;;:25;;34885:5;;34865:16;:25;;34885:5;;34865:25;:::i;:::-;;;;-1:-1:-1;;;;;;34649:248:43:o;11108:238:37:-;11209:7;11263:76;11279:26;11296:8;11279:16;:26::i;:::-;:59;;;;;11337:1;11322:11;11309:25;;;;;:::i;:::-;11319:1;11316;11309:25;:29;11279:59;34911:9:38;34904:17;;34792:145;11263:76:37;11235:25;11242:1;11245;11248:11;11235:6;:25::i;:::-;:104;;;;:::i;:::-;11228:111;11108:238;-1:-1:-1;;;;;11108:238:37:o;3586:157:34:-;1505:66;4560:52;2407:1;4560:63;3644:93;;3696:30;;-1:-1:-1;;;3696:30:34;;;;;;;;;;;17174:421:43;17290:27;17343:19;;;:8;:19;;;;;17397;17380:13;;;;;;:36;;;;;;;;:::i;:::-;;17372:67;;;;-1:-1:-1;;;17372:67:43;;34215:2:63;17372:67:43;;;34197:21:63;34254:2;34234:18;;;34227:30;-1:-1:-1;;;34273:18:63;;;34266:48;34331:18;;17372:67:43;34013:342:63;17372:67:43;17466:1;17457:6;:10;17449:34;;;;-1:-1:-1;;;17449:34:43;;34562:2:63;17449:34:43;;;34544:21:63;34601:2;34581:18;;;34574:30;-1:-1:-1;;;34620:18:63;;;34613:41;34671:18;;17449:34:43;34360:335:63;17449:34:43;17502:7;17501:8;:65;;;-1:-1:-1;17521:27:43;;;;17561:4;-1:-1:-1;;;;;17513:53:43;;;17521:27;;17513:53;17501:65;17493:95;;;;-1:-1:-1;;;17493:95:43;;34902:2:63;17493:95:43;;;34884:21:63;34941:2;34921:18;;;34914:30;-1:-1:-1;;;34960:18:63;;;34953:47;35017:18;;17493:95:43;34700:341:63;19308:1158:43;19555:17;;;;19582:24;;;;19608:20;;;;19486:9;;19418:14;;;;19512:126;;19555:17;19486:9;;19512:29;:126::i;:::-;19505:133;;19648:17;19694:7;:19;;;19668:7;:14;;:23;;;:45;;;;:::i;:::-;19648:65;;19734:9;19727:4;:16;19723:50;;;-1:-1:-1;19767:5:43;;-1:-1:-1;19745:28:43;;19723:50;19795:9;19788:4;:16;19784:639;;;19870:17;;;;19900:24;;;;19926:20;;;;19829:142;;19870:17;19889:9;;19948;19829:23;:142::i;:::-;19820:151;;20225:6;20235:1;20225:11;20221:36;;20246:1;20249;20252:4;20238:19;;;;;;;;;20221:36;20325:17;;;;20352:24;;;;20378:20;;;;20278:134;;20325:17;20344:6;;20278:29;:134::i;:::-;20271:141;;19784:639;-1:-1:-1;20454:4:43;;-1:-1:-1;19308:1158:43;;;;;;:::o;20753:365::-;20857:37;;-1:-1:-1;;;20857:37:43;;20888:4;20857:37;;;3217:51:63;20833:21:43;;-1:-1:-1;;;;;20857:22:43;;;;;3190:18:63;;20857:37:43;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;20833:61;-1:-1:-1;20904:63:43;-1:-1:-1;;;;;20904:29:43;;20934:10;20954:4;20961:5;20904:29;:63::i;:::-;20998:37;;-1:-1:-1;;;20998:37:43;;21029:4;20998:37;;;3217:51:63;21055:5:43;;21038:13;;-1:-1:-1;;;;;20998:22:43;;;;;3190:18:63;;20998:37:43;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;:::i;:::-;:53;;;;:::i;:::-;:62;20977:134;;;;-1:-1:-1;;;20977:134:43;;35248:2:63;20977:134:43;;;35230:21:63;35287:2;35267:18;;;35260:30;35326:27;35306:18;;;35299:55;35371:18;;20977:134:43;35046:349:63;3858:728:41;4040:7;;4193:37;4205:6;1118:25;991:4;;1118:25;:::i;:::-;4220:9;4193:11;:37::i;:::-;:41;;4233:1;4193:41;:::i;:::-;4180:54;;4253:10;4248:2;:15;4244:36;;;-1:-1:-1;4270:10:41;4244:36;4290:10;4314:247;4326:2;4321;:7;4314:247;;;4344:11;4374:1;4359:7;4364:2;4359;:7;:::i;:::-;:11;;4369:1;4359:11;:::i;:::-;4358:17;;;;:::i;:::-;4344:31;;4451:6;4393:54;4410:13;4425:3;4430:9;4441:5;4393:16;:54::i;:::-;:64;4389:162;;4482:3;4477:8;;4389:162;;;4529:7;4535:1;4529:3;:7;:::i;:::-;4524:12;;4389:162;4330:231;4314:247;;20859:5181:37;20907:7;21025:1;21020;:6;21016:53;;-1:-1:-1;21053:1:37;20859:5181::o;21016:53::-;22009:1;22037;-1:-1:-1;;;22057:16:37;;22053:92;;22100:3;22093:10;;;;;22128:2;22121:9;22053:92;22169:7;22162:2;:15;22158:90;;22204:2;22197:9;;;;;22231:2;22224:9;22158:90;22272:7;22265:2;:15;22261:90;;22307:2;22300:9;;;;;22334:2;22327:9;22261:90;22375:7;22368:2;:15;22364:89;;22410:2;22403:9;;;;;22437:1;22430:8;22364:89;22477:6;22470:2;:14;22466:87;;22511:1;22504:8;;;;;22537:1;22530:8;22466:87;22577:6;22570:2;:14;22566:87;;22611:1;22604:8;;;;;22637:1;22630:8;22566:87;22677:6;22670:2;:14;22666:61;;22711:1;22704:8;22666:61;23153:1;:6;23164:1;23152:13;;;;;25063:1;23152:13;25063:6;;;;:::i;:::-;;25058:2;:11;25057:18;;25052:23;;25183:1;25176:2;25172:1;:6;;;;;:::i;:::-;;25167:2;:11;25166:18;;25161:23;;25294:1;25287:2;25283:1;:6;;;;;:::i;:::-;;25278:2;:11;25277:18;;25272:23;;25403:1;25396:2;25392:1;:6;;;;;:::i;:::-;;25387:2;:11;25386:18;;25381:23;;25513:1;25506:2;25502:1;:6;;;;;:::i;:::-;;25497:2;:11;25496:18;;25491:23;;25623:1;25616:2;25612:1;:6;;;;;:::i;:::-;;25607:2;:11;25606:18;;25601:23;;25995:28;26020:2;26016:1;:6;;;;;:::i;:::-;;26011:11;;;34792:145:38;25995:28:37;25990:33;;;20859:5181;-1:-1:-1;;;20859:5181:37:o;2078:126:33:-;1796:7;;-1:-1:-1;;;1796:7:33;;;;2136:62;;2172:15;;-1:-1:-1;;;2172:15:33;;;;;;;;;;;1027:550:37;1088:12;;-1:-1:-1;;1471:1:37;1468;1461:20;1501:9;;;;1549:11;;;1535:12;;;;1531:30;;;;;1027:550;-1:-1:-1;;1027:550:37:o;1776:194:32:-;1881:10;1875:4;1868:24;1918:4;1912;1905:18;1949:4;1943;1936:18;2647:422:41;2812:7;;2846:22;2862:6;2846:13;:22;:::i;:::-;2831:37;-1:-1:-1;2878:14:41;2895:37;2907:9;2918:6;1118:25;991:4;;1118:25;:::i;2895:37::-;2878:54;-1:-1:-1;2942:13:41;2958:73;2970:5;2998:6;2987:8;2991:4;2987:1;:8;:::i;:::-;:17;;;;:::i;:::-;2977:28;;:6;:28;:::i;:::-;873:4;1118:25;873:4;;1118:25;:::i;:::-;3007:9;;:1;:9;:::i;:::-;:23;;;;:::i;2958:73::-;2942:89;-1:-1:-1;3048:14:41;2942:89;3048:6;:14;:::i;:::-;3041:21;2647:422;-1:-1:-1;;;;;;;;2647:422:41:o;8373:1244:29:-;8600:4;8594:11;-1:-1:-1;;;8467:12:29;8618:22;;;-1:-1:-1;;;;;8666:24:29;;8660:4;8653:38;8711:4;8704:19;;;8467:12;8787:4;8467:12;8775:4;8467:12;;8759:5;8752;8747:45;8736:56;;9004:1;8997:4;8991:11;8988:18;8979:7;8975:32;8965:606;;9136:6;9126:7;9119:15;9115:28;9112:165;;;9192:16;9186:4;9181:3;9166:43;9242:16;9237:3;9230:29;9112:165;9553:1;9545:5;9533:18;9530:25;9511:16;9504:24;9500:56;9491:7;9487:70;9476:81;;8965:606;9591:4;9584:17;-1:-1:-1;8373:1244:29;;-1:-1:-1;;;;8373:1244:29:o;2912:187:20:-;2985:16;3004:6;;-1:-1:-1;;;;;3020:17:20;;;-1:-1:-1;;;;;;3020:17:20;;;;;;3052:40;;3004:6;;;;;;;3052:40;;2985:16;3052:40;2975:124;2912:187;:::o;32337:122:37:-;32405:4;32446:1;32434:8;32428:15;;;;;;;;:::i;:::-;:19;;;;:::i;:::-;:24;;32451:1;32428:24;32421:31;;32337:122;;;:::o;1662:232:29:-;1767:47;1785:5;1792:4;1798:2;1802:5;1809:4;1767:17;:47::i;:::-;1762:126;;1837:40;;-1:-1:-1;;;1837:40:29;;-1:-1:-1;;;;;3235:32:63;;1837:40:29;;;3217:51:63;3190:18;;1837:40:29;3055:219:63;1762:126:29;1662:232;;;;:::o;10165:1393::-;10460:4;10454:11;-1:-1:-1;;;10323:12:29;10478:22;;;-1:-1:-1;;;;;10526:26:29;;;10520:4;10513:40;10579:24;;10573:4;10566:38;10624:4;10617:19;;;10323:12;10700:4;10323:12;10688:4;10323:12;;10672:5;10665;10660:45;10649:56;;10917:1;10910:4;10904:11;10901:18;10892:7;10888:32;10878:606;;11049:6;11039:7;11032:15;11028:28;11025:165;;;11105:16;11099:4;11094:3;11079:43;11155:16;11150:3;11143:29;11025:165;11466:1;11458:5;11446:18;11443:25;11424:16;11417:24;11413:56;11404:7;11400:70;11389:81;;10878:606;11504:4;11497:17;-1:-1:-1;11540:1:29;11534:4;11527:15;10165:1393;;-1:-1:-1;;;;;10165:1393:29:o;-1:-1:-1:-;;;;;;;;:::o;363:131:63:-;-1:-1:-1;;;;;438:31:63;;428:42;;418:70;;484:1;481;474:12;499:134;567:20;;596:31;567:20;596:31;:::i;638:247::-;697:6;750:2;738:9;729:7;725:23;721:32;718:52;;;766:1;763;756:12;718:52;805:9;792:23;824:31;849:5;824:31;:::i;1082:180::-;1141:6;1194:2;1182:9;1173:7;1169:23;1165:32;1162:52;;;1210:1;1207;1200:12;1162:52;-1:-1:-1;1233:23:63;;1082:180;-1:-1:-1;1082:180:63:o;1449:248::-;1517:6;1525;1578:2;1566:9;1557:7;1553:23;1549:32;1546:52;;;1594:1;1591;1584:12;1546:52;-1:-1:-1;;1617:23:63;;;1687:2;1672:18;;;1659:32;;-1:-1:-1;1449:248:63:o;2223:118::-;2309:5;2302:13;2295:21;2288:5;2285:32;2275:60;;2331:1;2328;2321:12;2346:382;2411:6;2419;2472:2;2460:9;2451:7;2447:23;2443:32;2440:52;;;2488:1;2485;2478:12;2440:52;2527:9;2514:23;2546:31;2571:5;2546:31;:::i;:::-;2596:5;-1:-1:-1;2653:2:63;2638:18;;2625:32;2666:30;2625:32;2666:30;:::i;:::-;2715:7;2705:17;;;2346:382;;;;;:::o;2733:200::-;2825:6;2878:3;2866:9;2857:7;2853:23;2849:33;2846:53;;;2895:1;2892;2885:12;2846:53;-1:-1:-1;2918:9:63;2733:200;-1:-1:-1;2733:200:63:o;3279:127::-;3340:10;3335:3;3331:20;3328:1;3321:31;3371:4;3368:1;3361:15;3395:4;3392:1;3385:15;3411:240;3495:1;3488:5;3485:12;3475:143;;3540:10;3535:3;3531:20;3528:1;3521:31;3575:4;3572:1;3565:15;3603:4;3600:1;3593:15;3475:143;3627:18;;3411:240::o;3656:1180::-;3989:13;;-1:-1:-1;;;;;3985:39:63;3967:58;;4072:4;4060:17;;;4054:24;3954:3;3939:19;;;4087:62;;4128:20;;4054:24;-1:-1:-1;;;;;3012:31:63;3000:44;;2938:112;4087:62;;4205:4;4197:6;4193:17;4187:24;4180:4;4169:9;4165:20;4158:54;4268:4;4260:6;4256:17;4250:24;4243:4;4232:9;4228:20;4221:54;4331:4;4323:6;4319:17;4313:24;4306:4;4295:9;4291:20;4284:54;4387:4;4379:6;4375:17;4369:24;4402:64;4460:4;4449:9;4445:20;4429:14;-1:-1:-1;;;;;3012:31:63;3000:44;;2938:112;4402:64;;4522:4;4514:6;4510:17;4504:24;4497:4;4486:9;4482:20;4475:54;4585:4;4577:6;4573:17;4567:24;4560:4;4549:9;4545:20;4538:54;4611:6;4671:2;4663:6;4659:15;4653:22;4648:2;4637:9;4633:18;4626:50;;4685:57;4737:3;4726:9;4722:19;4714:6;4685:57;:::i;:::-;4773:3;4758:19;;4751:35;;;;4817:3;4802:19;4795:35;3656:1180;;-1:-1:-1;;3656:1180:63:o;4841:316::-;4918:6;4926;4934;4987:2;4975:9;4966:7;4962:23;4958:32;4955:52;;;5003:1;5000;4993:12;4955:52;-1:-1:-1;;5026:23:63;;;5096:2;5081:18;;5068:32;;-1:-1:-1;5147:2:63;5132:18;;;5119:32;;4841:316;-1:-1:-1;4841:316:63:o;5370:394::-;5463:6;5516:2;5504:9;5495:7;5491:23;5487:32;5484:52;;;5532:1;5529;5522:12;5484:52;5572:9;5559:23;5605:18;5597:6;5594:30;5591:50;;;5637:1;5634;5627:12;5591:50;5660:22;;5716:3;5698:16;;;5694:26;5691:46;;;5733:1;5730;5723:12;6580:348;6632:8;6642:6;6696:3;6689:4;6681:6;6677:17;6673:27;6663:55;;6714:1;6711;6704:12;6663:55;-1:-1:-1;6737:20:63;;6780:18;6769:30;;6766:50;;;6812:1;6809;6802:12;6766:50;6849:4;6841:6;6837:17;6825:29;;6901:3;6894:4;6885:6;6877;6873:19;6869:30;6866:39;6863:59;;;6918:1;6915;6908:12;6863:59;6580:348;;;;;:::o;6933:1146::-;7055:6;7063;7071;7079;7087;7095;7103;7156:3;7144:9;7135:7;7131:23;7127:33;7124:53;;;7173:1;7170;7163:12;7124:53;7213:9;7200:23;7242:18;7283:2;7275:6;7272:14;7269:34;;;7299:1;7296;7289:12;7269:34;7338:59;7389:7;7380:6;7369:9;7365:22;7338:59;:::i;:::-;7416:8;;-1:-1:-1;7312:85:63;-1:-1:-1;7504:2:63;7489:18;;7476:32;;-1:-1:-1;7520:16:63;;;7517:36;;;7549:1;7546;7539:12;7517:36;7588:61;7641:7;7630:8;7619:9;7615:24;7588:61;:::i;:::-;7668:8;;-1:-1:-1;7562:87:63;-1:-1:-1;7756:2:63;7741:18;;7728:32;;-1:-1:-1;7772:16:63;;;7769:36;;;7801:1;7798;7791:12;7769:36;;7840:61;7893:7;7882:8;7871:9;7867:24;7840:61;:::i;:::-;7920:8;;-1:-1:-1;7814:87:63;-1:-1:-1;;8005:2:63;7990:18;;7977:32;8018:31;7977:32;8018:31;:::i;:::-;8068:5;8058:15;;;6933:1146;;;;;;;;;;:::o;8084:404::-;8168:6;8176;8229:2;8217:9;8208:7;8204:23;8200:32;8197:52;;;8245:1;8242;8235:12;8197:52;8284:9;8271:23;8303:31;8328:5;8303:31;:::i;:::-;8353:5;-1:-1:-1;8410:2:63;8395:18;;8382:32;8423:33;8382:32;8423:33;:::i;9081:315::-;9149:6;9157;9210:2;9198:9;9189:7;9185:23;9181:32;9178:52;;;9226:1;9223;9216:12;9178:52;9262:9;9249:23;9239:33;;9322:2;9311:9;9307:18;9294:32;9335:31;9360:5;9335:31;:::i;9401:544::-;9487:6;9495;9503;9511;9564:2;9552:9;9543:7;9539:23;9535:32;9532:52;;;9580:1;9577;9570:12;9532:52;9616:9;9603:23;9593:33;;9673:2;9662:9;9658:18;9645:32;9635:42;;9728:2;9717:9;9713:18;9700:32;9755:18;9747:6;9744:30;9741:50;;;9787:1;9784;9777:12;9741:50;9826:59;9877:7;9868:6;9857:9;9853:22;9826:59;:::i;:::-;9401:544;;;;-1:-1:-1;9904:8:63;-1:-1:-1;;;;9401:544:63:o;10293:127::-;10354:10;10349:3;10345:20;10342:1;10335:31;10385:4;10382:1;10375:15;10409:4;10406:1;10399:15;10425:168;10498:9;;;10529;;10546:15;;;10540:22;;10526:37;10516:71;;10567:18;;:::i;10598:127::-;10659:10;10654:3;10650:20;10647:1;10640:31;10690:4;10687:1;10680:15;10714:4;10711:1;10704:15;10730:120;10770:1;10796;10786:35;;10801:18;;:::i;:::-;-1:-1:-1;10835:9:63;;10730:120::o;11556:644::-;11733:5;11720:19;11748:33;11773:7;11748:33;:::i;:::-;11810:11;;-1:-1:-1;;;;;;11806:54:63;-1:-1:-1;;;;;11862:33:63;;;;11803:93;11790:107;;11951:2;11940:14;;11927:28;11892:1;11913:12;;11906:50;12010:2;11999:14;;11986:28;11982:1;11972:12;;11965:50;12069:2;12058:14;;12045:28;12041:1;12031:12;;12024:50;12128:3;12117:15;;12104:29;12100:1;12090:12;;12083:51;11883:3;12177:15;;;;12164:29;12160:1;12150:12;;;12143:51;11556:644::o;12896:128::-;12963:9;;;12984:11;;;12981:37;;;12998:18;;:::i;13029:184::-;13099:6;13152:2;13140:9;13131:7;13127:23;13123:32;13120:52;;;13168:1;13165;13158:12;13120:52;-1:-1:-1;13191:16:63;;13029:184;-1:-1:-1;13029:184:63:o;13971:251::-;14041:6;14094:2;14082:9;14073:7;14069:23;14065:32;14062:52;;;14110:1;14107;14100:12;14062:52;14142:9;14136:16;14161:31;14186:5;14161:31;:::i;14227:125::-;14292:9;;;14313:10;;;14310:36;;;14326:18;;:::i;14357:127::-;14418:10;14413:3;14409:20;14406:1;14399:31;14449:4;14446:1;14439:15;14473:4;14470:1;14463:15;14489:250;14556:2;14550:9;14598:6;14586:19;;14635:18;14620:34;;14656:22;;;14617:62;14614:88;;;14682:18;;:::i;:::-;14718:2;14711:22;14489:250;:::o;14744:719::-;14787:5;14840:3;14833:4;14825:6;14821:17;14817:27;14807:55;;14858:1;14855;14848:12;14807:55;14894:6;14881:20;14920:18;14957:2;14953;14950:10;14947:36;;;14963:18;;:::i;:::-;15038:2;15032:9;15006:2;15092:13;;-1:-1:-1;;15088:22:63;;;15112:2;15084:31;15080:40;15068:53;;;15136:18;;;15156:22;;;15133:46;15130:72;;;15182:18;;:::i;:::-;15222:10;15218:2;15211:22;15257:2;15249:6;15242:18;15303:3;15296:4;15291:2;15283:6;15279:15;15275:26;15272:35;15269:55;;;15320:1;15317;15310:12;15269:55;15384:2;15377:4;15369:6;15365:17;15358:4;15350:6;15346:17;15333:54;15431:1;15424:4;15419:2;15411:6;15407:15;15403:26;15396:37;15451:6;15442:15;;;;;;14744:719;;;;:::o;15468:1266::-;15584:9;15643:6;15635:5;15619:14;15615:26;15611:39;15608:59;;;15663:1;15660;15653:12;15608:59;15691:17;;:::i;:::-;15744:5;15731:19;15769:18;15810:2;15802:6;15799:14;15796:34;;;15826:1;15823;15816:12;15796:34;15855:53;15893:14;15884:6;15877:5;15873:18;15855:53;:::i;:::-;15846:7;15839:70;15958:2;15951:5;15947:14;15934:28;15918:44;;15987:2;15977:8;15974:16;15971:36;;;16003:1;16000;15993:12;15971:36;16041:55;16081:14;16070:8;16063:5;16059:20;16041:55;:::i;:::-;16036:2;16027:7;16023:16;16016:81;16146:2;16139:5;16135:14;16122:28;16106:44;;16175:2;16165:8;16162:16;16159:36;;;16191:1;16188;16181:12;16159:36;;16229:55;16269:14;16258:8;16251:5;16247:20;16229:55;:::i;:::-;16224:2;16215:7;16211:16;16204:81;;16343:2;16336:5;16332:14;16319:28;16314:2;16305:7;16301:16;16294:54;16383:35;16413:3;16406:5;16402:15;16383:35;:::i;:::-;16377:3;16368:7;16364:17;16357:62;16478:3;16471:5;16467:15;16454:29;16448:3;16439:7;16435:17;16428:56;16543:3;16536:5;16532:15;16519:29;16513:3;16504:7;16500:17;16493:56;16608:3;16601:5;16597:15;16584:29;16578:3;16569:7;16565:17;16558:56;16633:3;16694:2;16687:5;16683:14;16670:28;16665:2;16656:7;16652:16;16645:54;;16721:7;16708:20;;;15468:1266;;;:::o;17424:127::-;17485:10;17480:3;17476:20;17473:1;17466:31;17516:4;17513:1;17506:15;17540:4;17537:1;17530:15;18137:245;18216:6;18224;18277:2;18265:9;18256:7;18252:23;18248:32;18245:52;;;18293:1;18290;18283:12;18245:52;-1:-1:-1;;18316:16:63;;18372:2;18357:18;;;18351:25;18316:16;;18351:25;;-1:-1:-1;18137:245:63:o;18387:135::-;18426:3;18447:17;;;18444:43;;18467:18;;:::i;:::-;-1:-1:-1;18514:1:63;18503:13;;18387:135::o;22092:408::-;22209:12;;-1:-1:-1;;;;;22205:21:63;;;22193:34;;22280:4;22269:16;;;22263:23;22259:32;;22243:14;;;22236:56;22355:4;22344:16;;;22338:23;22331:31;22324:39;22308:14;;;22301:63;22417:4;22406:16;;;22400:23;22396:32;;22380:14;;;22373:56;22482:4;22471:16;;;22465:23;22461:32;22445:14;;22438:56;22092:408::o;22505:469::-;-1:-1:-1;;;;;22827:32:63;;22809:51;;22796:3;22781:19;;22869:55;22920:2;22905:18;;22897:6;22869:55;:::i;:::-;22961:6;22955:3;22944:9;22940:19;22933:35;22505:469;;;;;;:::o;26956:163::-;27034:13;;27087:6;27076:18;;27066:29;;27056:57;;27109:1;27106;27099:12;27124:952;27238:6;27246;27254;27262;27270;27278;27286;27339:3;27327:9;27318:7;27314:23;27310:33;27307:53;;;27356:1;27353;27346:12;27307:53;27388:9;27382:16;27407:31;27432:5;27407:31;:::i;:::-;27457:5;27447:15;;;27507:2;27496:9;27492:18;27486:25;27556:7;27553:1;27542:22;27533:7;27530:35;27520:63;;27579:1;27576;27569:12;27520:63;27602:7;-1:-1:-1;27628:48:63;27672:2;27657:18;;27628:48;:::i;:::-;27618:58;;27695:48;27739:2;27728:9;27724:18;27695:48;:::i;:::-;27685:58;;27762:49;27806:3;27795:9;27791:19;27762:49;:::i;:::-;27752:59;;27856:3;27845:9;27841:19;27835:26;27905:4;27896:7;27892:18;27883:7;27880:31;27870:59;;27925:1;27922;27915:12;27870:59;28000:3;27985:19;;27979:26;27948:7;;-1:-1:-1;28014:30:63;27979:26;28014:30;:::i;28390:422::-;28431:3;28469:5;28463:12;28496:6;28491:3;28484:19;28521:1;28531:162;28545:6;28542:1;28539:13;28531:162;;;28607:4;28663:13;;;28659:22;;28653:29;28635:11;;;28631:20;;28624:59;28560:12;28531:162;;;28535:3;28738:1;28731:4;28722:6;28717:3;28713:16;28709:27;28702:38;28801:4;28794:2;28790:7;28785:2;28777:6;28773:15;28769:29;28764:3;28760:39;28756:50;28749:57;;;28390:422;;;;:::o;28817:568::-;-1:-1:-1;;;;;29106:15:63;;;29088:34;;29165:14;;29158:22;29153:2;29138:18;;29131:50;29212:2;29197:18;;29190:34;;;29260:15;;29255:2;29240:18;;29233:43;29068:3;29307;29292:19;;29285:32;;;29031:4;;29334:45;;29359:19;;29351:6;29334:45;:::i;29991:541::-;-1:-1:-1;;;;;30341:32:63;;30323:51;;30310:3;30295:19;;30383:55;30434:2;30419:18;;30411:6;30383:55;:::i;:::-;30469:3;30454:19;;30447:35;;;;30513:3;30498:19;30491:35;29991:541;;-1:-1:-1;;29991:541:63:o;30537:368::-;30634:6;30642;30650;30658;30711:3;30699:9;30690:7;30686:23;30682:33;30679:53;;;30728:1;30725;30718:12;30679:53;-1:-1:-1;;30751:16:63;;30807:2;30792:18;;30786:25;30851:2;30836:18;;30830:25;30895:2;30880:18;;;30874:25;30751:16;;30786:25;;-1:-1:-1;30874:25:63;;-1:-1:-1;30537:368:63;-1:-1:-1;30537:368:63:o;32583:714::-;32884:3;32873:9;32866:22;32847:4;32911:45;32951:3;32940:9;32936:19;32928:6;32911:45;:::i;:::-;33004:9;32996:6;32992:22;32987:2;32976:9;32972:18;32965:50;33038:32;33063:6;33055;33038:32;:::i;:::-;33101:2;33086:18;;33079:34;;;-1:-1:-1;;;;;33149:32:63;;33144:2;33129:18;;33122:60;33219:22;;;33213:3;33198:19;;33191:51;33024:46;-1:-1:-1;33259:32:63;33024:46;33276:6;33259:32;:::i;33302:706::-;33582:4;33628:1;33624;33619:3;33615:11;33611:19;33669:2;33661:6;33657:15;33646:9;33639:34;33721:2;33713:6;33709:15;33704:2;33693:9;33689:18;33682:43;;33761:6;33756:2;33745:9;33741:18;33734:34;33804:6;33799:2;33788:9;33784:18;33777:34;33848:6;33842:3;33831:9;33827:19;33820:35;33892:6;33886:3;33875:9;33871:19;33864:35;33936:3;33930;33919:9;33915:19;33908:32;33957:45;33997:3;33986:9;33982:19;33974:6;33957:45;:::i;35400:157::-;35430:1;35464:4;35461:1;35457:12;35488:3;35478:37;;35495:18;;:::i;:::-;35547:3;35540:4;35537:1;35533:12;35529:22;35524:27;;;35400:157;;;;:::o",
    "linkReferences": {
      "src/ReservePlacement.sol": {
        "ReservePlacement": [
          {
            "start": 9417,
            "length": 20
          },
          {
            "start": 12208,
            "length": 20
          },
          {
            "start": 13004,
            "length": 20
          }
        ]
      }
    },
    "immutableReferences": {
      "48152": [
        {
          "start": 2081,
          "length": 32
        },
        {
          "start": 5169,
          "length": 32
        },
        {
          "start": 7018,
          "length": 32
        },
        {
          "start": 9450,
          "length": 32
        },
        {
          "start": 13030,
          "length": 32
        }
      ],
      "48190": [
        {
          "start": 783,
          "length": 32
        },
        {
          "start": 1330,
          "length": 32
        },
        {
          "start": 5812,
          "length": 32
        },
        {
          "start": 10377,
          "length": 32
        },
        {
          "start": 15402,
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
    "createAuction((string,string,string,uint256,address,uint256,uint256,uint256,uint256))": "683931b4",
    "custodied(address)": "5c471ad5",
    "defaultFeeBps()": "bcae25a4",
    "defaultLpFeeShareBps()": "3edb917d",
    "getBuyCost(uint256,uint256)": "121a257f",
    "getSpotPrice(uint256)": "0fda366d",
    "heldTokens(uint256)": "b6f9ab4b",
    "launch(string,string,string,address)": "ac813916",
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
    "transferOwnership(address)": "f2fde38b",
    "uniswapV3SwapCallback(int256,int256,bytes)": "fa461e33",
    "unpause()": "3f4ba83a",
    "userPurchases(uint256,address)": "efc20dad",
    "weth()": "3fc8cef3",
    "withdrawProceeds(uint256)": "d9f1aed9"
  },
  "rawMetadata": "{\"compiler\":{\"version\":\"0.8.24+commit.e11b9ed9\"},\"language\":\"Solidity\",\"output\":{\"abi\":[{\"inputs\":[{\"internalType\":\"address\",\"name\":\"feeRecipient_\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"defaultFeeBps_\",\"type\":\"uint256\"},{\"internalType\":\"contract INonfungiblePositionManager\",\"name\":\"positionManager_\",\"type\":\"address\"},{\"internalType\":\"contract IWETH9\",\"name\":\"weth_\",\"type\":\"address\"}],\"stateMutability\":\"nonpayable\",\"type\":\"constructor\"},{\"inputs\":[],\"name\":\"EnforcedPause\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"ExpectedPause\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"owner\",\"type\":\"address\"}],\"name\":\"OwnableInvalidOwner\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"account\",\"type\":\"address\"}],\"name\":\"OwnableUnauthorizedAccount\",\"type\":\"error\"},{\"inputs\":[],\"name\":\"ReentrancyGuardReentrantCall\",\"type\":\"error\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"}],\"name\":\"SafeERC20FailedOperation\",\"type\":\"error\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"totalRaised\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"totalSold\",\"type\":\"uint256\"}],\"name\":\"AuctionCompleted\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"creator\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"string\",\"name\":\"metadataURI\",\"type\":\"string\"}],\"name\":\"AuctionCreated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"address\",\"name\":\"pool\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"positionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"tokenLiquidity\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"paymentLiquidity\",\"type\":\"uint256\"}],\"name\":\"AuctionMigrated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"account\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"Claimed\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"previous\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"current\",\"type\":\"uint256\"}],\"name\":\"DefaultFeeBpsUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"previous\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"current\",\"type\":\"uint256\"}],\"name\":\"DefaultLpFeeShareBpsUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"HeldTokensUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"maxSupply\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"}],\"name\":\"LaunchPresetUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"creatorTokenFees\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"creatorPaymentFees\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"protocolTokenFees\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"protocolPaymentFees\",\"type\":\"uint256\"}],\"name\":\"LpFeesCollected\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"previousOwner\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"newOwner\",\"type\":\"address\"}],\"name\":\"OwnershipTransferStarted\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"previousOwner\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"newOwner\",\"type\":\"address\"}],\"name\":\"OwnershipTransferred\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"address\",\"name\":\"account\",\"type\":\"address\"}],\"name\":\"Paused\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"bool\",\"name\":\"allowed\",\"type\":\"bool\"}],\"name\":\"PaymentTokenAllowedUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"creator\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"ProceedsWithdrawn\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"previous\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"current\",\"type\":\"address\"}],\"name\":\"ProtocolFeeRecipientUpdated\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"recipient\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"ProtocolFeesClaimed\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"to\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"Swept\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"buyer\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"cost\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"protocolFee\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"newTotalRaised\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"newTotalSold\",\"type\":\"uint256\"}],\"name\":\"TokensPurchased\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"seller\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"proceeds\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"protocolFee\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"newTotalRaised\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"newTotalSold\",\"type\":\"uint256\"}],\"name\":\"TokensSold\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":false,\"internalType\":\"address\",\"name\":\"account\",\"type\":\"address\"}],\"name\":\"Unpaused\",\"type\":\"event\"},{\"inputs\":[],\"name\":\"MAX_FEE_BPS\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"MAX_LP_FEE_SHARE_BPS\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"MIN_LIQUIDITY_BPS\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"POOL_FEE\",\"outputs\":[{\"internalType\":\"uint24\",\"name\":\"\",\"type\":\"uint24\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"acceptOwnership\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"auctionCount\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"auctions\",\"outputs\":[{\"components\":[{\"internalType\":\"contract AuctionToken\",\"name\":\"token\",\"type\":\"address\"},{\"internalType\":\"contract IERC20\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"internalType\":\"address\",\"name\":\"creator\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"protocolFeeBps\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"lpFeeShareBps\",\"type\":\"uint256\"}],\"internalType\":\"struct TokenAuction.AuctionConfig\",\"name\":\"config\",\"type\":\"tuple\"},{\"internalType\":\"enum TokenAuction.AuctionState\",\"name\":\"state\",\"type\":\"uint8\"},{\"internalType\":\"uint256\",\"name\":\"totalRaised\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"totalSold\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxCost\",\"type\":\"uint256\"}],\"name\":\"buyTokens\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"buyTokensWithETH\",\"outputs\":[],\"stateMutability\":\"payable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"contract IERC20\",\"name\":\"token\",\"type\":\"address\"}],\"name\":\"claim\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"contract IERC20\",\"name\":\"token\",\"type\":\"address\"}],\"name\":\"claimProtocolFees\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"},{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"claimable\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"collectFees\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"tokenFees\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"paymentFees\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"components\":[{\"internalType\":\"string\",\"name\":\"name\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"symbol\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"metadataURI\",\"type\":\"string\"},{\"internalType\":\"uint256\",\"name\":\"maxSupply\",\"type\":\"uint256\"},{\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"}],\"internalType\":\"struct TokenAuction.AuctionParams\",\"name\":\"p\",\"type\":\"tuple\"}],\"name\":\"createAuction\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"custodied\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"defaultFeeBps\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"defaultLpFeeShareBps\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"}],\"name\":\"getBuyCost\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"cost\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"fee\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"getSpotPrice\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"heldTokens\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"string\",\"name\":\"name\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"symbol\",\"type\":\"string\"},{\"internalType\":\"string\",\"name\":\"metadataURI\",\"type\":\"string\"},{\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"}],\"name\":\"launch\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"launchPresets\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"maxSupply\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"migrate\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"owner\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"pause\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"paused\",\"outputs\":[{\"internalType\":\"bool\",\"name\":\"\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"paymentTokenAllowed\",\"outputs\":[{\"internalType\":\"bool\",\"name\":\"\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"pendingOwner\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"placeHeldTokens\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"poolOf\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"positionId\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"positionManager\",\"outputs\":[{\"internalType\":\"contract INonfungiblePositionManager\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"proceedsWithdrawn\",\"outputs\":[{\"internalType\":\"bool\",\"name\":\"\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"protocolFeeRecipient\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"protocolFees\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"renounceOwnership\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"minProceeds\",\"type\":\"uint256\"}],\"name\":\"sellTokens\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"amount\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"minProceeds\",\"type\":\"uint256\"}],\"name\":\"sellTokensForETH\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"feeBps\",\"type\":\"uint256\"}],\"name\":\"setDefaultFeeBps\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"shareBps\",\"type\":\"uint256\"}],\"name\":\"setDefaultLpFeeShareBps\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"components\":[{\"internalType\":\"address\",\"name\":\"paymentToken\",\"type\":\"address\"},{\"internalType\":\"uint256\",\"name\":\"maxSupply\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"basePrice\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"slope\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"maxRaise\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"liquidityBps\",\"type\":\"uint256\"}],\"internalType\":\"struct TokenAuction.LaunchPreset\",\"name\":\"preset\",\"type\":\"tuple\"}],\"name\":\"setLaunchPreset\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"token\",\"type\":\"address\"},{\"internalType\":\"bool\",\"name\":\"allowed\",\"type\":\"bool\"}],\"name\":\"setPaymentTokenAllowed\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"recipient\",\"type\":\"address\"}],\"name\":\"setProtocolFeeRecipient\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"contract IERC20\",\"name\":\"token\",\"type\":\"address\"},{\"internalType\":\"address\",\"name\":\"to\",\"type\":\"address\"}],\"name\":\"sweep\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"newOwner\",\"type\":\"address\"}],\"name\":\"transferOwnership\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"int256\",\"name\":\"amount0Delta\",\"type\":\"int256\"},{\"internalType\":\"int256\",\"name\":\"amount1Delta\",\"type\":\"int256\"},{\"internalType\":\"bytes\",\"name\":\"data\",\"type\":\"bytes\"}],\"name\":\"uniswapV3SwapCallback\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"unpause\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"},{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"name\":\"userPurchases\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"weth\",\"outputs\":[{\"internalType\":\"contract IWETH9\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"auctionId\",\"type\":\"uint256\"}],\"name\":\"withdrawProceeds\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"stateMutability\":\"payable\",\"type\":\"receive\"}],\"devdoc\":{\"errors\":{\"EnforcedPause()\":[{\"details\":\"The operation failed because the contract is paused.\"}],\"ExpectedPause()\":[{\"details\":\"The operation failed because the contract is not paused.\"}],\"OwnableInvalidOwner(address)\":[{\"details\":\"The owner is not a valid owner account. (eg. `address(0)`)\"}],\"OwnableUnauthorizedAccount(address)\":[{\"details\":\"The caller account is not authorized to perform an operation.\"}],\"ReentrancyGuardReentrantCall()\":[{\"details\":\"Unauthorized reentrant call.\"}],\"SafeERC20FailedOperation(address)\":[{\"details\":\"An operation with an ERC-20 token failed.\"}]},\"events\":{\"Paused(address)\":{\"details\":\"Emitted when the pause is triggered by `account`.\"},\"Unpaused(address)\":{\"details\":\"Emitted when the pause is lifted by `account`.\"}},\"kind\":\"dev\",\"methods\":{\"acceptOwnership()\":{\"details\":\"The new owner accepts the ownership transfer.\"},\"buyTokens(uint256,uint256,uint256)\":{\"details\":\"A purchase that would overshoot `maxRaise` is filled with what the        remaining budget buys and closes the auction, so the buyer may        receive less than `amount`; `TokensPurchased` reports the actual        amount.\",\"params\":{\"maxCost\":\"Most the buyer will pay in total (cost + protocol fee), in        payment-token units. The price rises with every purchase, so a        quote can be stale by the time a transaction lands; this bound        makes the buy revert instead of filling at a worse price.\"}},\"migrate(uint256)\":{\"details\":\"Opens (or raises) the pool at the auction's final price and         adds the reserved share of the raise plus newly minted tokens,         keeping the position NFT forever. If Uniswap refuses the         position the whole migration reverts: nothing about it can be         paid out instead, or refusing it would be worth forcing.\"},\"owner()\":{\"details\":\"Returns the address of the current owner.\"},\"paused()\":{\"details\":\"Returns true if the contract is paused, and false otherwise.\"},\"pendingOwner()\":{\"details\":\"Returns the address of the pending owner.\"},\"renounceOwnership()\":{\"details\":\"Leaves the contract without owner. It will not be possible to call `onlyOwner` functions. Can only be called by the current owner. NOTE: Renouncing ownership will leave the contract without an owner, thereby disabling any functionality that is only available to the owner.\"},\"sellTokens(uint256,uint256,uint256)\":{\"params\":{\"minProceeds\":\"Least the seller will accept after the fee. Like        `maxCost` on purchases, it protects against the price moving        between quote and transaction.\"}},\"transferOwnership(address)\":{\"details\":\"Starts the ownership transfer of the contract to a new account. Replaces the pending transfer if there is one. Can only be called by the current owner. Setting `newOwner` to the zero address is allowed; this can be used to cancel an initiated ownership transfer.\"},\"withdrawProceeds(uint256)\":{\"details\":\"Callable once, by the creator, once the auction has completed,      before or after migration. Pays the part of the raise not reserved      for liquidity. Protocol fees are routed to the fee recipient at buy      time, so the contract custodies exactly `totalRaised` per auction.\"}},\"stateVariables\":{\"MAX_SUPPLY_BOUND\":{\"details\":\"Parameter bounds that keep every curve computation inside      uint256: supply up to 10^18 whole tokens, prices up to 10^27      payment units per token, and raises up to 10^40 units. All far      beyond any real launch.\"},\"MIN_POOL_LIQUIDITY\":{\"details\":\"Bounds on a curve's pool liquidity, about reserve / sqrt(price)      in raw units. Below the floor Uniswap could round a position down      to nothing; the ceiling keeps it under a billionth of a tick's      liquidity cap. A floor on the base price keeps every price a curve      reaches, and the reserve's span, well inside Uniswap's tick range.\"},\"RESERVE_TOKEN_SCALE\":{\"details\":\"Migration mints tokens worth the payment reserve at the final      price, plus 2% (`price` is WAD, hence SCALE). The reserve's range      stops short of zero (see ReservePlacement.RESERVE_SPAN), so its      position takes about 1% less payment per token than one at the      exact value; the spare tokens make the payment run out first, so      all of it goes into the pool. Tokens left over are burned.\"},\"_activePool\":{\"details\":\"Set only for the duration of a price-correction swap, so the swap      callback can be authenticated.\"},\"_tokenPositionId\":{\"details\":\"That second position, kept forever like the first, or zero. Only      `collectFees` needs it.\"},\"claimable\":{\"details\":\"Credited rather than sent so that no recipient can block a         fee collection. USDC can blacklist an address, and a transfer         to a blacklisted creator would otherwise revert it.\"}},\"version\":1},\"userdoc\":{\"events\":{\"HeldTokensUpdated(uint256,uint256)\":{\"notice\":\"`amount` reserve tokens are now held: all of them at migration,         or zero once they are placed.\"}},\"kind\":\"user\",\"methods\":{\"MAX_FEE_BPS()\":{\"notice\":\"Upper bound on the protocol fee, so the owner can never set a         fee that confiscates a meaningful share of a purchase.\"},\"MAX_LP_FEE_SHARE_BPS()\":{\"notice\":\"Upper bound on the protocol's share of trading fees, so a         creator always keeps at least half.\"},\"MIN_LIQUIDITY_BPS()\":{\"notice\":\"Smallest share of the raise a creator may commit to the         Uniswap pool, so no launch ships with a token too thinly         traded to be usable.\"},\"POOL_FEE()\":{\"notice\":\"Pool fee tier for migrated liquidity: 1%, the usual tier for         newly launched, volatile tokens.\"},\"buyTokens(uint256,uint256,uint256)\":{\"notice\":\"Buy `amount` tokens (in token wei) from an auction that hasn't         graduated yet.\"},\"buyTokensWithETH(uint256,uint256)\":{\"notice\":\"`buyTokens` for an auction priced in WETH, paid in plain ETH.         The ETH sent is the most the buyer will pay (`maxCost`); what         the purchase doesn't use is refunded.\"},\"claim(address)\":{\"notice\":\"Withdraw everything credited to you in `token`.\"},\"claimProtocolFees(address)\":{\"notice\":\"Send the protocol's unclaimed fees in `token` to the fee         recipient. Anyone may trigger it.\"},\"claimable(address,address)\":{\"notice\":\"Payouts credited to an account and not yet claimed, by token         then account: a creator's share of pool fees.\"},\"collectFees(uint256)\":{\"notice\":\"Collect the migrated pool's trading fees: the protocol's share         is added to `protocolFees` and the rest is credited to the         creator to `claim`. Anyone may trigger it.\"},\"createAuction((string,string,string,uint256,address,uint256,uint256,uint256,uint256))\":{\"notice\":\"Launch a token with custom curve parameters. Trading starts         immediately; the token graduates to Uniswap once `maxRaise` is         raised.\"},\"custodied(address)\":{\"notice\":\"Tokens this contract owes, per token: raises not yet withdrawn,         payouts not yet claimed and protocol fees not yet claimed.         Anything held above this is excess (e.g. tokens sent here         directly) and can be recovered with `sweep`.\"},\"getSpotPrice(uint256)\":{\"notice\":\"Price of the next whole token, in payment units \\u00d7 1e18.\"},\"heldTokens(uint256)\":{\"notice\":\"Reserve tokens waiting for their pool, opened above the auction         price, to trade back to it. Counted in `custodied`, and can only         leave into a locked position, with `placeHeldTokens`.\"},\"launch(string,string,string,address)\":{\"notice\":\"One-click launch: name, symbol, metadata and the payment token         from the creator, everything else from the protocol's standard         preset for that token.\"},\"launchPresets(address)\":{\"notice\":\"Parameters for one-click launches, per payment token. A token's         preset is unset (zero payment token) until the owner configures it.\"},\"migrate(uint256)\":{\"notice\":\"Move a completed auction's liquidity into Uniswap v3 and unlock         its token. Anyone may call it, so a creator can never hold the         token hostage by not migrating.\"},\"pause()\":{\"notice\":\"Emergency stop for new money: blocks launches and curve buys.         Every way out keeps working while paused (selling back to the         curve, migration, withdrawals, fee collection and claims), so         pausing can never trap a holder's or creator's funds.\"},\"paymentTokenAllowed(address)\":{\"notice\":\"Payment tokens new auctions may be priced in. A token the         creator controls could block transfers and strand buyers, so         only tokens the owner has approved can be used.\"},\"placeHeldTokens(uint256)\":{\"notice\":\"Add a migrated auction's held tokens to its pool, from the         auction price up, and lock them there. Anyone may call it once         the pool has traded back to that price, which holders' sales         do. Until then it reverts and can be retried. The rounding dust         Uniswap doesn't take can't be burned, as the token's ownership         is renounced by now: it stays here, unowed and sweepable.\"},\"positionId(uint256)\":{\"notice\":\"The Uniswap position NFT holding each auction's liquidity. This         contract keeps it forever, so the liquidity is permanently locked.         If the pool was opened above the auction price, it holds only         the payment and a second position holds the tokens, at once or         after `placeHeldTokens`.\"},\"protocolFees(address)\":{\"notice\":\"Protocol fees earned and not yet claimed, per token.         `claimProtocolFees` pays them to the current fee recipient.\"},\"sellTokens(uint256,uint256,uint256)\":{\"notice\":\"Sell `amount` tokens (in token wei) back to the curve of an         auction that hasn't graduated yet. The tokens are burned and the         seller is paid from the raise, at the curve price minus the         protocol fee.\"},\"sellTokensForETH(uint256,uint256,uint256)\":{\"notice\":\"`sellTokens` for an auction priced in WETH, paid out in plain ETH.\"},\"setDefaultFeeBps(uint256)\":{\"notice\":\"Change the fee for auctions created from now on. Existing         auctions keep the fee they were created with, so a creator's         terms can never change mid-sale.\"},\"setDefaultLpFeeShareBps(uint256)\":{\"notice\":\"Change the protocol's share of trading fees for auctions created         from now on. Existing auctions keep the share they were created         with.\"},\"setLaunchPreset((address,uint256,uint256,uint256,uint256,uint256))\":{\"notice\":\"Set the parameters `launch` uses for `preset.paymentToken`.         Applies to launches from now on; existing auctions are         unaffected. Disallowing the token stops its launches.\"},\"setPaymentTokenAllowed(address,bool)\":{\"notice\":\"Allow or disallow a payment token for new auctions. Auctions         already priced in a token carry on if it is disallowed.\"},\"setProtocolFeeRecipient(address)\":{\"notice\":\"Change where protocol fees are sent, including fees earned but         not yet claimed.\"},\"sweep(address,address)\":{\"notice\":\"Recover tokens held above what is owed, such as tokens         transferred to this contract directly. Unwithdrawn raises,         unclaimed payouts and unclaimed fees can never be swept.\"},\"weth()\":{\"notice\":\"Wrapped ether. Auctions priced in it can also be bought and         sold with plain ETH, which is wrapped and unwrapped here. Zero         disables the ETH entry points.\"},\"withdrawProceeds(uint256)\":{\"notice\":\"Transfer an auction's raised payment tokens to its creator.\"}},\"version\":1}},\"settings\":{\"compilationTarget\":{\"src/TokenAuction.sol\":\"TokenAuction\"},\"evmVersion\":\"cancun\",\"libraries\":{},\"metadata\":{\"bytecodeHash\":\"ipfs\"},\"optimizer\":{\"enabled\":true,\"runs\":200},\"remappings\":[\":@openzeppelin/contracts/=lib/openzeppelin-contracts/contracts/\",\":erc4626-tests/=lib/openzeppelin-contracts/lib/erc4626-tests/\",\":forge-std/=lib/forge-std/src/\",\":halmos-cheatcodes/=lib/openzeppelin-contracts/lib/halmos-cheatcodes/src/\",\":openzeppelin-contracts/=lib/openzeppelin-contracts/\"]},\"sources\":{\"lib/openzeppelin-contracts/contracts/access/Ownable.sol\":{\"keccak256\":\"0xff6d0bb2e285473e5311d9d3caacb525ae3538a80758c10649a4d61029b017bb\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://8ed324d3920bb545059d66ab97d43e43ee85fd3bd52e03e401f020afb0b120f6\",\"dweb:/ipfs/QmfEckWLmZkDDcoWrkEvMWhms66xwTLff9DDhegYpvHo1a\"]},\"lib/openzeppelin-contracts/contracts/access/Ownable2Step.sol\":{\"keccak256\":\"0xdcad8898fda432696597752e8ec361b87d85c82cb258115427af006dacf7128c\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://e2c9d517f0c136d54bd00cd57959d25681d4d6273f5bbbc263afe228303772f0\",\"dweb:/ipfs/QmReNFjXBiufByiAAzfSQ2SM5r3qeUErn46BmN3yVRvrek\"]},\"lib/openzeppelin-contracts/contracts/interfaces/IERC1363.sol\":{\"keccak256\":\"0xd5ea07362ab630a6a3dee4285a74cf2377044ca2e4be472755ad64d7c5d4b69d\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://da5e832b40fc5c3145d3781e2e5fa60ac2052c9d08af7e300dc8ab80c4343100\",\"dweb:/ipfs/QmTzf7N5ZUdh5raqtzbM11yexiUoLC9z3Ws632MCuycq1d\"]},\"lib/openzeppelin-contracts/contracts/interfaces/IERC165.sol\":{\"keccak256\":\"0x0afcb7e740d1537b252cb2676f600465ce6938398569f09ba1b9ca240dde2dfc\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://1c299900ac4ec268d4570ecef0d697a3013cd11a6eb74e295ee3fbc945056037\",\"dweb:/ipfs/Qmab9owJoxcA7vJT5XNayCMaUR1qxqj1NDzzisduwaJMcZ\"]},\"lib/openzeppelin-contracts/contracts/interfaces/IERC20.sol\":{\"keccak256\":\"0x1a6221315ce0307746c2c4827c125d821ee796c74a676787762f4778671d4f44\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://1bb2332a7ee26dd0b0de9b7fe266749f54820c99ab6a3bcb6f7e6b751d47ee2d\",\"dweb:/ipfs/QmcRWpaBeCYkhy68PR3B4AgD7asuQk7PwkWxrvJbZcikLF\"]},\"lib/openzeppelin-contracts/contracts/interfaces/draft-IERC6093.sol\":{\"keccak256\":\"0x1b88b3fb3d85ba5496d7d5f396f83ee1fddcdd6762059ff65992655b67920998\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://89393bb3212da1c0889601b9706a07b39419ddc4d2faab9eaf6e7f9152cf6a1c\",\"dweb:/ipfs/QmcCfzzxv1Bkdz1c1yF4gQCeYb6Us5BJANnzTFqawfd1HL\"]},\"lib/openzeppelin-contracts/contracts/token/ERC20/ERC20.sol\":{\"keccak256\":\"0x669464167428061ee0f8618b73b3ee90aff8405683e7ddde8cd77dadaa1afe29\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://0dda78587a7358b4fdf6b9fca0fde5a5e34930f36d5268a16028627fc0170195\",\"dweb:/ipfs/QmQ1b6cCceDRWNxti9HifsTCzmVP25Haxs1bWugm52vTqH\"]},\"lib/openzeppelin-contracts/contracts/token/ERC20/IERC20.sol\":{\"keccak256\":\"0x74ed01eb66b923d0d0cfe3be84604ac04b76482a55f9dd655e1ef4d367f95bc2\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://5282825a626cfe924e504274b864a652b0023591fa66f06a067b25b51ba9b303\",\"dweb:/ipfs/QmeCfPykghhMc81VJTrHTC7sF6CRvaA1FXVq2pJhwYp1dV\"]},\"lib/openzeppelin-contracts/contracts/token/ERC20/extensions/IERC20Metadata.sol\":{\"keccak256\":\"0xd6fa4088198f04eef10c5bce8a2f4d60554b7ec4b987f684393c01bf79b94d9f\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://f95ee0bbd4dd3ac730d066ba3e785ded4565e890dbec2fa7d3b9fe3bad9d0d6e\",\"dweb:/ipfs/QmSLr6bHkPFWT7ntj34jmwfyskpwo97T9jZUrk5sz3sdtR\"]},\"lib/openzeppelin-contracts/contracts/token/ERC20/utils/SafeERC20.sol\":{\"keccak256\":\"0x304d732678032a9781ae85c8f204c8fba3d3a5e31c02616964e75cfdc5049098\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://299ced486011781dc98f638059678323c03079fefae1482abaa2135b22fa92d0\",\"dweb:/ipfs/QmbZNbcPTBxNvwChavN2kkZZs7xHhYL7mv51KrxMhsMs3j\"]},\"lib/openzeppelin-contracts/contracts/utils/Context.sol\":{\"keccak256\":\"0x493033a8d1b176a037b2cc6a04dad01a5c157722049bbecf632ca876224dd4b2\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://6a708e8a5bdb1011c2c381c9a5cfd8a9a956d7d0a9dc1bd8bcdaf52f76ef2f12\",\"dweb:/ipfs/Qmax9WHBnVsZP46ZxEMNRQpLQnrdE4dK8LehML1Py8FowF\"]},\"lib/openzeppelin-contracts/contracts/utils/Panic.sol\":{\"keccak256\":\"0xf7fe324703a64fc51702311dc51562d5cb1497734f074e4f483bfb6717572d7a\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://c6a5ff4f9fd8649b7ee20800b7fa387d3465bd77cf20c2d1068cd5c98e1ed57a\",\"dweb:/ipfs/QmVSaVJf9FXFhdYEYeCEfjMVHrxDh5qL4CGkxdMWpQCrqG\"]},\"lib/openzeppelin-contracts/contracts/utils/Pausable.sol\":{\"keccak256\":\"0xdb484371dfbb848cb6f5d70464e9ac9b2900e4164ead76bbce4fef0b44bcc68f\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://f9d6f6f6600a2bec622f699081b58350873b5e63ce05464d17d674a290bb8a7c\",\"dweb:/ipfs/QmQKVzSQY1PM3Bid4QhgVVZyx6B4Jx7XgaQzLKHj38vJz8\"]},\"lib/openzeppelin-contracts/contracts/utils/ReentrancyGuard.sol\":{\"keccak256\":\"0xa516cbf1c7d15d3517c2d668601ce016c54395bf5171918a14e2686977465f53\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://1e1d079e8edfb58efd23a311e315a4807b01b5d1cf153f8fa2d0608b9dec3e99\",\"dweb:/ipfs/QmTBExeX2SDTkn5xbk5ssbYSx7VqRp9H4Ux1CY4uQM4b9N\"]},\"lib/openzeppelin-contracts/contracts/utils/StorageSlot.sol\":{\"keccak256\":\"0xcf74f855663ce2ae00ed8352666b7935f6cddea2932fdf2c3ecd30a9b1cd0e97\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://9f660b1f351b757dfe01438e59888f31f33ded3afcf5cb5b0d9bf9aa6f320a8b\",\"dweb:/ipfs/QmarDJ5hZEgBtCmmrVzEZWjub9769eD686jmzb2XpSU1cM\"]},\"lib/openzeppelin-contracts/contracts/utils/introspection/IERC165.sol\":{\"keccak256\":\"0x8891738ffe910f0cf2da09566928589bf5d63f4524dd734fd9cedbac3274dd5c\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://971f954442df5c2ef5b5ebf1eb245d7105d9fbacc7386ee5c796df1d45b21617\",\"dweb:/ipfs/QmadRjHbkicwqwwh61raUEapaVEtaLMcYbQZWs9gUkgj3u\"]},\"lib/openzeppelin-contracts/contracts/utils/math/Math.sol\":{\"keccak256\":\"0x59973a93b1f983f94e10529f46ca46544a9fec2b5f56fb1390bbe9e0dc79f857\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://c55ef8f0b9719790c2ae6f81d80a59ffb89f2f0abe6bc065585bd79edce058c5\",\"dweb:/ipfs/QmNNmCbX9NjPXKqHJN8R1WC2rNeZSQrPZLd6FF6AKLyH5Y\"]},\"lib/openzeppelin-contracts/contracts/utils/math/SafeCast.sol\":{\"keccak256\":\"0xc8cae21c9ae4a46e5162ff9bf5b351d6fa6a6eba72d515f3bc1bdfeda7fdf083\",\"license\":\"MIT\",\"urls\":[\"bzz-raw://ce830ebcf28e31643caba318996db3763c36d52cd0f23798ba83c135355d45e9\",\"dweb:/ipfs/QmdGPcvptHN7UBCbUYBbRX3hiRVRFLRwno8b4uga6uFNif\"]},\"src/AuctionToken.sol\":{\"keccak256\":\"0xb95a51fbf0d9f1b9fd907333184e49bbd9ed3d3483bff1d3b2219257b99f5489\",\"urls\":[\"bzz-raw://36ea7fdd539dbfb02f2fbfc86acf86c3292cda6b122ea0c142c8215bce742876\",\"dweb:/ipfs/QmcwmYt4GcLrAiQ9f66okET6LpBYnDmQPLNWKG8meKTZ4x\"]},\"src/BondingCurve.sol\":{\"keccak256\":\"0xcecf8452b4874a79822fb9220c7214bf457e68ed07930a0d4825859c2604cd52\",\"urls\":[\"bzz-raw://bd4f77a78f63bf53544a45cd0d37e1da20a0e1aac5a893a62aca3aaeecad5101\",\"dweb:/ipfs/QmYtjpeLoTpTZuZxvr3yZRkAQ7dmtewXmRnoY63Rp5Jd9X\"]},\"src/ReservePlacement.sol\":{\"keccak256\":\"0x665f125b7cfb1dde9c8b546ff42fffd02c51f5c62a805188f6bf04c6f6239799\",\"urls\":[\"bzz-raw://7221df6b7dad1151e5135d45d50cddb0c7766d3389400c3b7648886db0ccc520\",\"dweb:/ipfs/QmXq7hjsYSKgpLYd7cws2vzL8mgDB5y1CuwyizDk7o465a\"]},\"src/TokenAuction.sol\":{\"keccak256\":\"0x121b67152a0deca43f03cd9d375ba289d40d35550148eb844300af88818942b3\",\"urls\":[\"bzz-raw://1b6deec8d03c2ea585f3e4338c25421d5389ebf0a95b77c51e5b72607cdf0762\",\"dweb:/ipfs/QmZ4a8mCMW3c947CkVo8pPyfjf8DyuxD372oWvZmjwcvex\"]},\"src/interfaces/IUniswapV3.sol\":{\"keccak256\":\"0x773e06f4c1ff91c0a1ee79d5fe77a3340b79625edb29773ddad1ed88769d27d0\",\"urls\":[\"bzz-raw://17946a5bd6c253000d6b0a3d5691ac163b40273fde3645534a3ed050a70053de\",\"dweb:/ipfs/QmPLHEnBjx1bbpBmwVAYqiD7KJDMvQY3jWoeWTMs81fwsm\"]},\"src/interfaces/IWETH9.sol\":{\"keccak256\":\"0x7d420d99e9b9363324ee2fa56de4b3182a463e97195377b8621ee723529a1b9c\",\"urls\":[\"bzz-raw://67011c9c2b8eda3184bf647d902b548fa31a75a0453aec9de1a86b0df8ca42e2\",\"dweb:/ipfs/QmfMG45f3nhCzWRfE2HXxoUNrcPtoopALnZhvcdHfwvaSt\"]}},\"version\":1}",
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
          "stateMutability": "nonpayable",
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
          "renounceOwnership()": {
            "details": "Leaves the contract without owner. It will not be possible to call `onlyOwner` functions. Can only be called by the current owner. NOTE: Renouncing ownership will leave the contract without an owner, thereby disabling any functionality that is only available to the owner."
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
            "details": "Callable once, by the creator, once the auction has completed,      before or after migration. Pays the part of the raise not reserved      for liquidity. Protocol fees are routed to the fee recipient at buy      time, so the contract custodies exactly `totalRaised` per auction."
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
            "notice": "Smallest share of the raise a creator may commit to the         Uniswap pool, so no launch ships with a token too thinly         traded to be usable."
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
          "createAuction((string,string,string,uint256,address,uint256,uint256,uint256,uint256))": {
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
          "launch(string,string,string,address)": {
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
        "keccak256": "0x121b67152a0deca43f03cd9d375ba289d40d35550148eb844300af88818942b3",
        "urls": [
          "bzz-raw://1b6deec8d03c2ea585f3e4338c25421d5389ebf0a95b77c51e5b72607cdf0762",
          "dweb:/ipfs/QmZ4a8mCMW3c947CkVo8pPyfjf8DyuxD372oWvZmjwcvex"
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
  "id": 43
} as const;
