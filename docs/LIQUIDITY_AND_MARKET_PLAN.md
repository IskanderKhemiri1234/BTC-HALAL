# BTC_HALAL — liquidity and trading readiness study

**Status: RESEARCH ONLY — no pool, liquidity deposit, market-making, or trading is authorized or implemented.**

## 1. Current readiness
- No mainnet contract address exists.
- The token has no established utility, market price, trading history, or community demand.
- The current contract assigns 100% of supply to the deployer. The draft token allocation is not implemented.
- No BNB, stablecoin reserve, market-maker agreement, liquidity budget, or operating treasury has been committed.
- A token contract alone does not create a market or guarantee buyers.

## 2. Candidate venues and pairs
PancakeSwap is a possible BNB Chain venue, not a commitment or guarantee of acceptance or meaningful volume.

Potential pairs for later evaluation:
- BTC_HALAL / USDT: easier quoted price reference for users, but requires USDT plus BTC_HALAL liquidity and introduces stablecoin/counterparty and market risks.
- BTC_HALAL / WBNB: native BNB ecosystem route, but price is quoted against a volatile asset and still requires both sides of the pool.

Do not select a pair until actual utility, audience, treasury/custody, initial price methodology, and capital budget are decided.

## 3. V2 versus V3
PancakeSwap V2 uses a conventional pool with LP tokens and a fixed 0.25% swap fee according to its current documentation. V3 uses concentrated-liquidity positions represented by transferable NFTs; fee tiers currently include 0.01%, 0.05%, 0.25%, and 1% for EVM pools. V3 liquidity outside the selected price range becomes inactive and earns no fees. V3 LP fees are not automatically compounded.

For a new, volatile and unproven token, concentrated liquidity can require active range management and can leave the pool with only one asset after price exits the range. A simpler broad-range pool may be easier to understand operationally, but its actual suitability depends on capital, expected volume and current venue mechanics. No tier or venue is selected in this draft.

## 4. Price formation and capital
The initial pool reserve ratio determines the starting exchange price. A small pool can be moved sharply by relatively small trades, resulting in high slippage and price manipulation risk. Token supply is not equivalent to market capitalization, and a displayed price is not evidence of realizable value.

A credible liquidity plan needs:
- A transparent and defensible initial price methodology.
- Real capital on both sides of the pair.
- A disclosed maximum liquidity budget and source of funds.
- Independent treasury custody or a documented multisig policy where appropriate.
- Clear disclosure of LP ownership, lock-up/withdrawal rights, and any conflicts.
- Stress tests for large buys/sells, low-volume periods, price impact and liquidity withdrawal.
- A plan for monitoring, rebalancing, incident response and public reporting.

With a zero budget, the project can research and simulate liquidity, but it cannot responsibly create meaningful mainnet liquidity or promise tradability.

## 5. Liquidity-provider risks
- Impermanent loss / divergence loss if relative asset prices move.
- Smart-contract, router, pool, wallet and approval risks.
- Concentrated-liquidity positions can move out of range and stop earning fees.
- LP fees are not guaranteed income; volume may be negligible and fees may not cover losses.
- Liquidity can be withdrawn according to the position's control rights; a public pool is not automatically locked.
- A transferable V3 position NFT represents control of the position and its underlying assets.

## 6. Launch sequence — proposed, not authorized
1. Establish real token utility and a transparent, audited distribution plan.
2. Resolve whether deployer concentration remains or implement an independently reviewed allocation/vesting design.
3. Obtain independent contract audit and complete testnet rehearsal.
4. Define lawful markets, risk disclosures, custody and treasury governance.
5. Set a budget that can be lost in full without harming users or essential obligations.
6. Compare pair, venue, fee tier, expected slippage and liquidity depth using a documented model.
7. Obtain separate approval for each real transaction: token deployment, liquidity addition, LP position/lock, and trading.
8. Publish pool address, LP ownership/control, initial reserves, price methodology and risks.

## 7. Trading and exchange listing
Do not use wash trading, self-trading, volume guarantees, undisclosed paid promotion, price support promises, or misleading market-cap claims. Do not promise returns or imply that Binance will list the token. Exchange listing is a separate discretionary process and is not guaranteed by contract verification or liquidity creation.

## Sources
- PancakeSwap liquidity pools, V2/V3 mechanics and impermanent-loss explanation: https://docs.pancakeswap.finance/earn/pancakeswap-pools
- PancakeSwap EVM liquidity guide: https://docs.pancakeswap.finance/earn/pancakeswap-pools/liquidity-guide
- PancakeSwap swap fee tiers and routing: https://docs.pancakeswap.finance/trade/pancakeswap-exchange/fees-and-routes
- BscScan source verification guidance: https://info.bscscan.com/how-to-verify-contracts/

This is a technical planning document, not a financial, legal or Shariah opinion.
