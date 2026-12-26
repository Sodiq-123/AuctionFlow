pragma solidity ^0.8.24;

import "forge-std/Test.sol";
import "../../script/Deploy.s.sol";
import "../../script/DeployPlacer.s.sol";

/// The deploy scripts, as they would run on Base. One test, because the
/// scripts read environment variables, which parallel tests share.
contract DeployForkTest is Test {
    address constant CREATE2_FACTORY_ = 0x4e59b44847b379578588920cA78FbF26c0B4956C;

    function setUp() public {
        string memory rpc = vm.envOr("BASE_RPC_URL", string(""));
        if (bytes(rpc).length == 0) {
            vm.skip(true);
            return;
        }
        vm.createSelectFork(rpc, 52_984_000);
        vm.setEnv("PRIVATE_KEY", "0"); // never the key in .env
        vm.setEnv("FEE_RECIPIENT", vm.toString(makeAddr("feeRecipient")));
    }

    function test_deployScripts() public {
        // On Base the owner must be a contract: not missing, not a single key.
        Deploy deploy = new Deploy();
        vm.setEnv("NEW_OWNER", vm.toString(address(0)));
        vm.expectRevert("Set NEW_OWNER to the Safe");
        deploy.run();
        vm.setEnv("NEW_OWNER", vm.toString(makeAddr("someone")));
        vm.expectRevert("Set NEW_OWNER to the Safe");
        deploy.run();
        vm.setEnv("NEW_OWNER", vm.toString(address(new Deploy()))); // any contract
        deploy.run();

        // Someone deploying the placer first changes nothing: same address,
        // same code, and the script says so instead of failing.
        TokenAuction auction = new TokenAuction(
            address(1), 100, INonfungiblePositionManager(0x03a520b32C04BF3bEEf7BEb72E919cf822Ed34f1), IWETH9(address(0))
        );
        vm.setEnv("AUCTION", vm.toString(address(auction)));
        bytes memory init = abi.encodePacked(type(HeldTokensPlacer).creationCode, abi.encode(auction));
        address placer = vm.computeCreate2Address(0, keccak256(init), CREATE2_FACTORY_);
        DeployPlacer deployPlacer = new DeployPlacer();
        uint256 snapshot = vm.snapshotState();
        deployPlacer.run();
        assertEq(address(HeldTokensPlacer(placer).auction()), address(auction), "deployed where expected");
        vm.revertToState(snapshot);

        vm.prank(address(0xbad));
        (bool ok,) = CREATE2_FACTORY_.call(abi.encodePacked(bytes32(0), init));
        assertTrue(ok);
        deployPlacer.run();
        assertEq(address(HeldTokensPlacer(placer).auction()), address(auction));
    }
}
