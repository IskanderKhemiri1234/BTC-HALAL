# BTC_HALAL

**Status:** experimental / pre-launch. **Name and symbol:** BTC_HALAL. **Target:** BNB Smart Chain, BEP-20-compatible. **Target supply:** 100,000,000 tokens, 18 decimals.

This repository is an experimental token contract and documentation only. It is not an offer, investment solicitation, religious certification, or promise of exchange listing. No mainnet deployment, presale, liquidity pool, or public distribution is authorized.

## Safety boundary
- Hardhat local network is the default.
- Testnet deployment requires chain ID 97 and explicit `ALLOW_TESTNET_DEPLOY=true`.
- No mainnet RPC, private key, or mainnet deployment task is included.
- Never commit seed phrases, private keys, API keys, or wallet backups.
- Testnet tokens have no monetary value.

## Layout
```
contracts/BTC_HALAL.sol
test/BTC_HALAL.test.js
scripts/deploy-testnet.js
docs/WHITEPAPER_EN.md
docs/WHITEPAPER_AR.md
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
npm install
npm run compile
npm test
```
Tests run on a local in-memory Hardhat chain; they do not use real funds or contact BNB Chain.

## Optional testnet deployment
Use a newly created test-only wallet, obtain tBNB from the official BNB Chain faucet, copy `.env.example` to `.env`, fill only testnet values, and set `ALLOW_TESTNET_DEPLOY=true`. Then run `npm run deploy:testnet`. The script checks chain ID 97 and explicit opt-in. Never use a wallet holding real assets.

## Limitations
The prototype mints the entire fixed supply to the deployer. It does not implement proposed allocation, vesting, treasury, governance, staking, rewards, or liquidity. Tokenomics percentages are discussion-only. The name does not imply affiliation with Bitcoin or Binance. No Shariah-compliance claim is made. The code is unaudited; passing tests is not an audit. Binance listing is not guaranteed.

MIT license for this experimental source code, subject to later legal review.
