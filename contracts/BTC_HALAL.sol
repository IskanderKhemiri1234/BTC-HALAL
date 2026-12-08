// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";

/**
 * @title BTC_HALAL
 * @notice Experimental fixed-supply BEP-20-compatible token.
 * @dev BNB Smart Chain supports the ERC-20 interface. No owner, mint, pause,
 * blacklist, tax, or upgrade mechanism is intentionally included.
 * The constructor mints the entire fixed supply to the deployer.
 * This code is experimental and unaudited.
 */
contract BTC_HALAL is ERC20 {
    uint256 public constant INITIAL_SUPPLY = 100_000_000 * 10 ** 18;

    constructor() ERC20("BTC_HALAL", "BTC_HALAL") {
        _mint(msg.sender, INITIAL_SUPPLY);
    }
}
