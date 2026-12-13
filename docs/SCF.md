# Krydo — Stellar Community Fund dossier

Public page: https://www.krydo.in/scf  
Product: https://www.krydo.in  
Source: https://github.com/nishant-uxs/krydo-next  
License: MIT

This dossier is the single source for an SCF Build interest form and a later Build submission. Facts below are limited to what can be checked from the live product, the public repository, or Stellar testnet.

## One-line pitch

Krydo lets a verifier check a financial or identity predicate on Stellar without receiving the underlying document or raw value.

## Problem

Eligibility checks still collect more data than the decision needs. A lender asking whether income is at least a threshold often receives salary, employer, bank statements, and identity documents. Those files can leak, be reused, and remain after the check is finished.

## What already works

- Issuers are registered through `KrydoAuthority`.
- Credential hashes and revocation state live on `KrydoCredentials`. Plaintext claims stay off-chain.
- Holders prove predicates with sigma-protocol zero-knowledge proofs over Pedersen commitments. The verifier learns pass or fail, plus public metadata needed to check the credential.
- `KrydoAudit` anchors off-chain events.
- Wallet login uses Sign-In with Stellar (SIWS / SEP-53). State-changing actions are signed by the acting wallet.
- Public verifier: https://www.krydo.in/verify
- Android holder app is distributed as an APK from https://www.krydo.in/download

Current network is Stellar testnet. Proof generation today runs on the Krydo backend from off-chain claims. Client-side proving is planned privacy hardening, and it is listed as a tranche deliverable rather than as a finished feature.

## Why Stellar

Stellar is the trust layer, not a document store.

- Soroban contracts hold issuer authorization, credential hashes, revocation, and audit anchors.
- Sub-cent fees make repeated issuance, revocation, and verification checks practical.
- SIWS ties the holder session to a Stellar account without sending the seed to the server.
- Freighter and Stellar Wallets Kit are already the connect path.

A reviewer can confirm the contracts on testnet:

| Contract | ID | Explorer |
| --- | --- | --- |
| KrydoAuthority | `CDBYAPYW34OCTNMTT3H75XLC2JRA7HD4ULA5YVJ75SISM67GPCD6FNK2` | https://stellar.expert/explorer/testnet/contract/CDBYAPYW34OCTNMTT3H75XLC2JRA7HD4ULA5YVJ75SISM67GPCD6FNK2 |
| KrydoCredentials | `CD7PFDNVL2V4SO4WQWP225CJRYV24GIGM3ZALS2WHIEM6UINQK7KJCOV` | https://stellar.expert/explorer/testnet/contract/CD7PFDNVL2V4SO4WQWP225CJRYV24GIGM3ZALS2WHIEM6UINQK7KJCOV |
| KrydoAudit | `CALAZRCMK2POSKYEXA7LB3SPIBU5555SD5LX53LHC2YYCSZMYEQVXJSX` | https://stellar.expert/explorer/testnet/contract/CALAZRCMK2POSKYEXA7LB3SPIBU5555SD5LX53LHC2YYCSZMYEQVXJSX |

Deployer: `GC5VBHY5DWV7NTL4PCQL3XGOE4FY2DJHM2JYLRC6YS2IHYTPDZ4DOFIU`  
Deployment record: `contracts/deployment.json`

Stellar Expert contract stats read on 13 December 2026:

| Contract | Invocations | Events | Storage entries | Errors |
| --- | ---: | ---: | ---: | ---: |
| KrydoAuthority | 2 | 1 | 2 | 0 |
| KrydoCredentials | 8 | 7 | 8 | 0 |
| KrydoAudit | 6 | 5 | 1 | 0 |

These counts show a deployed, used testnet system. They are not a claim of production user volume.

## Architecture

```text
Issuer wallet
  -> SIWS session
  -> issue credential hash to KrydoCredentials
  -> plaintext claim stored off-chain

Holder wallet
  -> request a predicate proof
  -> proof generated from the off-chain claim
  -> share a verify link or QR

Verifier
  -> POST /api/verify or /api/zk/verify
  -> check proof, expiry, revocation, issuer status
  -> read the on-chain anchor
  -> receive pass/fail without the raw claim
```

Contracts:

- `contracts/authority/src/lib.rs`
- `contracts/credentials/src/lib.rs`
- `contracts/audit/src/lib.rs`

## Differentiation

Krydo is a selective-disclosure check on top of existing identity flows. It is not a replacement for a national document wallet, and it does not put personal data on the ledger.

Compared with sharing a full credential file, the verifier receives a boolean result and the public status of the credential. Compared with a SNARK stack, the current proof system uses sigma protocols and does not require a trusted setup ceremony.

## Verifiable traction

Use only these checks in the application:

- Live product: https://www.krydo.in
- About and founders: https://www.krydo.in/about
- Public source and MIT license: https://github.com/nishant-uxs/krydo-next
- Testnet contracts listed above
- Honorable Mention, Rise In 21-Day Stellar Sprint Delhi, for the privacy credential protocol on Soroban
- Rank 4, Smart India Hackathon 2026 internal round at Bennett University

Do not attach generated user lists or unverified usage numbers.

## Team

- Nishant Agarwal, co-founder. Architecture, cryptography, Stellar and Soroban integration. https://nishantx.in · https://github.com/nishant-uxs
- Adarsh Agrahari, co-founder. Product and full-stack delivery.

Both are Bennett University students. The team has already shipped the testnet contracts, wallet auth, issuer flow, proof flow, public verifier, and Android holder app.

## Track

Apply to the **Open Track**. Krydo is a credentials primitive on Soroban, not a wallet, anchor, or passkey integration.

If the SCF review says the team should start with a smaller local award, use the same dossier for an Instaward through a Stellar ambassador chapter, then return to Build.

## Open-source plan

The Soroban contracts are already in the public MIT repository. The plan is to keep `KrydoAuthority`, `KrydoCredentials`, and `KrydoAudit` public, publish mainnet contract IDs and WASM hashes after deployment, and keep the verifier API documented so another Stellar app can check a presentation without using the Krydo UI.

## Threat model

| Threat | Current control | Remaining gap |
| --- | --- | --- |
| Raw claim disclosure through the public verify API | `/api/verify` returns status and hash metadata, not `claimData` | Keep this invariant covered by tests |
| Proof accepted after revoke, expiry, or issuer delist | `/api/zk/verify` rechecks live credential and issuer status | Same check must hold on mainnet reads |
| Replay of a presentation | Presentation requests bind challenge, audience, and expiry | Request store is in-memory and must be persisted before multi-instance deploy |
| Stolen wallet session | SIWS nonce is random, address-bound, and single-use | Nonce store is in-memory |
| Compromised root key | Deployer account is the current root | Move root authority to a multi-sig account before mainnet |
| Backend sees plaintext while proving | Documented limitation | Client-side proving |
| Backend returns a false verification result | Proof verification is off-chain today | Publish verifier inputs and consider an on-chain verifier later |
| Lost off-chain claim store | Hashes remain on-chain, claims would be unusable | User-held or replicated claim storage |

## Monitoring plan

Watch these signals on testnet first, then on mainnet:

- Authority whitelist add and remove events
- Credential issue, revoke, and renew transactions
- Audit anchors
- Failed public verifications, grouped by reason: missing hash, revoked, expired, issuer inactive, proof expired
- SIWS failures and reused-nonce attempts
- Contract invocation errors from the three Krydo contract IDs

A tranche is complete only when a reviewer can open the contract on stellar.expert and match the event or transaction to the deliverable.

## Proposed tranches

These amounts are a proposed development budget for the application. They are not money already spent. Marketing and token incentives are excluded.

### Tranche 1 — privacy and deployment hardening — $8,000

- Generate proofs on the holder device or browser so the backend does not need the raw claim to build a proof.
- Persist SIWS nonces and presentation challenges.
- Publish integrator notes for `POST /api/verify`, `POST /api/zk/verify`, and presentation verification.

Check: merged source, passing tests, and a testnet proof whose verify response still omits the raw claim.

### Tranche 2 — testnet pilot and monitoring — $10,000

- Apply the threat-model fixes that block a pilot: persisted replay protection, monitored revoke and issuer events.
- Run one documented testnet pilot with a campus or eligibility issuer.
- Record contract IDs, transaction hashes, and verification results.

Check: threat-model notes, monitoring output, pilot write-up, and matching testnet transactions.

### Tranche 3 — mainnet launch — $7,000

- Deploy the three contracts to Stellar mainnet.
- Move root authority off the single deployer key.
- Publish mainnet contract IDs, WASM hashes, and a public verify path against those contracts.

Check: mainnet explorer links and the deployment manifest in the repository.

Proposed total: **$25,000** in development cost, paid against these deliverables.

## Interest form answers

**Project name:** Krydo

**Website:** https://www.krydo.in

**Track:** Open Track, SCF Build

**What are you building?**

Krydo is privacy-preserving financial trust infrastructure on Stellar. Issuers write credential hashes to Soroban contracts. Holders prove a predicate, such as an income or credit threshold, with a zero-knowledge proof. The verifier learns whether the check passes, not the raw value. The product is live at https://www.krydo.in and the contracts are public on Stellar testnet.

**Why Stellar?**

Issuer authorization, credential hashes, revocation, and audit anchors need a public ledger with low fees. Soroban holds those trust records. SIWS binds the session to a Stellar wallet. Personal data stays off-chain.

**Current traction:**

Working testnet product, public verifier, Android holder app, MIT source, Honorable Mention at the Rise In Stellar Sprint Delhi, and rank 4 in the Bennett University SIH 2026 internal round. On-chain activity is visible on the three testnet contract pages.

**What will the award fund?**

Client-side proving, durable auth and presentation storage, a documented testnet pilot, monitoring, and mainnet deployment of the three contracts.

**Referral code:** leave blank unless a Stellar community member provides one.

## AI assistance

Some documentation and code in this repository were prepared with AI assistance and reviewed against the running product. Application claims should stay limited to the verifiable items in this dossier.
