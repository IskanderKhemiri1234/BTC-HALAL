# BTC_HALAL — BNB Smart Chain Mainnet deployment runbook

**Status: PREPARED ONLY — NOT AUTHORIZED / NOT DEPLOYED.**

This runbook prepares a controlled deployment path. It does not authorize broadcasting a transaction. The contract currently mints 100% of the fixed supply to the deployer; this is a material concentration risk and is not the proposed draft allocation.

## Network configuration
- Network: BNB Smart Chain Mainnet
- Chain ID: 56
- Native gas asset: BNB
- Solidity compiler: 0.8.24
- Optimizer: enabled, 200 runs
- Token: BTC_HALAL (name and symbol)
- Decimals: 18
- Initial supply: 100,000,000 tokens
- Constructor allocation: 100% to deployer

## Required local-only environment
Set these variables in a local, ignored `.env` file. Never paste private keys, seed phrases, or RPC credentials into chat, GitHub, an issue, a pull request, or logs.

```dotenv
BSC_MAINNET_RPC_URL=
MAINNET_PRIVATE_KEY=
ALLOW_MAINNET_DEPLOY=false
MAINNET_DEPLOYMENT_CONFIRMATION=
```

The deploy script refuses to proceed unless all of the following are true:
1. The connected chain ID is exactly 56.
2. `ALLOW_MAINNET_DEPLOY=true`.
3. `MAINNET_DEPLOYMENT_CONFIRMATION=BTC_HALAL_BSC_MAINNET_CHAIN_56`.
4. Mainnet RPC and deployer key exist in the local environment.

These software gates are safeguards, not a substitute for the user's final decision. Do not set the confirmation phrase until the exact source commit, bytecode, deployer address, total supply, distribution, gas cost and risk disclosures have been reviewed and the user has explicitly approved the irreversible deployment.

## Pre-broadcast checklist
- [ ] Confirm the exact Git commit and release tag to deploy.
- [ ] Reproduce `npm ci`, `npm run compile`, and `npm test` from a clean checkout.
- [ ] Resolve or explicitly document all dependency advisories.
- [ ] Complete independent smart-contract audit and remediation retest.
- [ ] Confirm whether 100% deployer allocation is intended. If not, redesign and audit before deployment.
- [ ] Independently confirm deployer address and its key custody arrangement.
- [ ] Estimate gas and confirm sufficient BNB is available.
- [ ] Review final public token profile, whitepaper, tokenomics and risk disclosures.
- [ ] Obtain the required professional reviews for the intended activities and target markets.
- [ ] Obtain the user's separate, explicit final approval to broadcast this exact deployment.

## Deployment
After all gates and the final approval are complete, run locally:

```bash
npm run deploy:mainnet
```

The script checks chain ID, opt-in flags and the fixed supply. It writes a deployment record to `deployments/bsc-mainnet-56.json`. That record is local output and should be reviewed before publishing.

## BscScan source verification
1. Open the deployed contract address on BscScan.
2. Select **Contract → Verify and Publish**.
3. Select Solidity (Single file or Standard JSON Input, matching the exact compiler build).
4. Use Solidity 0.8.24, optimizer enabled, 200 runs.
5. Submit the exact source and dependency/library settings from the deployment commit.
6. Confirm BscScan reports the source as verified and that the verified bytecode matches the deployed address.
7. Record the BscScan contract URL and verification timestamp in the public deployment record.

Do not claim verification merely because a form was submitted. Verification is complete only when BscScan displays the verified source for the exact contract address.

## Post-deployment checks
- [ ] Read `name()`, `symbol()`, `decimals()`, `totalSupply()`.
- [ ] Confirm deployer balance equals total supply.
- [ ] Confirm no unexpected privileged functions exist.
- [ ] Test a small transfer only after explicit separate approval and with real-gas risk understood.
- [ ] Publish the exact address, chain ID, source link, transaction hash and supply disclosure.
- [ ] Do not seed liquidity or begin trading without a separate approved market/liquidity plan.

## Important
Mainnet deployment is irreversible. It does not create demand, liquidity, utility, Shariah certification, legal authorization, or exchange listing. Binance listing is not guaranteed. A verified contract is not an audited or regulator-approved contract.
