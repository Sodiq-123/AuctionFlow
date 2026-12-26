pragma solidity ^0.8.24;

import "forge-std/Script.sol";
import "../src/HeldTokensPlacer.sol";

/// Deploys HeldTokensPlacer for the TokenAuction at AUCTION, with CREATE2 so
/// its address is known, and can be put in the SDK, beforehand. Signs like
/// Deploy.s.sol: `--account <name>` or `--ledger`, or PRIVATE_KEY on testnets.
/// Anyone can deploy it first, to the same address with the same code, so
/// finding it already there is a success.
contract DeployPlacer is Script {
    function run() external {
        uint256 deployerKey = vm.envOr("PRIVATE_KEY", uint256(0));
        require(deployerKey == 0 || block.chainid != 8453, "Unset PRIVATE_KEY; use --account or --ledger");
        address auction = vm.envAddress("AUCTION");
        require(auction.code.length > 0, "No contract at AUCTION");

        address expected = vm.computeCreate2Address(
            0, keccak256(abi.encodePacked(type(HeldTokensPlacer).creationCode, abi.encode(auction)))
        );
        if (expected.code.length > 0) {
            console.log("HeldTokensPlacer already deployed at:", expected);
            return;
        }

        if (deployerKey == 0) vm.startBroadcast();
        else vm.startBroadcast(deployerKey);
        HeldTokensPlacer placer = new HeldTokensPlacer{salt: 0}(TokenAuction(payable(auction)));
        vm.stopBroadcast();

        console.log("HeldTokensPlacer deployed at:", address(placer));
        console.log("For TokenAuction:", auction);
    }
}
