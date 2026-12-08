# Release checklist — BTC_HALAL

## Local development
- [ ] Review exact source files and commit.
- [ ] Install dependencies with `npm ci`.
- [ ] Run `npm run compile`.
- [ ] Run `npm test`.
- [ ] Review compiler version and generated artifacts.
- [ ] Confirm no secrets or `.env` files are committed.
- [ ] Review current npm audit findings; do not silently waive Moderate/Low advisories.

## Testnet
- [ ] Use a new test-only wallet.
- [ ] Confirm chain ID 97.
- [ ] Use testnet faucet funds only.
- [ ] Set `ALLOW_TESTNET_DEPLOY=true` intentionally.
- [ ] Deploy only to BNB Smart Chain Testnet.
- [ ] Verify contract source and constructor supply.
- [ ] Test transfers between at least two test wallets.
- [ ] Record transaction and contract addresses.

## Mainnet preparation
- [ ] Review `docs/MAINNET_DEPLOYMENT_RUNBOOK.md`.
- [ ] Confirm exact final source commit and reproducible bytecode.
- [ ] Resolve or document dependency advisories.
- [ ] Complete independent contract audit and remediation retest.
- [ ] Decide whether 100% initial deployer allocation is intentional; redesign and audit if not.
- [ ] Finalize tokenomics and custody/distribution plan; ensure public statements match code.
- [ ] Confirm deployer address and secure local key custody.
- [ ] Estimate gas in BNB and approve actual cost.
- [ ] Complete product utility, risk disclosures, and public token profile.
- [ ] Complete required market-specific professional reviews.
- [ ] Obtain separate, explicit user approval for the exact irreversible mainnet transaction.
- [ ] Keep all secrets local; never share private keys or seed phrases in chat.

## Post-deployment (only after approval)
- [ ] Record chain ID, contract address, transaction hash, block number and deployer.
- [ ] Verify exact source and compiler settings on BscScan.
- [ ] Confirm name, symbol, decimals, totalSupply and deployer balance.
- [ ] Publish only verified facts and actual distribution.
- [ ] Review liquidity separately; no automatic pool creation or trading.

This checklist is not approval to launch, sell, distribute or create a liquidity pool.
