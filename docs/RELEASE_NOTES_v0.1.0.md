# BTC_HALAL v0.1.0 — Experimental source release

**Status:** experimental software/source release only. This is not a mainnet token launch, public offer, or security certification.

## Included
- Fixed-supply ERC-20 implementation intended to be BEP-20 compatible.
- 100,000,000 token supply with 18 decimals.
- Standard ERC-20 transfer and allowance behavior.
- No post-deployment mint, owner/admin, pause, blacklist, fee, or upgrade mechanism.
- Hardhat compile and automated tests.
- Deterministic transfer fuzz-style test and supply/balance-conservation invariants.
- BNB Smart Chain Testnet deployment script with chain-ID and explicit opt-in guards.
- Arabic and English project documentation.
- Committed npm lockfile and CI installation using `npm ci`.

## Latest automated verification
GitHub Actions run 48083004961:
- `npm ci`: passed.
- Solidity compilation: passed (Solidity 0.8.24).
- Tests: **9 passing**, including a deterministic 100-operation transfer sequence and invariants.
- npm audit: **0 Critical, 0 High, 3 Moderate, 12 Low**.
- Critical/High dependency gate: passed.

These are automated project checks, not an independent audit. Moderate and Low dependency advisories remain and should continue to be triaged.

## Token distribution limitation
The constructor mints 100% of the supply to the deployer. The proposed allocation in TOKENOMICS.md is not implemented. Do not describe the draft allocation as actual distribution.

## External reviews still outstanding
- Independent third-party smart-contract audit and remediation retest.
- More extensive independent fuzzing/invariant testing.
- Written legal opinion from qualified Moroccan counsel and counsel for every target market.
- Written independent Shariah review by qualified specialists.

The project must not claim it is audited, legally approved, Shariah-compliant, halal-certified, or guaranteed to be listed on Binance.

## Not included / not authorized
- No mainnet deployment.
- No presale, fundraising, public sale, liquidity pool, or real-money trading.
- No token distribution or investment solicitation.

A passing CI run is not a guarantee of security or regulatory permission. The external review briefs in `docs/INDEPENDENT_AUDIT_SCOPE.md` and `docs/LEGAL_SHARIAH_REVIEW_BRIEF.md` define the required work before any real-world activity.
