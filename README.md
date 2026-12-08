# BTC_HALAL

**Status:** experimental / pre-launch. **Name and symbol:** BTC_HALAL. **Target:** BNB Smart Chain, BEP-20-compatible. **Proposed supply:** 100,000,000 tokens, 18 decimals.

This repository contains an experimental token contract and project documentation. It is not an offer, investment solicitation, religious certification, or promise of exchange listing. No mainnet deployment, presale, liquidity pool, or public distribution has yet been authorized.

## Safety boundary
- Hardhat local network is the default.
- Testnet deployment requires chain ID 97 and explicit `ALLOW_TESTNET_DEPLOY=true`.
- Mainnet configuration is prepared for chain ID 56, but deployment is separately guarded by two explicit environment confirmations.
- Never commit seed phrases, private keys, API keys, RPC credentials, wallet backups, or `.env`.
- Testnet tokens have no monetary value.

## Layout
```
contracts/BTC_HALAL.sol
test/BTC_HALAL.test.js
scripts/deploy-testnet.js
scripts/deploy-mainnet.js
docs/MAINNET_DEPLOYMENT_RUNBOOK.md
docs/TOKEN_PROFILE_AR.md
docs/TOKEN_PROFILE_EN.md
docs/TOKENOMICS.md
docs/SECURITY.md
docs/RELEASE_CHECKLIST.md
.github/workflows/ci.yml
hardhat.config.js
package.json
.env.example
.gitignore
```

## Local setup
Requirements: Node.js 20+ and npm 10+.
```bash
npm ci
npm run compile
npm test
```
Tests run on a local in-memory Hardhat chain and do not use real funds or contact BNB Chain.

## Optional testnet deployment
Use a newly created test-only wallet, obtain tBNB from the official BNB Chain faucet, copy `.env.example` to `.env`, fill only testnet values, and set `ALLOW_TESTNET_DEPLOY=true`. Then run `npm run deploy:testnet`. The script checks chain ID 97 and explicit opt-in. Never use a wallet holding real assets.

## Mainnet preparation — not a launch authorization
The BNB Smart Chain Mainnet network profile and a guarded deployment script are included for preparation only. Read `docs/MAINNET_DEPLOYMENT_RUNBOOK.md`. The script requires chain ID 56, a local RPC/key, `ALLOW_MAINNET_DEPLOY=true`, and `MAINNET_DEPLOYMENT_CONFIRMATION=BTC_HALAL_BSC_MAINNET_CHAIN_56`. Do not set these deployment flags until the final source, supply, distribution, deployer address, gas cost, risk disclosures, and release gates have been reviewed and the user has explicitly approved the exact irreversible deployment.

## Supply and distribution
The contract mints 100% of the fixed 100,000,000 supply to the deployer. The allocation percentages in `docs/TOKENOMICS.md` are discussion-only and are not implemented. Do not present them as actual distribution. If a different distribution is desired, redesign and audit the contract before launch.

## Limitations
No post-deployment mint, owner/admin, pause, blacklist, transfer tax, proxy, or upgrade mechanism is present in the current source. No treasury, vesting, governance, staking, rewards, or liquidity pool is implemented. The name does not imply affiliation with Bitcoin or Binance. No Shariah-compliance claim is made. The code is not independently audited; passing CI is not an audit. Binance listing is not guaranteed.
