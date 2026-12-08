# BTC_HALAL v0.1.0 — Release candidate

**Status:** experimental source release; not a mainnet token launch.

## Included
- Fixed-supply ERC-20 implementation intended to be BEP-20 compatible.
- 100,000,000 token supply with 18 decimals.
- Standard ERC-20 transfer and allowance behavior.
- No post-deployment mint, owner/admin, pause, blacklist, fee, or upgrade mechanism.
- Hardhat compile and automated unit tests.
- BNB Smart Chain Testnet deployment script with chain-ID and explicit opt-in guards.
- Arabic and English project documentation.

## Verification
The GitHub Actions run for commit `752a231800bdc5424878859acf9cd5812427ed35` completed successfully:
- Dependency installation: passed.
- Solidity compilation: passed (6 Solidity files; compiler 0.8.24).
- Unit tests: **7 passing**.

## Important security notice
The CI install reported **52 dependency vulnerabilities (20 low, 15 moderate, 17 high)**. These are not yet triaged or remediated. This release must therefore be treated as an experimental source snapshot, not a security-cleared production release. A committed lockfile and dependency audit/remediation are required before calling it stable.

## Token distribution limitation
The constructor mints 100% of the supply to the deployer. The proposed allocation in TOKENOMICS.md is not implemented. Do not describe the draft allocation as actual distribution.

## Not included / not authorized
- No mainnet deployment.
- No presale, fundraising, public sale, liquidity pool, or real-money trading.
- No Shariah certification or claim of religious compliance.
- No guarantee of Binance or any exchange listing.

A successful test suite is not an independent smart-contract audit. Legal, tax, consumer-protection, security, and qualified independent Shariah reviews remain necessary before any real-world launch.
