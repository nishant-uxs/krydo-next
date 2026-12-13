# Security Policy

Krydo is an MVP running on the Stellar testnet (Soroban smart contracts). The cryptographic core has been carefully implemented on top of audited primitives (`@noble/curves`, `@noble/hashes`) but the composition itself has **not been externally audited**. Please treat this as a research / pre-production codebase until further notice.

---

## Supported versions

Only the latest commit on `main` is supported. There are no LTS branches yet — Krydo is pre-1.0.

| Version | Supported          |
|---------|--------------------|
| `main`  | ✅ Yes             |
| Older commits | ❌ No        |

---

## Reporting a vulnerability

**Do not open a public GitHub issue for security bugs.**

If you discover a vulnerability in Krydo — cryptographic flaw, authentication bypass, injection vector, on-chain logic issue, anything that could be exploited — please report it privately:

- **GitHub Security Advisory:** https://github.com/nishant-uxs/krydo-next/security/advisories/new
- **Maintainer contact:** https://github.com/nishant-uxs
- **security.txt:** https://www.krydo.in/.well-known/security.txt

Please include:

1. A clear description of the vulnerability and its impact.
2. Steps to reproduce (proof-of-concept code is welcome).
3. Any suggested mitigation, if you have one.
4. Whether you'd like public credit in the fix commit / release notes.

### Expected timeline

| Stage                             | Target      |
|-----------------------------------|-------------|
| Acknowledgement of report         | 48 hours    |
| Initial severity assessment       | 7 days      |
| Patch available (high severity)   | 14 days     |
| Patch available (medium severity) | 30 days     |
| Public disclosure (coordinated)   | 90 days max |

---

## In scope

- Cryptographic correctness of `server/crypto/*` (EC math, Pedersen commitments, sigma protocols).
- Zero-knowledge proof generation / verification in `server/zk-engine.ts`.
- Authentication and authorization flow (Sign-in-with-Stellar ed25519 verification + JWT), including StrKey case-sensitivity handling.
- On-chain contract logic in the Soroban (Rust) crates under `contracts/` (`authority/`, `credentials/`, `audit/`).
- Server-side input validation / injection / SSRF.
- Client-side XSS / CSRF.
- Supply-chain risks in direct dependencies.

## Out of scope

- Denial-of-service attacks against the public demo (if/when one exists).
- Issues in `@noble/curves`, `@noble/hashes`, `@stellar/stellar-sdk`, `express`, or other upstream libraries — please report to the upstream project directly.
- Self-XSS requiring the attacker to have console access on their own machine.
- Outdated deployment environments not matching the `main` branch.
- Social engineering attacks.
- Findings that require physical access to a user's device.

---

## Known limitations (not bugs — documented trade-offs)

These are public design choices, not vulnerabilities:

- **Credentials plaintext lives in Firestore**, not on-chain. Losing Firestore makes commitments un-openable. Mitigation: migrate to IPFS/Arweave with user-held keys (planned).
- **Server-side ZK proving.** `POST /api/zk/generate` reads plaintext `claimData` from Firestore and builds the proof on the Krydo backend. This is not browser/device-only. Mitigation: client-side proving (planned privacy hardening).
- **SIWS nonces are in-memory.** Single-process: random, TTL, single-use, address-bound. Multi-instance / serverless replicas do not share the nonce store — use a persistent store for true horizontal safety.
- **Presentation requests / challenges are in-memory** (same multi-instance caveat). Replay protection holds within one process; persist for horizontal scale.
- **JWT has no revocation list.** Compromised tokens remain valid until expiry unless `JWT_SECRET` is rotated. TTL remains 7 days (no refresh-token path yet).
- **Single-key root authority.** The deployer account (`G...`) is the root. Compromise = total compromise. Mitigation: migrate to a multi-sig / threshold-signed root account (planned).
- **Off-chain ZK verifier.** Proofs are verified by our backend, not by a Soroban contract. A malicious backend could return false positives. Mitigation: ship an on-chain Groth16/PLONK verifier (planned).
- **VP protocol is Krydo-native.** Presentation requests, challenge/audience binding, and replay exist (`PRESENTATIONS.md`). Holder device signatures and full W3C Data Integrity proofs are not implemented yet.
---

## Responsible disclosure philosophy

We follow [coordinated disclosure](https://en.wikipedia.org/wiki/Coordinated_vulnerability_disclosure). Reporters who give us a reasonable window to patch before public disclosure will always be credited (unless they request anonymity). Public naming-and-shaming without prior private contact will not be celebrated.

Thank you for helping keep Krydo safe.
