pragma solidity ^0.8.24;

import "forge-std/Script.sol";
import "../src/HeldTokensPlacer.sol";

/// Deploys HeldTokensPlacer for the TokenAuction at AUCTION, with CREATE2 so
/// its address is known, and can be put in the SDK, beforehand. Signs like
/// Deploy.s.sol: `--account <name>` or `--ledger`, or PRIVATE_KEY on testnets.
contract DeployPlacer is Script {
    function run() external {
        uint256 deployerKey = vm.envOr("PRIVATE_KEY", uint256(0));
        require(deployerKey == 0 || block.chainid != 8453, "Unset PRIVATE_KEY; use --account or --ledger");
        address auction = vm.envAddress("AUCTION");
        require(auction.code.length > 0, "No contract at AUCTION");

        if (deployerKey == 0) vm.startBroadcast();
        else vm.startBroadcast(deployerKey);
        HeldTokensPlacer placer = new HeldTokensPlacer{salt: 0}(TokenAuction(payable(auction)));
        vm.stopBroadcast();

        console.log("HeldTokensPlacer deployed at:", address(placer));
        console.log("For TokenAuction:", auction);
    }
}
