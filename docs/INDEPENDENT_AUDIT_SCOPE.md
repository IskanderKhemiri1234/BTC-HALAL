# Independent security audit engagement brief — BTC_HALAL

**Status:** Prepared for external engagement; no independent audit has been completed.

## Scope
Engage an independent Solidity/security firm with no development or financial relationship to the project to review:
- `contracts/BTC_HALAL.sol` and the exact compiler/OpenZeppelin dependency versions.
- ERC-20/BEP-20 compatibility and edge cases.
- Constructor supply minting, decimals, transfer/allowance behavior, and event correctness.
- Access-control absence and whether the deployer concentration creates material governance/custody risks.
- Compiler settings, bytecode reproducibility, deployment script/network checks, and verification process.
- Dependency supply-chain risks and build workflow permissions.
- Threat model, abuse cases, denial-of-service exposure, and operational key management.

## Required testing
- Manual line-by-line review.
- Static analysis (Slither or equivalent) with raw output.
- Property-based/fuzz testing and invariant tests with reproducible seeds.
- Boundary tests for zero address, zero amount, max uint, insufficient balance, allowance changes, and repeated transfers.
- Independent reproduction of build and test results from the committed lockfile.
- Verification that deployed bytecode matches the reviewed source if/when a testnet deployment is authorized.

## Required deliverables
1. Signed report identifying reviewer, date, exact commit SHA, compiler and dependency versions.
2. Findings classified Critical/High/Medium/Low/Informational with impact, likelihood, proof of concept, and remediation.
3. Retest report proving each Critical/High finding closed.
4. Explicit residual-risk statement and audit limitations.

## Acceptance criteria
- No unresolved Critical or High findings.
- All Medium findings either fixed or explicitly accepted by a documented risk owner.
- Reproducible clean build from lockfile.
- Fuzz/invariant test suite passes in the reviewer's environment.
- No statement of "audited" until the signed report and remediation retest are published.

## Independence and limitations
The project developers' own review, automated CI, and ChatGPT-assisted analysis are not an independent audit. This brief is a request-for-proposal scope, not an audit certificate.
