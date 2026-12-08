# Security policy and threat model

## Scope
Fixed-supply ERC-20 implementation intended to be BEP-20 compatible on BNB Smart Chain. Uses OpenZeppelin Contracts. No custom transfer hooks or privileged administrator.

## Main risks
- Incorrect network or wallet selection.
- Compromise of deployer's private key.
- Supply concentration: constructor mints all tokens to deployer.
- User confusion from the BTC_HALAL name or unsupported affiliation claims.
- Dependency/compiler vulnerabilities.
- Mistaking passing unit tests for an audit.

## Prototype controls
- No owner or privileged role.
- No post-deployment mint function.
- No pause, blacklist, transfer fee, or upgrade function.
- Deployment script checks chain ID 97 and explicit opt-in.
- No mainnet configuration or deployment script.
- CI compiles and runs local tests.

## Required before any real launch
1. Independent contract audit and remediation.
2. Reproducible build and verified compiler settings.
3. Secure key management or multisig design.
4. Distribution/vesting review and public wallet disclosures.
5. Legal, tax, privacy, consumer-protection, and Shariah specialist reviews.
6. Incident response and monitoring plan.
7. Explicit approval after reviewing findings.

No bug bounty is active in this experimental release.
