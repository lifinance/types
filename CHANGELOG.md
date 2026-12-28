# Changelog

## 21.0.0

### Major Changes

- [#637](https://github.com/lifinance/types/pull/637) [`8f153f5`](https://github.com/lifinance/types/commit/8f153f5d8d4f24c8fc0fa1cefddc99ad3e9d8b55) Thanks [@thesems](https://github.com/thesems)! - Remove the deprecated chain Abstract (`ABS`, 2741) from `ChainKey` and `ChainId`. The chain shut down on 2026-12-15.
  No coin key goes with it: every coin Abstract had (`ETH`, `USDT`, `USDCe`, `WETH`) is on other chains too.

## 20.6.0

### Minor Changes

- [#621](https://github.com/lifinance/types/pull/621) [`c987fbc`](https://github.com/lifinance/types/commit/c987fbc50f5f3885363a41ccc23281a86fbe2c41) Thanks [@thesems](https://github.com/thesems)! - Add optional `svmReserveAccounts` to quote and route options, keeping Solana account locks free for a caller's transaction wrapper.

## 20.5.0

### Minor Changes

- [#614](https://github.com/lifinance/types/pull/614) [`de41e41`](https://github.com/lifinance/types/commit/de41e41addfc76baa8aaefd06543386dc83a60f9) Thanks [@Kayanski](https://github.com/Kayanski)! - Add optional `Estimate.approvalAmount`: the allowance to request when approving `approvalAddress`, in base units. Clients fall back to `fromAmount` when it is absent.

## 20.4.0

### Minor Changes

- [#627](https://github.com/lifinance/types/pull/627) [`dc6e47c`](https://github.com/lifinance/types/commit/dc6e47c502a700cf19e2ac2b3e5401cbd36745ff) Thanks [@konstantinabl](https://github.com/konstantinabl)! - Add `notify` to `QuoteRequest` and `notificationRegistered` to `LiFiStep`, so a quote can opt its transaction into status webhooks and the response can confirm the enrollment.

- [#630](https://github.com/lifinance/types/pull/630) [`f079e55`](https://github.com/lifinance/types/commit/f079e5539575e77269064754fd27f9c55c5512f1) Thanks [@jamado95](https://github.com/jamado95)! - Add the Alpen chain (`ChainId.ALP`) and the `ABTC` / `WABTC` coin keys.

## 20.3.0

### Minor Changes

- [#624](https://github.com/lifinance/types/pull/624) [`1ac1324`](https://github.com/lifinance/types/commit/1ac1324c76b065ea595a8fbfdb76fbafaec05beb) Thanks [@thesems](https://github.com/thesems)! - Add the Stellar Testnet chain (`ChainId.XLMT`).

## 20.2.0

### Minor Changes

- [#626](https://github.com/lifinance/types/pull/626) [`6165650`](https://github.com/lifinance/types/commit/616565088b3daf80b8e93bf0ca004a1fcca3af3c) Thanks [@konstantinabl](https://github.com/konstantinabl)! - Add optional `fillUnknownReason` to `BatchStatusCall`: `AMBIGUOUS_FILL` marks a call of a bundle whose fill can't be told apart from another call's, so it stays `PENDING`.

## 20.1.0

### Minor Changes

- [#622](https://github.com/lifinance/types/pull/622) [`0f5551e`](https://github.com/lifinance/types/commit/0f5551e8e27bb61e6ba46b69b8aad110e420244f) Thanks [@IvanSokalskyi](https://github.com/IvanSokalskyi)! - Add optional `marketState` to `Token`: the trading session of the underlying stock market, present only on tokenized stocks. Add the `MarketStates` list and the `MarketState` type (`regular`, `extended`, `closed`, `unknown`).

- [#622](https://github.com/lifinance/types/pull/622) [`0f5551e`](https://github.com/lifinance/types/commit/0f5551e8e27bb61e6ba46b69b8aad110e420244f) Thanks [@IvanSokalskyi](https://github.com/IvanSokalskyi)! - Add optional `priceSource` and `priceSourceUpdatedAt` to `Token`: the category of the source of `priceUSD` and the ISO 8601 time that source reported for it. Add the `PriceSources` list and the `PriceSource` type (`issuer`, `market`, `dex`, `manual`).

## 20.0.0

### Major Changes

- [#606](https://github.com/lifinance/types/pull/606) [`c887ede`](https://github.com/lifinance/types/commit/c887ededf0b9edb700f06b13535e1aa7aa99c38e) Thanks [@glarov95](https://github.com/glarov95)! - Add `expiresAt`, `requiredDeposit` and `refundOutlook` to `SmartDepositsStatus`, which may now carry neither a `deposit` nor a `refund` block.
  Migration: code that assumed `smartDeposits` always holds `deposit` or `refund` must handle neither.

### Minor Changes

- [#606](https://github.com/lifinance/types/pull/606) [`c887ede`](https://github.com/lifinance/types/commit/c887ededf0b9edb700f06b13535e1aa7aa99c38e) Thanks [@glarov95](https://github.com/glarov95)! - Add optional `depositWindow` (whole seconds the Smart Deposits deposit address stays open, 600 to 86400) to `RouteOptions`, `QuoteRequest` and `LiFiStep`, and an optional `expiresAt` echo to `SmartDepositsToolData`.

- [#606](https://github.com/lifinance/types/pull/606) [`c887ede`](https://github.com/lifinance/types/commit/c887ededf0b9edb700f06b13535e1aa7aa99c38e) Thanks [@glarov95](https://github.com/glarov95)! - Add optional `forward` (same-token, same-chain Smart Deposits payment to the recipient) to `RouteOptions`, `QuoteRequest` and `LiFiStep`.

## 19.2.0

### Minor Changes

- [#611](https://github.com/lifinance/types/pull/611) [`43867ad`](https://github.com/lifinance/types/commit/43867ad36e03714cbdd1d07f8a0c5240a31832a9) Thanks [@CallumGrindle](https://github.com/CallumGrindle)! - Add `TokenTag.EXTERNAL_DISCOVERY` (`external_discovery`): a request-only tag for `GET /tokens` that returns the tokens submitted by allowlisted integrators. It is never present in a token's `tags`.

## 19.1.0

### Minor Changes

- [#608](https://github.com/lifinance/types/pull/608) [`7125184`](https://github.com/lifinance/types/commit/71251846a61e95845ac32f71f9b2b12c1ceed094) Thanks [@melianessa](https://github.com/melianessa)! - Add `EstimateHop` and optional `Estimate.hops`: a per-hop, per-split-path breakdown of a swap step's route, with each hop's venue, pool, tokens and amounts.

## 19.0.0

### Major Changes

- [#604](https://github.com/lifinance/types/pull/604) [`9f4e459`](https://github.com/lifinance/types/commit/9f4e4594e41a5c608ecb59d2da90753c7e1224e1) Thanks [@melianessa](https://github.com/melianessa)! - Remove the deprecated chains Moonbeam (`MOO`, 1284), Boba (`BOB`, 288), BOB (`BOC`, 60808), opBNB (`OPB`, 204), Lens (`LNS`, 232), Blast (`BLS`, 81457), Fusion (`FSN`, 32659), Gravity (`GRA`, 1625) and Lisk (`LSK`, 1135) from `ChainKey` and `ChainId`.
  Remove the coin keys that only these chains used: `CoinKey.GLMR`, `CoinKey.FSN`, `CoinKey.USDB`, `CoinKey.GHO`, `CoinKey.WGHO` and `CoinKey.WG`.
  Note: `ChainKey.BOB` / `ChainId.BOB` was Boba; the BOB chain was `BOC`. Both are removed.

## 18.16.0

### Minor Changes

- [#602](https://github.com/lifinance/types/pull/602) [`44e9d18`](https://github.com/lifinance/types/commit/44e9d189ceca4a182b0c6ea513085ad9e2fcf56e) Thanks [@glarov95](https://github.com/glarov95)! - Add the Smart Deposits contract: status lookup by deposit address, the status `smartDeposits` block, `SmartDepositsStatusResponse`, typed `estimate.toolData`, and the `smartDepositsComposed` and `amountFlexible` step markers.
  `GetStatusRequest` gains a `{ depositAddress, fromChain }` variant; code that narrows with `'txHash' in r ? r.txHash : r.taskId` must handle it.

## 18.15.0

### Minor Changes

- [#599](https://github.com/lifinance/types/pull/599) [`26b1d11`](https://github.com/lifinance/types/commit/26b1d112e2754ed0d7ea31297d93e74c2a8a2b7c) Thanks [@thesems](https://github.com/thesems)! - Add the Elysium chain (`ChainId.ELY`).

## 18.14.0

### Minor Changes

- [#593](https://github.com/lifinance/types/pull/593) [`c6d913d`](https://github.com/lifinance/types/commit/c6d913d38ea1649260e2458dc36ff4fd267333b0) Thanks [@konstantinabl](https://github.com/konstantinabl)! - Add the optional `batchStatus` to `StatusResponse`: for an ERC-4337 bundle, one `BatchStatusEntry` per LI.FI userOp, with its `index` in the bundle, `userOpHash`, `sender`, `success` and `gas`, and a `BatchStatusCall` (a `StatusResponse` with its `callIndex`) for each LI.FI call the userOp made.

## 18.13.0

### Minor Changes

- [#588](https://github.com/lifinance/types/pull/588) [`6a2d350`](https://github.com/lifinance/types/commit/6a2d350f4cb9e67b0e12f4d0c2a8cc3972d52a58) Thanks [@thesems](https://github.com/thesems)! - Add optional Solana maximum transaction version to quote and route options, and the built transaction version to transaction requests.

## 18.12.1

### Patch Changes

- [#586](https://github.com/lifinance/types/pull/586) [`6f76911`](https://github.com/lifinance/types/commit/6f7691175fa08e8f4e9a1b116be7742089aa91c2) Thanks [@chybisov](https://github.com/chybisov)! - Link the `order`, `slippage`, `fee`, `integrator` and `referrer` fields of `QuoteRequest` to their `RouteOptions` docs, so editors show them.

## [18.12.0](https://github.com/lifinance/types/compare/v18.11.0...v18.12.0) (2026-09-23)


### Features

* add sunswap icon ([#583](https://github.com/lifinance/types/issues/583)) ([1f094ee](https://github.com/lifinance/types/commit/1f094ee35f5b90b04a0ba96ae5927c4d3ccd704f))

## [18.11.0](https://github.com/lifinance/types/compare/v18.10.0...v18.11.0) (2026-09-23)


### Features

* add slippageScope and the route-wide slippage commitment ([#582](https://github.com/lifinance/types/issues/582)) ([5856227](https://github.com/lifinance/types/commit/58562272a1eea43cf79428b915c4b25412c22e66))

## [18.10.0](https://github.com/lifinance/types/compare/v18.9.0...v18.10.0) (2026-09-21)


### Features

* expose source-chain principal refund recipients ([#575](https://github.com/lifinance/types/issues/575)) ([05c08a9](https://github.com/lifinance/types/commit/05c08a9576c0e219d2af4879248a894c48a5e1ec))

## [18.9.0](https://github.com/lifinance/types/compare/v18.8.0...v18.9.0) (2026-09-15)


### Features

* add optional referrer to TransferMetadata ([#566](https://github.com/lifinance/types/issues/566)) ([d8ea4f0](https://github.com/lifinance/types/commit/d8ea4f04733dece23c41fbc87bfd81b78d406064))
* centrifuge icon ([#581](https://github.com/lifinance/types/issues/581)) ([17b723a](https://github.com/lifinance/types/commit/17b723a6490312834af91296bc1710bbb3e2edac))

## [18.8.0](https://github.com/lifinance/types/compare/v18.7.0...v18.8.0) (2026-09-14)


### Features

* add INTENT_REFUND_FAILED substatus for failed Smart Deposits refunds ([#578](https://github.com/lifinance/types/issues/578)) ([635f469](https://github.com/lifinance/types/commit/635f469ca187b418d9f6fc10f342ab21c649eb32))
* add LI.FI Earn API types ([#561](https://github.com/lifinance/types/issues/561)) ([9bf5da1](https://github.com/lifinance/types/commit/9bf5da10adc6c24cea84779ace0bc3faad145e27))

## [18.7.0](https://github.com/lifinance/types/compare/v18.6.0...v18.7.0) (2026-09-11)


### Features

* add per-side liquidity source parameters ([#576](https://github.com/lifinance/types/issues/576)) ([24b60e1](https://github.com/lifinance/types/commit/24b60e1faeb1ed97e72a8a001718b250a07d21b4))

## [18.6.0](https://github.com/lifinance/types/compare/v18.5.0...v18.6.0) (2026-09-10)


### Features

* add PermitSingle to TypedDataPrimaryTypes ([#577](https://github.com/lifinance/types/issues/577)) ([f3759a2](https://github.com/lifinance/types/commit/f3759a299b7d3fa415d359d94a3f523a116b1ddd))

## [18.5.0](https://github.com/lifinance/types/compare/v18.4.0...v18.5.0) (2026-09-08)


### Features

* add fynd protocol icon ([#570](https://github.com/lifinance/types/issues/570)) ([29e2fea](https://github.com/lifinance/types/commit/29e2feaa715a59c4b78888a9049272ee9241a95a))
* add refundAddress to QuoteRequest and Action ([#573](https://github.com/lifinance/types/issues/573)) ([e84a706](https://github.com/lifinance/types/commit/e84a706c939af73613d3984707e81a2be1e0c5b0))
* add uniswap logo ([#572](https://github.com/lifinance/types/issues/572)) ([6ae38b6](https://github.com/lifinance/types/commit/6ae38b69eb7232a76ba1d7cb47b91b7973cc152c))

## [18.4.0](https://github.com/lifinance/types/compare/v18.3.0...v18.4.0) (2026-08-27)


### Features

* add ethereum sepolia chain ([#569](https://github.com/lifinance/types/issues/569)) ([1085526](https://github.com/lifinance/types/commit/108552690dbdd9f28d995da04f3f4b6ca8a9931f))

## [18.3.0](https://github.com/lifinance/types/compare/v18.2.0...v18.3.0) (2026-08-27)


### Features

* add gasless request flags to `QuoteRequest` and `RouteOptions` ([ff71a15](https://github.com/lifinance/types/commit/ff71a15beaa9599b7083550ebfb3996a8b6c7494))

## [18.2.0](https://github.com/lifinance/types/compare/v18.1.0...v18.2.0) (2026-08-05)


### Features

* add DestinationAction to RouteOptions and LiFiStep ([#564](https://github.com/lifinance/types/issues/564)) ([9149474](https://github.com/lifinance/types/commit/9149474ac4362ab0a295d4e6d386160468ac0be1))

## [18.1.0](https://github.com/lifinance/types/compare/v18.0.0...v18.1.0) (2026-08-05)


### Features

* **routes:** deny pools ([#560](https://github.com/lifinance/types/issues/560)) ([b7c22d2](https://github.com/lifinance/types/commit/b7c22d2be29c7df41910012b8db41b0dab7b8736))

## [18.0.0](https://github.com/lifinance/types/compare/v17.90.0...v18.0.0) (2026-08-05)


### ⚠ BREAKING CHANGES

* remove deprecated chains Taiko, Swellchain, Corn, Superposition, Sophon, Botanix (#563)

### Features

* remove deprecated chains Taiko, Swellchain, Corn, Superposition, Sophon, Botanix ([#563](https://github.com/lifinance/types/issues/563)) ([bcc0267](https://github.com/lifinance/types/commit/bcc026768b7741ef373cc0bebbef48164e371763))

## [17.90.0](https://github.com/lifinance/types/compare/v17.89.0...v17.90.0) (2026-08-04)


### Features

* add destinationAction params to QuoteRequest ([#556](https://github.com/lifinance/types/issues/556)) ([1b0a469](https://github.com/lifinance/types/commit/1b0a4694e414240c897b7446600febfe8e70bbea))

## [17.89.0](https://github.com/lifinance/types/compare/v17.88.0...v17.89.0) (2026-08-04)


### Features

* add permissioned disableFees request param ([#547](https://github.com/lifinance/types/issues/547)) ([c0d2f3b](https://github.com/lifinance/types/commit/c0d2f3b1ebcfaebeb9ebb9fb3201db87f6bd3a3f))

## [17.88.0](https://github.com/lifinance/types/compare/v17.87.0...v17.88.0) (2026-08-04)


### Features

* add amountFlexible route option ([#555](https://github.com/lifinance/types/issues/555)) ([00032eb](https://github.com/lifinance/types/commit/00032eb76490ea3298e579288e90e2ed7b7bcfd5))

## [17.87.0](https://github.com/lifinance/types/compare/v17.87.0-beta.0...v17.87.0) (2026-07-29)


### Features

* add jumper protocol icon ([#551](https://github.com/lifinance/types/issues/551)) ([decac04](https://github.com/lifinance/types/commit/decac043561c8dc62cc29d9702da0847b81c1278))

## [17.86.0](https://github.com/lifinance/types/compare/v17.85.0...v17.86.0) (2026-07-16)


### Features

* add new chain Injective ([#548](https://github.com/lifinance/types/issues/548)) ([b42105e](https://github.com/lifinance/types/commit/b42105ea27f723f235e87516fe5509508f95b11c))

## [17.85.0](https://github.com/lifinance/types/compare/v17.84.0...v17.85.0) (2026-06-18)


### Features

* add checkout logos (binance, coinbase, visa, mastercard) ([#536](https://github.com/lifinance/types/issues/536)) ([519f55c](https://github.com/lifinance/types/commit/519f55cacb60b2bae260606d40b8c331ff5f22fe))
* add new chain Outlaw ([#530](https://github.com/lifinance/types/issues/530)) ([c081abf](https://github.com/lifinance/types/commit/c081abf6a2409951dc4112b4aef4e9a5b8b9d419))

## [17.84.0](https://github.com/lifinance/types/compare/v17.83.0...v17.84.0) (2026-06-15)


### Features

* intermediary fee types (re-apply after [#525](https://github.com/lifinance/types/issues/525) revert) ([#528](https://github.com/lifinance/types/issues/528)) ([16b5ef3](https://github.com/lifinance/types/commit/16b5ef329c38f08307caef0aab3acf0803b1145a))

## [17.83.0](https://github.com/lifinance/types/compare/v17.82.1...v17.83.0) (2026-06-04)


### Features

* add new chain Arc ([#531](https://github.com/lifinance/types/issues/531)) ([d7e4311](https://github.com/lifinance/types/commit/d7e4311cbe76f2b1201e8c3ec7c84c3c74969bae))
* add nexroute logo ([#532](https://github.com/lifinance/types/issues/532)) ([10e1530](https://github.com/lifinance/types/commit/10e1530935ca5781ffa48e8deef74769f99ed02d))

### [17.82.1](https://github.com/lifinance/types/compare/v17.82.0...v17.82.1) (2026-05-14)

## [17.82.0](https://github.com/lifinance/types/compare/v17.81.1...v17.82.0) (2026-05-14)


### Features

* add Somnia chain ([#526](https://github.com/lifinance/types/issues/526)) ([47633a5](https://github.com/lifinance/types/commit/47633a563accdefe7a75f6c1a0fbe901aad634aa))

### [17.81.1](https://github.com/lifinance/types/compare/v17.81.0...v17.81.1) (2026-05-12)

## [17.81.0](https://github.com/lifinance/types/compare/v17.80.0...v17.81.0) (2026-05-12)


### Features

* be tag rwa tokens via coingecko categories ([#522](https://github.com/lifinance/types/issues/522)) ([f1bee5f](https://github.com/lifinance/types/commit/f1bee5f47c07feeea7877103a2d29306e03ecde0))

## [17.80.0](https://github.com/lifinance/types/compare/v17.79.0...v17.80.0) (2026-05-11)


### Features

* drop viem dependency in favor of local typed-data declarations ([#524](https://github.com/lifinance/types/issues/524)) ([5ae66a5](https://github.com/lifinance/types/commit/5ae66a5d25d1dc640c237e29bba20116539b2916))

## [17.79.0](https://github.com/lifinance/types/compare/v17.78.0...v17.79.0) (2026-05-07)


### Features

* intermediary fee types ([#520](https://github.com/lifinance/types/issues/520)) ([f81b13e](https://github.com/lifinance/types/commit/f81b13edc856f72b260392b143b8f32d84019d59))

## [17.78.0](https://github.com/lifinance/types/compare/v17.77.0...v17.78.0) (2026-04-29)


### Features

* add new chain Lighter ([#521](https://github.com/lifinance/types/issues/521)) ([5d4705a](https://github.com/lifinance/types/commit/5d4705acb1ad541cc53b225c1991226f3ef91d1d))

## [17.77.0](https://github.com/lifinance/types/compare/v17.76.0...v17.77.0) (2026-04-16)


### Features

* **intent factory:** extend types with if substatus values and deposit ([#514](https://github.com/lifinance/types/issues/514)) ([a706132](https://github.com/lifinance/types/commit/a70613217d8196da66b7a1bf929dd1265b46f81e))

## [17.76.0](https://github.com/lifinance/types/compare/v17.75.1...v17.76.0) (2026-04-15)


### Features

* add new chain Pharos Mainnet ([#519](https://github.com/lifinance/types/issues/519)) ([3ba1c65](https://github.com/lifinance/types/commit/3ba1c650333ed3830d4ab3f2fcfea1cf1e49d676))


### Bug Fixes

* **security:** AI Fix for 3rd party Github Actions should be pinned ([#518](https://github.com/lifinance/types/issues/518)) ([0bae281](https://github.com/lifinance/types/commit/0bae2812607bd812357128eab9624844cbfcf892))

### [17.75.1](https://github.com/lifinance/types/compare/v17.75.0...v17.75.1) (2026-04-09)

## [17.75.0](https://github.com/lifinance/types/compare/v17.74.0...v17.75.0) (2026-04-07)


### Features

* add optional txId to status request ([#482](https://github.com/lifinance/types/issues/482)) ([6225771](https://github.com/lifinance/types/commit/6225771ef9c5088784c819a9da2cbdbe51286da8))

## [17.74.0](https://github.com/lifinance/types/compare/v17.73.0...v17.74.0) (2026-04-01)


### Features

* add optional svmPriorityFeeLevel api param ([#504](https://github.com/lifinance/types/issues/504)) ([8930888](https://github.com/lifinance/types/commit/8930888816642cafe9f34f45433085a3b5f18cc8))

## [17.73.0](https://github.com/lifinance/types/compare/v17.72.0...v17.73.0) (2026-04-01)


### Features

* add new chains Base Sepolia and Arbitrum Sepolia ([#515](https://github.com/lifinance/types/issues/515)) ([323c280](https://github.com/lifinance/types/commit/323c28021995d5b8f6d07ce01fc9256a551ecf2b))

## [17.72.0](https://github.com/lifinance/types/compare/v17.71.0...v17.72.0) (2026-03-30)


### Features

* add 0g icon ([#512](https://github.com/lifinance/types/issues/512)) ([12b9729](https://github.com/lifinance/types/commit/12b9729b535ac9b4baedcd6ea10a56e9fc0f72f4))
* add new chain Arbitrum Nova ([#511](https://github.com/lifinance/types/issues/511)) ([105f41b](https://github.com/lifinance/types/commit/105f41b4c671832407f07f8acbac4dd88039cf7a))

## [17.71.0](https://github.com/lifinance/types/compare/v17.70.0...v17.71.0) (2026-03-26)


### Features

* update 0G chainkey to ZEROG ([#510](https://github.com/lifinance/types/issues/510)) ([6ddae73](https://github.com/lifinance/types/commit/6ddae7342a3408534c2ff091653535eef0d47120))

## [17.70.0](https://github.com/lifinance/types/compare/v17.69.0...v17.70.0) (2026-03-26)


### Features

* add 0G chain and token ([#509](https://github.com/lifinance/types/issues/509)) ([11e66cb](https://github.com/lifinance/types/commit/11e66cbb1d5a3715c64018bcc2b8aeaf3d6369f9))

## [17.69.0](https://github.com/lifinance/types/compare/v17.68.1...v17.69.0) (2026-03-24)


### Features

* add arct icon ([#507](https://github.com/lifinance/types/issues/507)) ([c80b115](https://github.com/lifinance/types/commit/c80b115c3cb93ca9e0ce3bae19d8994a5cc336b5))
* add stellar base types ([#508](https://github.com/lifinance/types/issues/508)) ([75338c2](https://github.com/lifinance/types/commit/75338c28f4bad52dfc58292644561d71478d574c))

### [17.68.1](https://github.com/lifinance/types/compare/v17.68.0...v17.68.1) (2026-03-20)

## [17.68.0](https://github.com/lifinance/types/compare/v17.67.1...v17.68.0) (2026-03-19)


### Features

* add Arct testnet chain ([#506](https://github.com/lifinance/types/issues/506)) ([a3dc3c2](https://github.com/lifinance/types/commit/a3dc3c21f9d9905b059b129f5f19dd88394ccfe5))
* add houdini logo ([#503](https://github.com/lifinance/types/issues/503)) ([876df48](https://github.com/lifinance/types/commit/876df48d715966e2c209436fc024013892d33fd8))

### [17.67.1](https://github.com/lifinance/types/compare/v17.67.0...v17.67.1) (2026-03-16)

## [17.67.0](https://github.com/lifinance/types/compare/v17.66.0...v17.67.0) (2026-03-13)


### Features

* add frxUSD token and bitget logo ([#500](https://github.com/lifinance/types/issues/500)) ([7885438](https://github.com/lifinance/types/commit/7885438d7983a22f92f286966780c8b24e3caa33))

## [17.66.0](https://github.com/lifinance/types/compare/v17.65.0...v17.66.0) (2026-03-13)


### Features

* add pathUSD icon ([#498](https://github.com/lifinance/types/issues/498)) ([a4cdb2a](https://github.com/lifinance/types/commit/a4cdb2aaf7723e7f238ddb8fd99f6bd49f63dd0c))
* add tempo logo ([#499](https://github.com/lifinance/types/issues/499)) ([90f3da8](https://github.com/lifinance/types/commit/90f3da84cd3a846ff03bd03530007081eb162a5b))
* introduce tokens verified statuses ([#493](https://github.com/lifinance/types/issues/493)) ([b33770b](https://github.com/lifinance/types/commit/b33770b69d2a0fea6a95f7b9bea64a6656517fda))

## [17.65.0](https://github.com/lifinance/types/compare/v17.64.0...v17.65.0) (2026-02-27)


### Features

* add tempo chain ([#497](https://github.com/lifinance/types/issues/497)) ([b0aa3c1](https://github.com/lifinance/types/commit/b0aa3c14b7b7bf5fb460ead19b16fe8b2600febe))

### [17.64.1](https://github.com/lifinance/types/compare/v17.64.0...v17.64.1) (2026-02-26)

### [17.61.1-alpha.2](https://github.com/lifinance/types/compare/v17.61.1-alpha.1...v17.61.1-alpha.2) (2026-02-20)

### [17.61.1-alpha.1](https://github.com/lifinance/types/compare/v17.61.1-alpha.0...v17.61.1-alpha.1) (2026-02-19)

### [17.61.1-alpha.0](https://github.com/lifinance/types/compare/v17.61.0...v17.61.1-alpha.0) (2026-02-17)

### [17.59.1-alpha.0](https://github.com/lifinance/types/compare/v17.59.0...v17.59.1-alpha.0) (2026-02-10)

## [17.64.0](https://github.com/lifinance/types/compare/v17.63.0...v17.64.0) (2026-02-26)


### Features

* partners need dynamic fee type for fee resolve ([#496](https://github.com/lifinance/types/issues/496)) ([d3d0a95](https://github.com/lifinance/types/commit/d3d0a956e768d74e23d817cb663c1dff48ea6d69))

## [17.63.0](https://github.com/lifinance/types/compare/v17.62.0...v17.63.0) (2026-02-25)


### Features

* add fogo chain ([#484](https://github.com/lifinance/types/issues/484)) ([46f9afd](https://github.com/lifinance/types/commit/46f9afdc96301abb6c5c8e9b62355e9ea1028a2b))
* add Morph logo ([#495](https://github.com/lifinance/types/issues/495)) ([8620f85](https://github.com/lifinance/types/commit/8620f8590262a1cd4777dc3b8e998055e2ebc490))

## [17.62.0](https://github.com/lifinance/types/compare/v17.61.0...v17.62.0) (2026-02-25)


### Features

* add Morph chain and tokens ([#494](https://github.com/lifinance/types/issues/494)) ([58674f3](https://github.com/lifinance/types/commit/58674f339841177634d0d19d349d42aba9cc790c))

## [17.61.0](https://github.com/lifinance/types/compare/v17.60.1-beta.0...v17.61.0) (2026-02-13)


### Features

* zcash added ([#492](https://github.com/lifinance/types/issues/492)) ([99105ff](https://github.com/lifinance/types/commit/99105ff0926ee6756a5f2bfe9cc379361cd5e06d))

## [17.60.0](https://github.com/lifinance/types/compare/v17.59.0...v17.60.0) (2026-02-12)


### Features

* refactor connections endpoint ([#488](https://github.com/lifinance/types/issues/488)) ([9cb5180](https://github.com/lifinance/types/commit/9cb5180ab781298822f3f8622f0a1c4d72d21999))

## [17.59.0](https://github.com/lifinance/types/compare/v17.58.0...v17.59.0) (2026-01-29)


### Features

* add jovay chain ([#468](https://github.com/lifinance/types/issues/468)) ([813513e](https://github.com/lifinance/types/commit/813513ef77f2d054d2fa45de17194a72fbd1acc1))
* update mega token ([#487](https://github.com/lifinance/types/issues/487)) ([e7fb0f1](https://github.com/lifinance/types/commit/e7fb0f143613136f7934725686710f5ff46a9d17))

## [17.58.0](https://github.com/lifinance/types/compare/v17.57.0...v17.58.0) (2026-01-22)


### Features

* add wrapped Telo token ([#486](https://github.com/lifinance/types/issues/486)) ([526c1da](https://github.com/lifinance/types/commit/526c1daea5ffd407b538dfa2281076182e7a9a96))

## [17.57.0](https://github.com/lifinance/types/compare/v17.56.0...v17.57.0) (2026-01-15)


### Features

* add botanix logo ([#478](https://github.com/lifinance/types/issues/478)) ([4161a05](https://github.com/lifinance/types/commit/4161a05b3fc18dacd8bb22135d8021fd132cbbb3))
* add mega token ([#480](https://github.com/lifinance/types/issues/480)) ([b1f9de7](https://github.com/lifinance/types/commit/b1f9de7a5e5b835884ddbcbc9dc534f401d7c5d1))
* remove permit details from estimate, add skipPermit flag ([#477](https://github.com/lifinance/types/issues/477)) ([d19b26b](https://github.com/lifinance/types/commit/d19b26bb9de21eef058ec5c5e79822e5ff61efd3))

## [17.56.0](https://github.com/lifinance/types/compare/v17.55.0...v17.56.0) (2026-01-13)


### Features

* add botanix chain ([#476](https://github.com/lifinance/types/issues/476)) ([f1c4e58](https://github.com/lifinance/types/commit/f1c4e581eb9c4f0d228c2556228252cde3ff6c58))
* add USDm logo ([#473](https://github.com/lifinance/types/issues/473)) ([21de04c](https://github.com/lifinance/types/commit/21de04c759f74516d8a143f60e9fc8805201f3ef))

## [17.55.0](https://github.com/lifinance/types/compare/v17.54.0...v17.55.0) (2026-01-11)


### Features

* add MegaUSD stablecoin ([#472](https://github.com/lifinance/types/issues/472)) ([45571d3](https://github.com/lifinance/types/commit/45571d300740efbc87784337c3a428bab16385c7))

## [17.54.0](https://github.com/lifinance/types/compare/v17.53.0...v17.54.0) (2026-01-08)


### Features

* add chainlink icon ([#470](https://github.com/lifinance/types/issues/470)) ([16bf424](https://github.com/lifinance/types/commit/16bf424a01003dc3d205620fec1cd9854ff4e518))
* add kumbaya logo ([#466](https://github.com/lifinance/types/issues/466)) ([d5f5b72](https://github.com/lifinance/types/commit/d5f5b72cdae73a50b1b59edfac4cb8beeab1c1df))
* add patch call data request type ([#471](https://github.com/lifinance/types/issues/471)) ([ca47632](https://github.com/lifinance/types/commit/ca47632a391db5e0918d5949b7640676af08d2a6))
* Add polymer bridge logo ([#467](https://github.com/lifinance/types/issues/467)) ([506b546](https://github.com/lifinance/types/commit/506b5463722dd86416174d5a310e48c45fd4c7b8))
* update oneinch logo ([#469](https://github.com/lifinance/types/issues/469)) ([29095a5](https://github.com/lifinance/types/commit/29095a5aef2f53a2eb6cececdc743001c0e44959))

## [17.53.0](https://github.com/lifinance/types/compare/v17.52.0...v17.53.0) (2025-12-08)


### Features

* add tags to tokens request ([#464](https://github.com/lifinance/types/issues/464)) ([b2cf50e](https://github.com/lifinance/types/commit/b2cf50e9b61711c4e2ba93490eae1a770dfbee31))

## [17.52.0](https://github.com/lifinance/types/compare/v17.51.0...v17.52.0) (2025-12-08)


### Features

* add mayanNonEvmPermitSignature to route api options ([#465](https://github.com/lifinance/types/issues/465)) ([ea1c783](https://github.com/lifinance/types/commit/ea1c783f8e1f7def789735d7f5b863911f4072d7))
* add stable icon ([04e3770](https://github.com/lifinance/types/commit/04e37706b93f95e7c72a8d1ed3fec67fa3e274eb))

## [17.51.0](https://github.com/lifinance/types/compare/v17.50.0...v17.51.0) (2025-12-03)


### Features

* add kumbaya logo ([#463](https://github.com/lifinance/types/issues/463)) ([a5e45d1](https://github.com/lifinance/types/commit/a5e45d1024ae3884fcadd0a16db1ea66d6cc56bb))
* **preset:** extend routes and quote requests to support API `preset` ([faa11cb](https://github.com/lifinance/types/commit/faa11cbaff6e951d81853cd45c42bf97c4d33fd6))

### [17.50.1](https://github.com/lifinance/types/compare/v17.49.0-alpha.0...v17.50.1) (2025-12-03)

## [17.50.0](https://github.com/lifinance/types/compare/v17.49.0...v17.50.0) (2025-12-01)


### Features

* Add MegaETH chain and bridge assets and chainId ([#462](https://github.com/lifinance/types/issues/462)) ([49aeece](https://github.com/lifinance/types/commit/49aeece036be7e54a795718ea149d35e044be910))

## [17.49.0](https://github.com/lifinance/types/compare/v17.48.0...v17.49.0) (2025-11-27)


### Features

* implement major asset tagging mechanism ([#455](https://github.com/lifinance/types/issues/455)) ([4792062](https://github.com/lifinance/types/commit/479206202f842c5dafbda3e805d706cc5c2ea048))

## [17.48.0](https://github.com/lifinance/types/compare/v17.47.0...v17.48.0) (2025-11-19)


### Features

* add stable chain ([#459](https://github.com/lifinance/types/issues/459)) ([2574d1f](https://github.com/lifinance/types/commit/2574d1fe5a40a3606bd3fa9fc424d45ab125c575))

## [17.47.0](https://github.com/lifinance/types/compare/v17.46.0...v17.47.0) (2025-11-18)


### Features

* add kuru logo ([#451](https://github.com/lifinance/types/issues/451)) ([530749c](https://github.com/lifinance/types/commit/530749c29fb2da858ae41c634a1b3831b37866e1))
* add lido icon ([#453](https://github.com/lifinance/types/issues/453)) ([f7e2dff](https://github.com/lifinance/types/commit/f7e2dff02e77de7cb76538cf028355323590fcd5))
* add monorail logo ([#452](https://github.com/lifinance/types/issues/452)) ([a980b93](https://github.com/lifinance/types/commit/a980b93287efb95ff081a01df98d1416d572b5c8))
* add Nordstern Finance logo ([#458](https://github.com/lifinance/types/issues/458)) ([e5d14d8](https://github.com/lifinance/types/commit/e5d14d848032d68ab97a2e1f2fff3e6d851ef807))

## [17.46.0](https://github.com/lifinance/types/compare/v17.45.0...v17.46.0) (2025-10-31)


### Features

* add solana tx sponsor option to api ([#449](https://github.com/lifinance/types/issues/449)) ([7e6bd87](https://github.com/lifinance/types/commit/7e6bd871139a3953f7f8f347038f3559b8537d80))

## [17.45.0](https://github.com/lifinance/types/compare/v17.44.1...v17.45.0) (2025-10-30)


### Features

* add hyperflowcorewriter icon ([#448](https://github.com/lifinance/types/issues/448)) ([37351e1](https://github.com/lifinance/types/commit/37351e17582faf73add45bc4ef491d022b7208fb))
* update GetStatusRequest type and Quote ([#426](https://github.com/lifinance/types/issues/426)) ([5d3a9c0](https://github.com/lifinance/types/commit/5d3a9c024cf5eff75af662bb3f64b9c8922d2407))

### [17.44.1](https://github.com/lifinance/types/compare/v17.44.0...v17.44.1) (2025-10-16)

### [17.44.0](https://github.com/lifinance/types/compare/v17.43.0...v17.44.0) (2025-10-16)


### Bug Fixes

* add transactionId to StepBase ([#444](https://github.com/lifinance/types/issues/444)) ([ee4e15f](https://github.com/lifinance/types/commit/ee4e15f1078c77699a96a50dc5d37a10468e4d39))

## [17.43.0](https://github.com/lifinance/types/compare/v17.42.0...v17.43.0) (2025-10-15)


### Features

* add GlueX icon ([#441](https://github.com/lifinance/types/issues/441)) ([ce615f1](https://github.com/lifinance/types/commit/ce615f10a804c035edc02fb1a92dca1af21636a2))
* add Monad chain ([#442](https://github.com/lifinance/types/issues/442)) ([6d02553](https://github.com/lifinance/types/commit/6d025535b4875459759ab36356c036bde97c6d90))

## [17.42.0](https://github.com/lifinance/types/compare/v17.42.0-beta.0...v17.42.0) (2025-10-13)

## [17.41.0](https://github.com/lifinance/types/compare/v17.40.0...v17.41.0) (2025-10-06)


### Features

* add hemi chain and tokens ([#437](https://github.com/lifinance/types/issues/437)) ([9b0609a](https://github.com/lifinance/types/commit/9b0609a4b4d6c5d0fab9df348f06be5025279623))
* Add new bridge Eco icon ([#438](https://github.com/lifinance/types/issues/438)) ([5d78485](https://github.com/lifinance/types/commit/5d784858c73c314c1e32fd90ef27f87cba871084))

## [17.40.0](https://github.com/lifinance/types/compare/v17.39.1...v17.40.0) (2025-10-02)


### Features

* add executionType types ([#405](https://github.com/lifinance/types/issues/405)) ([8a314e1](https://github.com/lifinance/types/commit/8a314e1233039633c6e76fe6c2507f463133dbe8))
* add Perena logo ([#435](https://github.com/lifinance/types/issues/435)) ([c0ed0b5](https://github.com/lifinance/types/commit/c0ed0b5aa5c14bb7cf358ec1573cd9ed61b58e73))
* add TokenTag enum and optional tags property to StaticToken ([#436](https://github.com/lifinance/types/issues/436)) ([01793e1](https://github.com/lifinance/types/commit/01793e1ab1dd100da87bc6161f64ad2f64756ce5))

### [17.39.1](https://github.com/lifinance/types/compare/v17.38.0...v17.39.1) (2025-09-30)

## [17.38.0](https://github.com/lifinance/types/compare/v17.37.0...v17.38.0) (2025-09-25)


### Features

* add flow chains and tokens ([#433](https://github.com/lifinance/types/issues/433)) ([d9b8fc1](https://github.com/lifinance/types/commit/d9b8fc18d9035637d2f3f8ea4ccbc6307ff42600))

## [17.37.0](https://github.com/lifinance/types/compare/v17.36.0...v17.37.0) (2025-09-15)


### Features

* add eisen exchange icon ([#427](https://github.com/lifinance/types/issues/427)) ([3556d20](https://github.com/lifinance/types/commit/3556d20c278e68a670e0d790683fbd368d609a01))
* add Hyperflow icon ([#425](https://github.com/lifinance/types/issues/425)) ([7ff69d4](https://github.com/lifinance/types/commit/7ff69d4b0e0810fb67e1dd24ebaecfb3d0710519))
* add oogabooga icon ([#424](https://github.com/lifinance/types/issues/424)) ([767f62b](https://github.com/lifinance/types/commit/767f62b17c7519c599a1f0e01139f46e7b97d1ca))
* add plasma chain and tokens ([#429](https://github.com/lifinance/types/issues/429)) ([bbf2067](https://github.com/lifinance/types/commit/bbf2067a35ab86b4b8fb590feffa6f3364e647bf))
* add titan exchange logo ([#428](https://github.com/lifinance/types/issues/428)) ([5316e01](https://github.com/lifinance/types/commit/5316e011f3a5d0aed0c8d7e2c86763385cfa557a))

## [17.36.0](https://github.com/lifinance/types/compare/v17.35.0...v17.36.0) (2025-08-29)


### Features

* add tron types ([#410](https://github.com/lifinance/types/issues/410)) ([4cdd124](https://github.com/lifinance/types/commit/4cdd124c3fd54cc9892a353f8239e80460ff680a))
* remove stellaswap icon ([#423](https://github.com/lifinance/types/issues/423)) ([f09666d](https://github.com/lifinance/types/commit/f09666d888bf4ea37e90424f25898de26d06e384))

## [17.35.0](https://github.com/lifinance/types/compare/v17.34.0...v17.35.0) (2025-08-28)


### Features

* update klay token to kaia ([#422](https://github.com/lifinance/types/issues/422)) ([3f5873e](https://github.com/lifinance/types/commit/3f5873e764dba1c493bf1b85a0d6a5882185ca83))

## [17.34.0](https://github.com/lifinance/types/compare/v17.33.0...v17.34.0) (2025-08-27)


### Features

* remove approvalReset from internal estimate ([#419](https://github.com/lifinance/types/issues/419)) ([1eff890](https://github.com/lifinance/types/commit/1eff89058c2015a709505d60b1dc229eab08e489))

## [17.33.0](https://github.com/lifinance/types/compare/v17.32.0...v17.33.0) (2025-08-27)


### Features

* add optional search attribute for Token request ([#416](https://github.com/lifinance/types/issues/416)) ([51ee85f](https://github.com/lifinance/types/commit/51ee85f6337284c0056f36777f9dfb66cda02255))
* new flagging in `step.estimate` of legacy token requiring approval reset ([#407](https://github.com/lifinance/types/issues/407)) ([c1dc10c](https://github.com/lifinance/types/commit/c1dc10c0ea096f1f88b371696c4048fd58f05e97))

## [17.32.0](https://github.com/lifinance/types/compare/v17.31.0...v17.32.0) (2025-08-22)


### Features

* make wallet balance amount as string ([#409](https://github.com/lifinance/types/issues/409)) ([3c8b191](https://github.com/lifinance/types/commit/3c8b191bc24e0458399838bb08610655e634a7ae))

## [17.31.0](https://github.com/lifinance/types/compare/v17.30.0...v17.31.0) (2025-08-22)


### Features

* add TokenAmountExtended type ([#408](https://github.com/lifinance/types/issues/408)) ([df4711f](https://github.com/lifinance/types/commit/df4711f836e8d5fadf66307cd5baf0b2717b5183))
* update Plume token symbol ([#411](https://github.com/lifinance/types/issues/411)) ([caf56b4](https://github.com/lifinance/types/commit/caf56b480263fe2ff6471ef8924a8af00f6d3f43))

## [17.30.0](https://github.com/lifinance/types/compare/v17.29.0...v17.30.0) (2025-08-20)


### Features

* add wfrax coinkey ([#402](https://github.com/lifinance/types/issues/402)) ([a4a9d0a](https://github.com/lifinance/types/commit/a4a9d0ad3470e38bd21cae7c3af38238353f99f6))

## [17.29.0](https://github.com/lifinance/types/compare/v17.28.0...v17.29.0) (2025-08-08)


### Features

* add extended details flag to tokens endpoint ([#396](https://github.com/lifinance/types/issues/396)) ([bad8f1b](https://github.com/lifinance/types/commit/bad8f1bd17070e62d175729e03f1e8870995019d))
* add tokens endpoint limit ([#391](https://github.com/lifinance/types/issues/391)) ([d17ea51](https://github.com/lifinance/types/commit/d17ea51a1c4379d6662c5f778ce30f5491e4e128))
* add wallet balance endpoint request/response types ([#399](https://github.com/lifinance/types/issues/399)) ([ad92ec6](https://github.com/lifinance/types/commit/ad92ec645269048c3c59eee14c95a20aabdcf119))
* ordering for /tokens endpoint after token service merged ([#390](https://github.com/lifinance/types/issues/390)) ([f14848c](https://github.com/lifinance/types/commit/f14848caa6422737e4d18ac63bc237782f7fcef3))

## [17.28.0](https://github.com/lifinance/types/compare/v17.27.0...v17.28.0) (2025-08-06)


### Features

* **chains:** add Sophon ([#401](https://github.com/lifinance/types/issues/401)) ([09046c4](https://github.com/lifinance/types/commit/09046c4fc015de840b6ad885aa37ee27e31567d7))

## [17.27.0](https://github.com/lifinance/types/compare/v17.26.0...v17.27.0) (2025-08-05)


### Features

* add dflow dex icon ([#398](https://github.com/lifinance/types/issues/398)) ([eef8131](https://github.com/lifinance/types/commit/eef813186f4786c823b7999b022eebccd1c68224))
* **api:** add optional tx link to relay response ([#400](https://github.com/lifinance/types/issues/400)) ([592dfc1](https://github.com/lifinance/types/commit/592dfc1753e9bedb994b696ef131ce509d3e2e81))

## [17.26.0](https://github.com/lifinance/types/compare/v17.25.0...v17.26.0) (2025-07-24)


### Features

* **CoinKey:** add Noble issued USDC (USDCn) ([#394](https://github.com/lifinance/types/issues/394)) ([e338bd9](https://github.com/lifinance/types/commit/e338bd91bf0cb1d3d8f032c45348360a09d939a5))

## [17.25.0](https://github.com/lifinance/types/compare/v17.24.0...v17.25.0) (2025-07-24)


### Features

* add hyperliquid ([#389](https://github.com/lifinance/types/issues/389)) ([350db96](https://github.com/lifinance/types/commit/350db960f830aae0e59d68144785deaafa7878df))

## [17.24.0](https://github.com/lifinance/types/compare/v17.23.0...v17.24.0) (2025-07-23)


### Features

* add USDT0 stablecoin ([#392](https://github.com/lifinance/types/issues/392)) ([54aaa0b](https://github.com/lifinance/types/commit/54aaa0b39793b9d07db2fc58fbef219aad150150))

## [17.23.0](https://github.com/lifinance/types/compare/v17.22.0...v17.23.0) (2025-07-21)


### Features

* add market cap and volume to token ([#345](https://github.com/lifinance/types/issues/345)) ([b138ee9](https://github.com/lifinance/types/commit/b138ee9198a905e17f3113b3dea8cf6462e2806d))

## [17.22.0](https://github.com/lifinance/types/compare/v17.21.0...v17.22.0) (2025-07-09)


### Features

* add hyperbloom icon ([#384](https://github.com/lifinance/types/issues/384)) ([c0cec00](https://github.com/lifinance/types/commit/c0cec00eb767d23a909c97ad35f0e3d920e6907c))


### Bug Fixes

* adjust relayer types to have signed typed data field ([#374](https://github.com/lifinance/types/issues/374)) ([50e3cfe](https://github.com/lifinance/types/commit/50e3cfedcf9447985f93a59cd37a3cb661c33d08))

## [17.21.0](https://github.com/lifinance/types/compare/v17.19.1...v17.21.0) (2025-07-09)


### Features

* add Nibiru chain ([#383](https://github.com/lifinance/types/issues/383)) ([bd371f7](https://github.com/lifinance/types/commit/bd371f7e4a8d0ac3721192cba02056314a515e86))
* add USDe token symbol ([#382](https://github.com/lifinance/types/issues/382)) ([81e8ce5](https://github.com/lifinance/types/commit/81e8ce59611c4757272a54713c2b242c61848138))

## [17.20.0](https://github.com/lifinance/types/compare/v17.19.1...v17.20.0) (2025-07-09)


### Features

* add USDe token symbol ([15fa548](https://github.com/lifinance/types/commit/15fa5488b9638f12e49d8e2a4856dde45e0b54ef))

### [17.19.1](https://github.com/lifinance/types/compare/v17.19.0...v17.19.1) (2025-07-01)

## [17.19.0](https://github.com/lifinance/types/compare/v17.18.0...v17.19.0) (2025-06-30)


### Features

* add liquidswap icon ([#372](https://github.com/lifinance/types/issues/372)) ([9cc5851](https://github.com/lifinance/types/commit/9cc5851e744f0cdf679536d09601d778907f7372))
* add merkle logo ([#370](https://github.com/lifinance/types/issues/370)) ([2cc581f](https://github.com/lifinance/types/commit/2cc581f6ed3639fd836cb28b100977526477fd86))
* add Vana, Plume, and Ronin info ([#376](https://github.com/lifinance/types/issues/376)) ([aaf8dd0](https://github.com/lifinance/types/commit/aaf8dd06e29c625d12d34e5896310c95b74744b4))

## [17.18.0](https://github.com/lifinance/types/compare/v17.17.0...v17.18.0) (2025-06-09)


### Features

* **chain:** add Flare & Katana ([#367](https://github.com/lifinance/types/issues/367)) ([72f67ec](https://github.com/lifinance/types/commit/72f67ec368c813479b5db8b44f486b69e39fa86d))

## [17.17.0](https://github.com/lifinance/types/compare/v17.16.0...v17.17.0) (2025-06-05)


### Features

* **chain:** add viction ([#366](https://github.com/lifinance/types/issues/366)) ([686eaba](https://github.com/lifinance/types/commit/686eaba9070421286abc93ed1e12db99f72d09e3))

## [17.16.0](https://github.com/lifinance/types/compare/v17.15.0...v17.16.0) (2025-05-22)


### Features

* **chain:** add bob ([#362](https://github.com/lifinance/types/issues/362)) ([8c1c09e](https://github.com/lifinance/types/commit/8c1c09ead6051846adf9516d1fb396a0c7ecf166))

## [17.15.0](https://github.com/lifinance/types/compare/v17.14.0...v17.15.0) (2025-05-21)


### Features

* **chain:** add XDC ([#360](https://github.com/lifinance/types/issues/360)) ([40aa249](https://github.com/lifinance/types/commit/40aa2495a6967a828f7e49d39b807d5334063f6a))

## [17.14.0](https://github.com/lifinance/types/compare/v17.13.0...v17.14.0) (2025-05-20)


### Features

* add HyperEVM ([#359](https://github.com/lifinance/types/issues/359)) ([6421201](https://github.com/lifinance/types/commit/64212018300d7c32d60e4dd0d082ab67e133743d))
* add usdt0 token image ([#357](https://github.com/lifinance/types/issues/357)) ([0c9c795](https://github.com/lifinance/types/commit/0c9c7953e96c98b399193043d0a3b281fc7d1568))

## [17.13.0](https://github.com/lifinance/types/compare/v17.10.0...v17.13.0) (2025-04-17)


### Features

* **chain:** add Corn ([#343](https://github.com/lifinance/types/issues/343)) ([a6cf825](https://github.com/lifinance/types/commit/a6cf8256dc0d8d76759240e6a9fc79c76b6a30b1))
* **chain:** add Etherlink ([#344](https://github.com/lifinance/types/issues/344)) ([d0a15ba](https://github.com/lifinance/types/commit/d0a15ba062ae2dd3d371dd6ad2d5c5fcd6aec886))
* **chain:** add Superposition ([#348](https://github.com/lifinance/types/issues/348)) ([8b19bed](https://github.com/lifinance/types/commit/8b19bedff12797547255bfd8d07e41a609ca9466))
* **chain:** add Swell ([#341](https://github.com/lifinance/types/issues/341)) ([daaf860](https://github.com/lifinance/types/commit/daaf860427ac4869150384795d3d1e45a40107de))
* introduce semantic pr ([#346](https://github.com/lifinance/types/issues/346)) ([8422be1](https://github.com/lifinance/types/commit/8422be18e42310849e97fa43b50fa5b6a809e897))

## [17.12.0](https://github.com/lifinance/types/compare/v17.11.0...v17.12.0) (2025-04-09)


### Features

* **chain:** add Corn ([1a9b8ab](https://github.com/lifinance/types/commit/1a9b8ab8919f0049fc776962e655743566dbd1ce))

## [17.11.0](https://github.com/lifinance/types/compare/v17.10.0...v17.11.0) (2025-04-09)


### Features

* **chain:** add Swell ([0cf26bc](https://github.com/lifinance/types/commit/0cf26bc987f1244f8915507b07a3f66b84945aa5))

## [17.10.0](https://github.com/lifinance/types/compare/v17.9.0...v17.10.0) (2025-04-04)


### Features

* **chains:** add lens ([#338](https://github.com/lifinance/types/issues/338)) ([71beb54](https://github.com/lifinance/types/commit/71beb547d792c3f7c8b905150f85a4b9c4c5998c))

## [17.9.0](https://github.com/lifinance/types/compare/v17.7.1...v17.9.0) (2025-04-01)


### Features

* add apeusd ([#334](https://github.com/lifinance/types/issues/334)) ([8f6d602](https://github.com/lifinance/types/commit/8f6d6028a1ef6ec126e7f0a510c520312723a5f4))
* **chains:** add lens chain ([#336](https://github.com/lifinance/types/issues/336)) ([650d010](https://github.com/lifinance/types/commit/650d010edf54da87de02f05ab699bf79b75f0a88))
* extend relay status request ([#339](https://github.com/lifinance/types/issues/339)) ([d2922e1](https://github.com/lifinance/types/commit/d2922e1aaaebb6a335cd1c3a813cad40d6c89c84))
* update mayan logo ([#333](https://github.com/lifinance/types/issues/333)) ([52d0d3d](https://github.com/lifinance/types/commit/52d0d3d70c33973ef96deeea19e1286ac8fcc0ec))

## [17.8.0](https://github.com/lifinance/types/compare/v17.7.1...v17.8.0) (2025-03-21)


### Features

* add apeusd ([9b682b0](https://github.com/lifinance/types/commit/9b682b0ad6c4c0e17cbe4647482d6e6d907b1b33))
* update mayan logo ([#333](https://github.com/lifinance/types/issues/333)) ([52d0d3d](https://github.com/lifinance/types/commit/52d0d3d70c33973ef96deeea19e1286ac8fcc0ec))

### [17.7.1](https://github.com/lifinance/types/compare/v17.7.0...v17.7.1) (2025-03-13)


### Bug Fixes

* make TypedDataParameter readonly ([f5ee1bb](https://github.com/lifinance/types/commit/f5ee1bb8e91954a8d03511f3cc57fdec0208b386))

## [17.7.0](https://github.com/lifinance/types/compare/v17.6.0...v17.7.0) (2025-03-13)


### Features

* add EIP-712 typed data interfaces ([#331](https://github.com/lifinance/types/issues/331)) ([4f5aab5](https://github.com/lifinance/types/commit/4f5aab515c1cccc130c6466257a4e681bdf43db6))

## [17.6.0](https://github.com/lifinance/types/compare/v17.5.0...v17.6.0) (2025-03-12)


### Features

* make diamond address optional ([#329](https://github.com/lifinance/types/issues/329)) ([4196325](https://github.com/lifinance/types/commit/41963259eb15c001156cae4ea67847d6f9bee524))

## [17.5.0](https://github.com/lifinance/types/compare/v17.4.0...v17.5.0) (2025-03-04)


### Features

* Add apechain assets ([#318](https://github.com/lifinance/types/issues/318)) ([0e2fd47](https://github.com/lifinance/types/commit/0e2fd47887cb15538832b6b69c171a12e5f86fd4))
* add soneium chain ([#322](https://github.com/lifinance/types/issues/322)) ([eeb9536](https://github.com/lifinance/types/commit/eeb95364a6877f884266ecd60724f53e7204e599))
* **chains:** add Ink chain ([#324](https://github.com/lifinance/types/issues/324)) ([cda82ab](https://github.com/lifinance/types/commit/cda82abe9c3a3fc30757e284a14c6eb43205210e))

## [17.4.0](https://github.com/lifinance/types/compare/v17.3.0...v17.4.0) (2025-03-03)


### Features

* add relayer flag ([#326](https://github.com/lifinance/types/issues/326)) ([8f7463f](https://github.com/lifinance/types/commit/8f7463f44948fc4b483c559b3e7bd449b04f061d))

## [17.3.0](https://github.com/lifinance/types/compare/v17.2.0...v17.3.0) (2025-03-03)


### Features

* add glacis bridge icon ([#325](https://github.com/lifinance/types/issues/325)) ([b261f1a](https://github.com/lifinance/types/commit/b261f1a492b550312385f9140cec4562a045aabf))

## [17.2.0](https://github.com/lifinance/types/compare/v17.0.0...v17.2.0) (2025-03-03)


### Features

* add relayer types ([#323](https://github.com/lifinance/types/issues/323)) ([c01ef37](https://github.com/lifinance/types/commit/c01ef37e9925ab70ddf56d845dd6f1482f8a3e23))
* Add unichain chain ([#317](https://github.com/lifinance/types/issues/317)) ([29d07af](https://github.com/lifinance/types/commit/29d07af1f04cdc410735a2baa0ee6fcc537a2d77))
* remove sdk specific types ([#321](https://github.com/lifinance/types/issues/321)) ([d43c8c1](https://github.com/lifinance/types/commit/d43c8c1b929ec8c94cc252f3cc230f4caa9ed620))

## [17.1.0](https://github.com/lifinance/types/compare/v16.9.0-beta.5...v17.1.0) (2025-02-28)


### Features

* sync package.json with main ([8c553f9](https://github.com/lifinance/types/commit/8c553f901fc5cae0b7001eef3d7393386c1996df))

## [16.10.0](https://github.com/lifinance/types/compare/v16.9.1...v16.10.0) (2025-02-21)

### Features

* add sonic chain icon ([bd0bd74](https://github.com/lifinance/types/commit/bd0bd74b6cb9e3365abccf388b1b6af9a9dc58a6))

## [16.6.0-beta.0](https://github.com/lifinance/types/compare/v16.5.0...v16.6.0-beta.0) (2025-01-07)


### Features

* add new chain sonic ([5049afa](https://github.com/lifinance/types/commit/5049afa249c23d2f4da382938e4064c5e457eaee))

### [16.9.1](https://github.com/lifinance/types/compare/v16.9.0...v16.9.1) (2025-02-19)


### Bug Fixes

* package version ([ebefe61](https://github.com/lifinance/types/commit/ebefe61c529caefe908b50ca83fd08324ea278d0))

## [16.9.0](https://github.com/lifinance/types/compare/v16.8.0...v16.9.0) (2025-02-12)


### Features

* add bera assets ([#315](https://github.com/lifinance/types/issues/315)) ([f499fbb](https://github.com/lifinance/types/commit/f499fbbf70a8a42c863ea6114ac5cefa05693e14))
* add token approval endpoint types ([#316](https://github.com/lifinance/types/issues/316)) ([560bef4](https://github.com/lifinance/types/commit/560bef49aba942d074df8494b85bb29927f1efa2))
* remove sdk specific types ([#311](https://github.com/lifinance/types/issues/311)) ([7445ac4](https://github.com/lifinance/types/commit/7445ac4482c705349d735c5e15a180995bc1c3ee))

### [16.8.1](https://github.com/lifinance/types/compare/v16.8.0-beta.2...v16.8.1) (2025-02-10)

## [16.8.0](https://github.com/lifinance/types/compare/v16.7.0...v16.8.0) (2025-02-05)


### Features

* add MoveVM and SUI types ([#314](https://github.com/lifinance/types/issues/314)) ([f7381eb](https://github.com/lifinance/types/commit/f7381eb2d0d480f7c244e90a0210816327fb8078))

## [16.7.0](https://github.com/lifinance/types/compare/v16.5.0...v16.7.0) (2025-02-04)


### Features

* add dex and bridge icons ([#309](https://github.com/lifinance/types/issues/309)) ([b964cb8](https://github.com/lifinance/types/commit/b964cb84b62a2dd08fe33b0ad7c1ab9ebb4f7b66))
* Add new chain abstract ([#308](https://github.com/lifinance/types/issues/308)) ([3edde9e](https://github.com/lifinance/types/commit/3edde9ea2edfe73273a39635f19e78458b26f9f2))
* add types for step endpoint ([#313](https://github.com/lifinance/types/issues/313)) ([321ee79](https://github.com/lifinance/types/commit/321ee790f651ada94c6ba47a1290cc6518afb3ad))
* migrate to pnpm ([#310](https://github.com/lifinance/types/issues/310)) ([91128f7](https://github.com/lifinance/types/commit/91128f7a8a81576f72ca21cd057b96313f9815bc))

## [16.6.0](https://github.com/lifinance/types/compare/v16.6.0-beta.1...v16.6.0) (2025-01-15)


### Features

* update abstract chain icon ([a98a3c9](https://github.com/lifinance/types/commit/a98a3c928fc6955c7a1377d9f79bf3a4baf084e2))

## [16.5.0](https://github.com/lifinance/types/compare/v16.4.1...v16.5.0) (2024-12-19)


### Features

* add lisk chain ([#304](https://github.com/lifinance/types/issues/304)) ([4014e61](https://github.com/lifinance/types/commit/4014e614c7def0ec7953947fbb9a603356ecaa87))

### [16.4.1](https://github.com/lifinance/types/compare/v16.4.0...v16.4.1) (2024-12-09)


### Bug Fixes

* add permit process status ([#303](https://github.com/lifinance/types/issues/303)) ([c1d07a3](https://github.com/lifinance/types/commit/c1d07a30005f5eac53464e8ac4c1f28e67e4e76c))

## [16.4.0](https://github.com/lifinance/types/compare/v16.3.1...v16.4.0) (2024-12-09)


### Features

* add world chain ([#301](https://github.com/lifinance/types/issues/301)) ([1422ea2](https://github.com/lifinance/types/commit/1422ea279c7b575183f5178919c03c406a1ca6f2))

### [16.3.1](https://github.com/lifinance/types/compare/v16.3.0...v16.3.1) (2024-12-04)

## [16.3.0](https://github.com/lifinance/types/compare/v16.2.2...v16.3.0) (2024-11-20)


### Features

* add types for token historic ([#298](https://github.com/lifinance/types/issues/298)) ([6796e18](https://github.com/lifinance/types/commit/6796e1897e68aa7d1334290ba0ca6e9218e07ca3))

### [16.2.2](https://github.com/lifinance/types/compare/v16.2.1...v16.2.2) (2024-11-15)

### [16.2.1](https://github.com/lifinance/types/compare/v16.2.0...v16.2.1) (2024-11-05)


### Bug Fixes

* relay icon ([#297](https://github.com/lifinance/types/issues/297)) ([b496e49](https://github.com/lifinance/types/commit/b496e49f328b924cc8691966803ff4c670174dec))

## [16.2.0](https://github.com/lifinance/types/compare/v16.1.2...v16.2.0) (2024-11-05)


### Features

* update cronos assets ([#296](https://github.com/lifinance/types/issues/296)) ([c1ad190](https://github.com/lifinance/types/commit/c1ad190aab84c1e71eb81ffa05091bb60c6b8582))

### [16.1.2](https://github.com/lifinance/types/compare/v16.1.2-beta.0...v16.1.2) (2024-10-31)

### [16.1.1](https://github.com/lifinance/types/compare/v16.1.0...v16.1.1) (2024-10-28)


### Bug Fixes

* add bebop logo ([#295](https://github.com/lifinance/types/issues/295)) ([f5eefbf](https://github.com/lifinance/types/commit/f5eefbfc92b291cdf2229ee9e77060ecf27007d2))

## [16.1.0](https://github.com/lifinance/types/compare/v16.0.0...v16.1.0) (2024-10-28)


### Features

* add opbnb chain ([#292](https://github.com/lifinance/types/issues/292)) ([0ee9f10](https://github.com/lifinance/types/commit/0ee9f108231d93c4b002317c0901935dca4b8293))

## [16.0.0](https://github.com/lifinance/types/compare/v15.16.1...v16.0.0) (2024-10-17)


### ⚠ BREAKING CHANGES

* remove quests from types (#293)

### Features

* remove quests from types ([#293](https://github.com/lifinance/types/issues/293)) ([a9765e5](https://github.com/lifinance/types/commit/a9765e563a18bfb8040ce05bdabefbf4c24d0c82))

### [15.16.1](https://github.com/lifinance/types/compare/v15.16.0...v15.16.1) (2024-10-10)

## [15.16.0](https://github.com/lifinance/types/compare/v15.15.1...v15.16.0) (2024-10-10)


### Features

* add permit2 and permit2proxy from /chains ([#288](https://github.com/lifinance/types/issues/288)) ([7dbdd7a](https://github.com/lifinance/types/commit/7dbdd7a732deba979fcd17a7f673f880bef014d5))

### [15.15.1](https://github.com/lifinance/types/compare/v15.15.0...v15.15.1) (2024-10-09)

## [15.15.0](https://github.com/lifinance/types/compare/v15.15.0-beta.0...v15.15.0) (2024-09-26)

## [15.14.0](https://github.com/lifinance/types/compare/v15.13.1...v15.14.0) (2024-09-19)


### Features

* add alxUSDC token ([#281](https://github.com/lifinance/types/issues/281)) ([0fa6b94](https://github.com/lifinance/types/commit/0fa6b94e6a5d7fc6640b50d55492200dc447d0d7))

### [15.13.1](https://github.com/lifinance/types/compare/v15.13.0...v15.13.1) (2024-09-19)

## [15.13.0](https://github.com/lifinance/types/compare/v15.12.0...v15.13.0) (2024-09-17)


### Features

* add process chain id ([#282](https://github.com/lifinance/types/issues/282)) ([fe5460f](https://github.com/lifinance/types/commit/fe5460f55fc4b5ece46ae8d2a3dcc624188769a5))


### Bug Fixes

* update imx logo ([#280](https://github.com/lifinance/types/issues/280)) ([5652ed1](https://github.com/lifinance/types/commit/5652ed1d239b1f5a474977028832789920cafe11))

## [15.12.0](https://github.com/lifinance/types/compare/v15.11.0...v15.12.0) (2024-09-17)


### Features

* add fromAmount in contract calls ([#266](https://github.com/lifinance/types/issues/266)) ([6c0476e](https://github.com/lifinance/types/commit/6c0476e911acb9648e8e4e15a5c0f15986ca9aa3))
* add skip simulation flag ([#279](https://github.com/lifinance/types/issues/279)) ([32ea6cc](https://github.com/lifinance/types/commit/32ea6ccbdf11d1d8396a997bdfdb5a61760a8c45))

## [15.11.0](https://github.com/lifinance/types/compare/v15.10.2...v15.11.0) (2024-09-12)


### Features

* added diamond address in /chains ([#278](https://github.com/lifinance/types/issues/278)) ([b7af9bb](https://github.com/lifinance/types/commit/b7af9bb1998081d30084effa978dc82ccdf82fd2))

### [15.10.2](https://github.com/lifinance/types/compare/v15.10.1...v15.10.2) (2024-09-10)


### Bug Fixes

* kai chainkey ([#277](https://github.com/lifinance/types/issues/277)) ([7e652b8](https://github.com/lifinance/types/commit/7e652b82e56ea19f33ba0380ecc68d6a7360cb76))

### [15.10.1](https://github.com/lifinance/types/compare/v15.8.0...v15.10.1) (2024-09-10)


### Features

* add includedSteps array to full status response ([#275](https://github.com/lifinance/types/issues/275)) ([de01d0c](https://github.com/lifinance/types/commit/de01d0ca58eb7e67c20d4e7e4b3a8240bfeda190))
* add klaytn chain ([#273](https://github.com/lifinance/types/issues/273)) ([107a3ff](https://github.com/lifinance/types/commit/107a3ffad58e25e81a101af9e441d6e263902632))

## [15.10.0](https://github.com/lifinance/types/compare/v15.8.0...v15.10.0) (2024-09-10)


### Features

* add includedSteps array to full status response ([#275](https://github.com/lifinance/types/issues/275)) ([de01d0c](https://github.com/lifinance/types/commit/de01d0ca58eb7e67c20d4e7e4b3a8240bfeda190))

## [15.9.0](https://github.com/lifinance/types/compare/v15.8.0...v15.9.0) (2024-09-05)


### Features

* add klaytn chain ([0a76b5c](https://github.com/lifinance/types/commit/0a76b5c5e3aba4076e0dcbca559d9e6e98382d16))
* from amount in contract calls ([#272](https://github.com/lifinance/types/issues/272)) ([4788192](https://github.com/lifinance/types/commit/47881922b6366b531219c3712375f13cd8c2cfdf))


### Bug Fixes

* icon and chain name for Kaia ([a2c60f5](https://github.com/lifinance/types/commit/a2c60f53522f675b41ea3795e0b42c19a0584c47))

## [15.8.0](https://github.com/lifinance/types/compare/v15.7.0...v15.8.0) (2024-09-04)


### Features

* add timing parameters ([#271](https://github.com/lifinance/types/issues/271)) ([711deeb](https://github.com/lifinance/types/commit/711deeb12d2e7d9f5c11403c9eb240a895de686e))

## [15.7.0](https://github.com/lifinance/types/compare/v15.6.0...v15.7.0) (2024-09-03)


### Features

* add quote toAmount req interface ([#274](https://github.com/lifinance/types/issues/274)) ([68d2a8f](https://github.com/lifinance/types/commit/68d2a8f1499e6b551deee01cbf084fb6b04cd8fe))

## [15.6.0](https://github.com/lifinance/types/compare/v15.4.0...v15.6.0) (2024-09-03)


### Features

* from amount in contract calls ([#272](https://github.com/lifinance/types/issues/272)) ([0cd6f86](https://github.com/lifinance/types/commit/0cd6f86ef7949730c635de425da055a93379a5a7))

## [15.5.0](https://github.com/lifinance/types/compare/v15.4.0...v15.5.0) (2024-09-03)


### Features

* from amount in contract calls ([#272](https://github.com/lifinance/types/issues/272)) ([0cd6f86](https://github.com/lifinance/types/commit/0cd6f86ef7949730c635de425da055a93379a5a7))

## [15.4.0](https://github.com/lifinance/types/compare/v15.3.2...v15.4.0) (2024-08-29)


### Features

* add pol coin ([#270](https://github.com/lifinance/types/issues/270)) ([4ca1504](https://github.com/lifinance/types/commit/4ca1504032ff1e129a2065bf9c7a4735dc23e974))

### [15.3.2](https://github.com/lifinance/types/compare/v15.3.1...v15.3.2) (2024-08-27)

### [15.3.1](https://github.com/lifinance/types/compare/v15.3.0...v15.3.1) (2024-08-27)

## [15.3.0](https://github.com/lifinance/types/compare/v15.1.0...v15.3.0) (2024-08-14)


### Features

* add gravity assets ([#264](https://github.com/lifinance/types/issues/264)) ([e9ccbe3](https://github.com/lifinance/types/commit/e9ccbe3f9e4cb1eec7b4b8f94591e54d1f3b1913))
* add new chain ([#267](https://github.com/lifinance/types/issues/267)) ([5041f55](https://github.com/lifinance/types/commit/5041f55a874c73d1bbf50530752846312c7159fd))

## [15.1.0](https://github.com/lifinance/types/compare/v15.0.0...v15.1.0) (2024-07-29)


### Features

* add taiko chain ([#263](https://github.com/lifinance/types/issues/263)) ([76a0826](https://github.com/lifinance/types/commit/76a082625197ba60260726e7e18b2e3fce607303))

## [15.0.0](https://github.com/lifinance/types/compare/v13.16.0...v15.0.0) (2024-07-25)


### ⚠ BREAKING CHANGES

* remove unused chains (#261)

### Features

* add fraxtal chain and tokens ([#256](https://github.com/lifinance/types/issues/256)) ([361324f](https://github.com/lifinance/types/commit/361324ff01b7f2d053680de2ba81a347ae906435))
* add minPriceUSD parameter to TokensRequest ([#262](https://github.com/lifinance/types/issues/262)) ([266b026](https://github.com/lifinance/types/commit/266b026c5048a3b8067b4d0153c2fc752c82614f))
* remove insurance ([#246](https://github.com/lifinance/types/issues/246)) ([ba2373b](https://github.com/lifinance/types/commit/ba2373bfa05b1a0b0a0df44e01e23beb81d646cf))
* remove unused chains ([#261](https://github.com/lifinance/types/issues/261)) ([f7aac3a](https://github.com/lifinance/types/commit/f7aac3a62877215d163945ea6daa09d0ea8dcea7))


### Bug Fixes

* add wSOL to base tokens ([5eb46f6](https://github.com/lifinance/types/commit/5eb46f685cc1bc906682a1ca07637e0cab3f7b54))
* update wSOL ([4a95a6f](https://github.com/lifinance/types/commit/4a95a6f15fa41440f23d3e0df31d1c7eb0e04cfb))
* utxo typo ([2c642e9](https://github.com/lifinance/types/commit/2c642e9fc59ff877defbd89991dfaca01b8b7455))

## [14.0.0](https://github.com/lifinance/types/compare/v13.18.2...v14.0.0) (2024-07-23)


### ⚠ BREAKING CHANGES

* remove unused chains (#261)

### Features

* remove unused chains ([#261](https://github.com/lifinance/types/issues/261)) ([f7aac3a](https://github.com/lifinance/types/commit/f7aac3a62877215d163945ea6daa09d0ea8dcea7))

### [13.18.2](https://github.com/lifinance/types/compare/v13.18.1...v13.18.2) (2024-07-17)


### Bug Fixes

* update wSOL ([4a95a6f](https://github.com/lifinance/types/commit/4a95a6f15fa41440f23d3e0df31d1c7eb0e04cfb))

### [13.18.1](https://github.com/lifinance/types/compare/v13.18.0...v13.18.1) (2024-07-16)


### Bug Fixes

* add wSOL to base tokens ([5eb46f6](https://github.com/lifinance/types/commit/5eb46f685cc1bc906682a1ca07637e0cab3f7b54))

## [13.18.0](https://github.com/lifinance/types/compare/v13.17.1...v13.18.0) (2024-07-10)


### Features

* remove insurance ([#246](https://github.com/lifinance/types/issues/246)) ([ba2373b](https://github.com/lifinance/types/commit/ba2373bfa05b1a0b0a0df44e01e23beb81d646cf))


### Bug Fixes

* utxo typo ([2c642e9](https://github.com/lifinance/types/commit/2c642e9fc59ff877defbd89991dfaca01b8b7455))

### [13.17.1](https://github.com/lifinance/types/compare/v13.17.0...v13.17.1) (2024-06-28)

## [13.17.0](https://github.com/lifinance/types/compare/v13.16.0...v13.17.0) (2024-06-25)


### Features

* add fraxtal chain and tokens ([#256](https://github.com/lifinance/types/issues/256)) ([361324f](https://github.com/lifinance/types/commit/361324ff01b7f2d053680de2ba81a347ae906435))

## [13.16.0](https://github.com/lifinance/types/compare/v13.7.0...v13.16.0) (2024-06-18)


### Features

* add API pagination interfaces ([0bd7bbd](https://github.com/lifinance/types/commit/0bd7bbd0c4ea3aa7e9076c3038ec2d39483ec9ff))
* add optional allowSwitchChain param to ConnectionRequest ([#244](https://github.com/lifinance/types/issues/244)) ([90d9d2a](https://github.com/lifinance/types/commit/90d9d2a3d12621d3392c2ebcd7e3a23c8dd69169))
* add rootstock icon ([#237](https://github.com/lifinance/types/issues/237)) ([e798cbc](https://github.com/lifinance/types/commit/e798cbc6b19e61b9668e3b85e4eb44c8e59bad16))
* add SEI token ([#252](https://github.com/lifinance/types/issues/252)) ([0666a70](https://github.com/lifinance/types/commit/0666a70eff2fe193296f633e883beefcc6a1a2d5))
* enable sei chain ([#247](https://github.com/lifinance/types/issues/247)) ([f22c650](https://github.com/lifinance/types/commit/f22c6509a84c042250127e5efe72e8c5d466c4bc))
* paginated TransferSummariesResponse: update pagination interface comments ([3011789](https://github.com/lifinance/types/commit/301178952dadafd2a41f5d321bcc5715a92ff904))
* remove testnet ([#243](https://github.com/lifinance/types/issues/243)) ([a6d89c0](https://github.com/lifinance/types/commit/a6d89c0b51bf3a0ebe886cc397b01fd2fa16ac02))


### Bug Fixes

* add mantle.svg ([#240](https://github.com/lifinance/types/issues/240)) ([af81442](https://github.com/lifinance/types/commit/af8144270aaf07adbdbea661c5ca82bc5b54e744))
* update mantle icon ([#239](https://github.com/lifinance/types/issues/239)) ([18e5900](https://github.com/lifinance/types/commit/18e590057fece95e4be0dab238a9623c419fb322))

## [13.15.0](https://github.com/lifinance/types/compare/v13.13.0...v13.15.0) (2024-06-14)


### Features

* add API pagination interfaces ([0bd7bbd](https://github.com/lifinance/types/commit/0bd7bbd0c4ea3aa7e9076c3038ec2d39483ec9ff))

## [13.14.0](https://github.com/lifinance/types/compare/v13.7.0...v13.14.0) (2024-06-13)


### Features

* add API pagination interfaces ([0bd7bbd](https://github.com/lifinance/types/commit/0bd7bbd0c4ea3aa7e9076c3038ec2d39483ec9ff))
* add optional allowSwitchChain param to ConnectionRequest ([#244](https://github.com/lifinance/types/issues/244)) ([90d9d2a](https://github.com/lifinance/types/commit/90d9d2a3d12621d3392c2ebcd7e3a23c8dd69169))
* add rootstock icon ([#237](https://github.com/lifinance/types/issues/237)) ([e798cbc](https://github.com/lifinance/types/commit/e798cbc6b19e61b9668e3b85e4eb44c8e59bad16))
* add SEI token ([#252](https://github.com/lifinance/types/issues/252)) ([0666a70](https://github.com/lifinance/types/commit/0666a70eff2fe193296f633e883beefcc6a1a2d5))
* enable sei chain ([#247](https://github.com/lifinance/types/issues/247)) ([f22c650](https://github.com/lifinance/types/commit/f22c6509a84c042250127e5efe72e8c5d466c4bc))
* remove testnet ([#243](https://github.com/lifinance/types/issues/243)) ([a6d89c0](https://github.com/lifinance/types/commit/a6d89c0b51bf3a0ebe886cc397b01fd2fa16ac02))


### Bug Fixes

* add mantle.svg ([#240](https://github.com/lifinance/types/issues/240)) ([af81442](https://github.com/lifinance/types/commit/af8144270aaf07adbdbea661c5ca82bc5b54e744))
* update mantle icon ([#239](https://github.com/lifinance/types/issues/239)) ([18e5900](https://github.com/lifinance/types/commit/18e590057fece95e4be0dab238a9623c419fb322))

## [13.13.0](https://github.com/lifinance/types/compare/v13.12.4...v13.13.0) (2024-06-13)


### Features

* add SEI token ([#252](https://github.com/lifinance/types/issues/252)) ([0666a70](https://github.com/lifinance/types/commit/0666a70eff2fe193296f633e883beefcc6a1a2d5))

### [13.12.4](https://github.com/lifinance/types/compare/v13.12.3...v13.12.4) (2024-06-11)

### [13.12.3](https://github.com/lifinance/types/compare/v13.12.2...v13.12.3) (2024-06-11)

### [13.12.2](https://github.com/lifinance/types/compare/v13.12.1...v13.12.2) (2024-06-11)

### [13.12.1](https://github.com/lifinance/types/compare/v13.12.0...v13.12.1) (2024-06-07)

## [13.12.0](https://github.com/lifinance/types/compare/v13.11.1...v13.12.0) (2024-06-06)


### Features

* enable sei chain ([#247](https://github.com/lifinance/types/issues/247)) ([f22c650](https://github.com/lifinance/types/commit/f22c6509a84c042250127e5efe72e8c5d466c4bc))

### [13.11.1](https://github.com/lifinance/types/compare/v13.11.0...v13.11.1) (2024-06-05)

## [13.11.0](https://github.com/lifinance/types/compare/v13.10.0...v13.11.0) (2024-06-03)


### Features

* add optional allowSwitchChain param to ConnectionRequest ([#244](https://github.com/lifinance/types/issues/244)) ([90d9d2a](https://github.com/lifinance/types/commit/90d9d2a3d12621d3392c2ebcd7e3a23c8dd69169))

## [13.10.0](https://github.com/lifinance/types/compare/v13.9.0...v13.10.0) (2024-06-03)


### Features

* remove testnet ([#243](https://github.com/lifinance/types/issues/243)) ([a6d89c0](https://github.com/lifinance/types/commit/a6d89c0b51bf3a0ebe886cc397b01fd2fa16ac02))

## [13.9.0](https://github.com/lifinance/types/compare/v13.7.1...v13.9.0) (2024-05-30)


### Features

* add rootstock icon ([#237](https://github.com/lifinance/types/issues/237)) ([e798cbc](https://github.com/lifinance/types/commit/e798cbc6b19e61b9668e3b85e4eb44c8e59bad16))


### Bug Fixes

* add mantle.svg ([#240](https://github.com/lifinance/types/issues/240)) ([af81442](https://github.com/lifinance/types/commit/af8144270aaf07adbdbea661c5ca82bc5b54e744))

## [13.8.0](https://github.com/lifinance/types/compare/v13.7.1...v13.8.0) (2024-05-29)


### Features

* add rootstock icon ([#237](https://github.com/lifinance/types/issues/237)) ([e798cbc](https://github.com/lifinance/types/commit/e798cbc6b19e61b9668e3b85e4eb44c8e59bad16))


### Bug Fixes

* add mantle.svg ([#240](https://github.com/lifinance/types/issues/240)) ([af81442](https://github.com/lifinance/types/commit/af8144270aaf07adbdbea661c5ca82bc5b54e744))

### [13.7.1](https://github.com/lifinance/types/compare/v13.7.0...v13.7.1) (2024-05-24)


### Bug Fixes

* update mantle icon ([#239](https://github.com/lifinance/types/issues/239)) ([18e5900](https://github.com/lifinance/types/commit/18e590057fece95e4be0dab238a9623c419fb322))

## [13.7.0](https://github.com/lifinance/types/compare/v13.0.0...v13.7.0) (2024-05-22)


### Features

* add Blast chain ([#235](https://github.com/lifinance/types/issues/235)) ([f078b7c](https://github.com/lifinance/types/commit/f078b7c9e978dbd63e10263289ed757b38378640))
* add endpoint interface types for /analytics/transfers/summary (LF-8106) ([279538f](https://github.com/lifinance/types/commit/279538fc5a3e268c597bcd06f797c630b924021a))
* add Mantle chain ([#230](https://github.com/lifinance/types/issues/230)) ([abb90f1](https://github.com/lifinance/types/commit/abb90f1a7548659de8e34cf2894d2355875f7f68))
* add missing USDE on Blast chain ([#236](https://github.com/lifinance/types/issues/236)) ([2a8b0fe](https://github.com/lifinance/types/commit/2a8b0feafeac92ecf42b4ee8025f857bb1c21cb1))
* add native token for Mantle ([#231](https://github.com/lifinance/types/issues/231)) ([5ecab59](https://github.com/lifinance/types/commit/5ecab597e3eec33e5ce78d14e1839e25e3265fcd))
* add RpcFailure + MalformedSchema error codes ([b646fa1](https://github.com/lifinance/types/commit/b646fa178f056d3ab73d7d460260fdb0bf21f10a))
* add wrapped MNT token ([#232](https://github.com/lifinance/types/issues/232)) ([bd77414](https://github.com/lifinance/types/commit/bd774144b82c8f017cb1e0c0d58c263344b8e4d0))

## [13.6.0](https://github.com/lifinance/types/compare/v13.5.0...v13.6.0) (2024-05-20)


### Features

* add missing USDE on Blast chain ([#236](https://github.com/lifinance/types/issues/236)) ([2a8b0fe](https://github.com/lifinance/types/commit/2a8b0feafeac92ecf42b4ee8025f857bb1c21cb1))

## [13.5.0](https://github.com/lifinance/types/compare/v13.4.0...v13.5.0) (2024-05-20)


### Features

* add Blast chain ([#235](https://github.com/lifinance/types/issues/235)) ([f078b7c](https://github.com/lifinance/types/commit/f078b7c9e978dbd63e10263289ed757b38378640))

## [13.4.0](https://github.com/lifinance/types/compare/v13.3.0...v13.4.0) (2024-05-20)


### Features

* add RpcFailure + MalformedSchema error codes ([b646fa1](https://github.com/lifinance/types/commit/b646fa178f056d3ab73d7d460260fdb0bf21f10a))

## [13.3.0](https://github.com/lifinance/types/compare/v13.0.0...v13.3.0) (2024-05-13)


### Features

* add Mantle chain ([#230](https://github.com/lifinance/types/issues/230)) ([abb90f1](https://github.com/lifinance/types/commit/abb90f1a7548659de8e34cf2894d2355875f7f68))
* add native token for Mantle ([#231](https://github.com/lifinance/types/issues/231)) ([5ecab59](https://github.com/lifinance/types/commit/5ecab597e3eec33e5ce78d14e1839e25e3265fcd))
* add wrapped MNT token ([#232](https://github.com/lifinance/types/issues/232)) ([bd77414](https://github.com/lifinance/types/commit/bd774144b82c8f017cb1e0c0d58c263344b8e4d0))

## [13.2.0](https://github.com/lifinance/types/compare/v13.0.0...v13.2.0) (2024-05-13)


### Features

* add Mantle chain ([#230](https://github.com/lifinance/types/issues/230)) ([abb90f1](https://github.com/lifinance/types/commit/abb90f1a7548659de8e34cf2894d2355875f7f68))
* add native token for Mantle ([#231](https://github.com/lifinance/types/issues/231)) ([5ecab59](https://github.com/lifinance/types/commit/5ecab597e3eec33e5ce78d14e1839e25e3265fcd))
* add wrapped MNT token ([#232](https://github.com/lifinance/types/issues/232)) ([bd77414](https://github.com/lifinance/types/commit/bd774144b82c8f017cb1e0c0d58c263344b8e4d0))

## [13.1.0](https://github.com/lifinance/types/compare/v13.0.0...v13.1.0) (2024-05-13)


### Features

* add Mantle chain ([#230](https://github.com/lifinance/types/issues/230)) ([abb90f1](https://github.com/lifinance/types/commit/abb90f1a7548659de8e34cf2894d2355875f7f68))
* add native token for Mantle ([#231](https://github.com/lifinance/types/issues/231)) ([5ecab59](https://github.com/lifinance/types/commit/5ecab597e3eec33e5ce78d14e1839e25e3265fcd))
* add wrapped MNT token ([#232](https://github.com/lifinance/types/issues/232)) ([bd77414](https://github.com/lifinance/types/commit/bd774144b82c8f017cb1e0c0d58c263344b8e4d0))

## [13.0.0](https://github.com/lifinance/types/compare/v12.0.1...v13.0.0) (2024-04-18)


### ⚠ BREAKING CHANGES

* remove OKT chain support (#228)

### Features

* add mode chain ([#226](https://github.com/lifinance/types/issues/226)) ([8077333](https://github.com/lifinance/types/commit/8077333db28f2a914185436325719580c601439f))
* remove OKT chain support ([#228](https://github.com/lifinance/types/issues/228)) ([c6f8834](https://github.com/lifinance/types/commit/c6f88343df92d19ef0c051b580126ba4c5006b78))

### [12.0.1](https://github.com/lifinance/types/compare/v12.0.0...v12.0.1) (2024-04-12)

## [12.0.0](https://github.com/lifinance/types/compare/v11.5.0...v12.0.0) (2024-04-11)


### ⚠ BREAKING CHANGES

* remove NOT_PROCESSABLE_REFUND_NEEDED substatus (#224)
* remove GOR and MUM chains support (#223)

### Features

* remove GOR and MUM chains support ([#223](https://github.com/lifinance/types/issues/223)) ([abdc358](https://github.com/lifinance/types/commit/abdc35867dfa6c7f96b7bfede69530d588bbb915))
* remove NOT_PROCESSABLE_REFUND_NEEDED substatus ([#224](https://github.com/lifinance/types/issues/224)) ([c2ec699](https://github.com/lifinance/types/commit/c2ec6998d870f57a1a72e4dc12f9bd781bd8376b))

## [11.5.0](https://github.com/lifinance/types/compare/v11.4.1...v11.5.0) (2024-04-02)


### Features

* gasRecommendation available boolean ([#222](https://github.com/lifinance/types/issues/222)) ([d87ef0f](https://github.com/lifinance/types/commit/d87ef0f4468f89540dff65ddd37ded0b693b07e9))

### [11.4.1](https://github.com/lifinance/types/compare/v11.4.0...v11.4.1) (2024-03-11)

## [11.4.0](https://github.com/lifinance/types/compare/v11.3.0...v11.4.0) (2024-03-11)


### Features

* add Scroll Chain Property ([#220](https://github.com/lifinance/types/issues/220)) ([dfd75ab](https://github.com/lifinance/types/commit/dfd75aba1c62b3ef86e928d70ea344af4b91f246))

## [11.3.0](https://github.com/lifinance/types/compare/v11.2.0...v11.3.0) (2024-02-16)


### Features

* add integrator request types ([#219](https://github.com/lifinance/types/issues/219)) ([7efe0e2](https://github.com/lifinance/types/commit/7efe0e2444d4be54b16164ccf2b7ecd549aecb2f))

## [11.2.0](https://github.com/lifinance/types/compare/v11.1.0...v11.2.0) (2024-01-31)


### Features

* add support for UTXO chains ([#218](https://github.com/lifinance/types/issues/218)) ([48e1a23](https://github.com/lifinance/types/commit/48e1a2319900e4ae8b68061e598d49a87342aa9a))

## [11.1.0](https://github.com/lifinance/types/compare/v11.0.0...v11.1.0) (2024-01-30)


### Features

* extend failedStatusData type with substatus ([#217](https://github.com/lifinance/types/issues/217)) ([41d705a](https://github.com/lifinance/types/commit/41d705a99385b2477594c2c295b0dc62945cc29e))

## [11.0.0](https://github.com/lifinance/types/compare/v11.0.0-beta.4...v11.0.0) (2024-01-29)

## [11.0.0-beta.2](https://github.com/lifinance/types/compare/v11.0.0-beta.1...v11.0.0-beta.2) (2024-01-03)


### ⚠ BREAKING CHANGES

* cleanup and complete removal of ether.js (#183)

### Features

* cleanup and complete removal of ether.js ([#183](https://github.com/lifinance/types/issues/183)) ([3633dc8](https://github.com/lifinance/types/commit/3633dc8d8acf50c43a412163328a685a17e49776))

## [11.0.0-beta.1](https://github.com/lifinance/types/compare/v11.0.0-beta.0...v11.0.0-beta.1) (2024-01-03)


### ⚠ BREAKING CHANGES

* **api:** use TransactionRequest on Step (#212)

### Features

* **api:** use TransactionRequest on Step ([#212](https://github.com/lifinance/types/issues/212)) ([39fa8eb](https://github.com/lifinance/types/commit/39fa8eb1fbf7566969979d25e6037210f94fb955))

## [11.0.0-beta.0](https://github.com/lifinance/types/compare/v10.1.0...v11.0.0-beta.0) (2024-01-03)


### ⚠ BREAKING CHANGES

* replace ethers transaction request with custom implementation (#211)

### Features

* replace ethers transaction request with custom implementation ([#211](https://github.com/lifinance/types/issues/211)) ([5ea2253](https://github.com/lifinance/types/commit/5ea2253b2c6fedfcd5c70ee829b78ea4822cf2c4))

## [10.1.0](https://github.com/lifinance/types/compare/v10.0.0...v10.1.0) (2023-12-28)


### ⚠ BREAKING CHANGES

* replace ethers transaction request with custom implementation

### Features

* add value to ExtendedTransactionInfo ([#210](https://github.com/lifinance/types/issues/210)) ([03ed351](https://github.com/lifinance/types/commit/03ed351fb3cbeb8d87d89b05379836d944ede0b2))
* replace ethers transaction request with custom implementation ([0fee419](https://github.com/lifinance/types/commit/0fee4198d163d9b2f5cb7399878f30770994ba1a))

## [10.0.0](https://github.com/lifinance/types/compare/v9.3.3...v10.0.0) (2023-12-21)


### ⚠ BREAKING CHANGES

* extend FullStatusData to include metadata

### Features

* add metadata to FullStatusData ([5ce6c87](https://github.com/lifinance/types/commit/5ce6c87a6c6805b82a9c3aa9abb849b4297aef32))

### [9.3.3](https://github.com/lifinance/types/compare/v9.3.2...v9.3.3) (2023-12-21)

### [9.3.2](https://github.com/lifinance/types/compare/v9.3.1...v9.3.2) (2023-12-20)

### [9.3.1](https://github.com/lifinance/types/compare/v9.3.0...v9.3.1) (2023-11-06)


### Bug Fixes

* update ToolsRequest chain's type ([fa4a1c9](https://github.com/lifinance/types/commit/fa4a1c9eaf02059ac90dabff13faa475aba28d9d))

## [9.3.0](https://github.com/lifinance/types/compare/v9.2.1...v9.3.0) (2023-11-01)


### Features

* add kyberswap logo ([#204](https://github.com/lifinance/types/issues/204)) ([0a6b49f](https://github.com/lifinance/types/commit/0a6b49f3348b24953e846c5618a919ded6b02fd5))

### [9.2.1](https://github.com/lifinance/types/compare/v9.1.0...v9.2.1) (2023-10-23)


### Bug Fixes

* do not lowercase token addresses ([#200](https://github.com/lifinance/types/issues/200)) ([9e76bee](https://github.com/lifinance/types/commit/9e76beeb6b38cfdc9386ab89e2bf6cd393a059b1))

## [9.2.0](https://github.com/lifinance/types/compare/v8.6.0...v9.2.0) (2023-10-16)


### Features

* add chainRequest for the /chains endpoint ([#193](https://github.com/lifinance/types/issues/193)) ([0957702](https://github.com/lifinance/types/commit/0957702048ce1f466a6ee82210c36750067c92cd))
* add error codes and types ([#198](https://github.com/lifinance/types/issues/198)) ([56f8c68](https://github.com/lifinance/types/commit/56f8c684c1aa5113fc714f20cb6f246a24c0cef4))


### Bug Fixes

* **actions:** add read permissions ([#196](https://github.com/lifinance/types/issues/196)) ([aea504d](https://github.com/lifinance/types/commit/aea504d3437f9c063a2879cf885fd97e43ef4a8d))
* **actions:** add write permissions ([2ee95cd](https://github.com/lifinance/types/commit/2ee95cd891a1384227568d8c03706d423799f65d))
* added wallet analytics request type ([#199](https://github.com/lifinance/types/issues/199)) ([b181919](https://github.com/lifinance/types/commit/b181919ee6cd07dd9a27705f1f6a8a2da77d2003))
* do not lowercase token addresses ([#200](https://github.com/lifinance/types/issues/200)) ([9e76bee](https://github.com/lifinance/types/commit/9e76beeb6b38cfdc9386ab89e2bf6cd393a059b1))
* rename chainType Solana to SVM ([#195](https://github.com/lifinance/types/issues/195)) ([6600cc9](https://github.com/lifinance/types/commit/6600cc9047c8ac997372097748ccb43214efb206))
* use chainTypes instead of chainType for /tokens /chains and /connections ([#194](https://github.com/lifinance/types/issues/194)) ([5071f99](https://github.com/lifinance/types/commit/5071f9987222cc9297538609e18ded8258505111))

## [9.1.0](https://github.com/lifinance/types/compare/v9.0.3...v9.1.0) (2023-10-04)


### Features

* add error codes and types ([#198](https://github.com/lifinance/types/issues/198)) ([56f8c68](https://github.com/lifinance/types/commit/56f8c684c1aa5113fc714f20cb6f246a24c0cef4))

### [9.0.3](https://github.com/lifinance/types/compare/v9.0.2...v9.0.3) (2023-10-03)


### Bug Fixes

* added wallet analytics request type ([#199](https://github.com/lifinance/types/issues/199)) ([b181919](https://github.com/lifinance/types/commit/b181919ee6cd07dd9a27705f1f6a8a2da77d2003))

### [9.0.2](https://github.com/lifinance/types/compare/v9.0.1...v9.0.2) (2023-09-25)


### Bug Fixes

* **actions:** add read permissions ([#196](https://github.com/lifinance/types/issues/196)) ([aea504d](https://github.com/lifinance/types/commit/aea504d3437f9c063a2879cf885fd97e43ef4a8d))
* **actions:** add write permissions ([2ee95cd](https://github.com/lifinance/types/commit/2ee95cd891a1384227568d8c03706d423799f65d))

### [9.0.1](https://github.com/lifinance/types/compare/v9.0.0...v9.0.1) (2023-09-21)

## [9.0.0](https://github.com/lifinance/types/compare/v8.7.1...v9.0.0) (2023-09-21)


### Bug Fixes

* rename chainType Solana to SVM ([#195](https://github.com/lifinance/types/issues/195)) ([6600cc9](https://github.com/lifinance/types/commit/6600cc9047c8ac997372097748ccb43214efb206))

### [8.7.1](https://github.com/lifinance/types/compare/v8.7.0...v8.7.1) (2023-09-20)


### Bug Fixes

* use chainTypes instead of chainType for /tokens /chains and /connections ([#194](https://github.com/lifinance/types/issues/194)) ([5071f99](https://github.com/lifinance/types/commit/5071f9987222cc9297538609e18ded8258505111))

## [8.7.0](https://github.com/lifinance/types/compare/v8.6.1...v8.7.0) (2023-09-13)


### Features

* add chainRequest for the /chains endpoint ([#193](https://github.com/lifinance/types/issues/193)) ([0957702](https://github.com/lifinance/types/commit/0957702048ce1f466a6ee82210c36750067c92cd))

### [8.6.1](https://github.com/lifinance/types/compare/v8.6.0...v8.6.1) (2023-08-31)

## [8.6.0](https://github.com/lifinance/types/compare/v8.3.0...v8.6.0) (2023-08-30)


### Features

* add BASE chain ([#186](https://github.com/lifinance/types/issues/186)) ([7726a93](https://github.com/lifinance/types/commit/7726a93c2fa1dbdef53f359229280c26670fe4c1))
* add Linea ([#187](https://github.com/lifinance/types/issues/187)) ([806597a](https://github.com/lifinance/types/commit/806597a16fabcd7ded9dc04fdaf131c059b719a5))
* contractCalls ([#188](https://github.com/lifinance/types/issues/188)) ([d3515da](https://github.com/lifinance/types/commit/d3515da6476a81d39a58ab23b134ac272079d962))


### Bug Fixes

* fix wrong zksync image url ([#190](https://github.com/lifinance/types/issues/190)) ([d715aa0](https://github.com/lifinance/types/commit/d715aa039d981a1164c4bfb5c06aea2f1eca7c95))
* fix zksync block explorer url ([#189](https://github.com/lifinance/types/issues/189)) ([fcf4983](https://github.com/lifinance/types/commit/fcf4983dd4a939debdbb40c3a26ace88694e0aaa))

### [8.5.1](https://github.com/lifinance/types/compare/v8.5.0...v8.5.1) (2023-08-30)


### Bug Fixes

* fix wrong zksync image url ([#190](https://github.com/lifinance/types/issues/190)) ([d715aa0](https://github.com/lifinance/types/commit/d715aa039d981a1164c4bfb5c06aea2f1eca7c95))
* fix zksync block explorer url ([#189](https://github.com/lifinance/types/issues/189)) ([fcf4983](https://github.com/lifinance/types/commit/fcf4983dd4a939debdbb40c3a26ace88694e0aaa))

## [8.5.0](https://github.com/lifinance/types/compare/v8.4.0...v8.5.0) (2023-08-29)


### Features

* add Linea ([#187](https://github.com/lifinance/types/issues/187)) ([806597a](https://github.com/lifinance/types/commit/806597a16fabcd7ded9dc04fdaf131c059b719a5))

## [8.4.0](https://github.com/lifinance/types/compare/v8.3.0...v8.4.0) (2023-08-14)


### Features

* add BASE chain ([#186](https://github.com/lifinance/types/issues/186)) ([7726a93](https://github.com/lifinance/types/commit/7726a93c2fa1dbdef53f359229280c26670fe4c1))

## [8.3.0](https://github.com/lifinance/types/compare/v8.2.0...v8.3.0) (2023-08-04)


### Features

* move NOT_PROCESSABLE_REFUND_NEEDED to PENDING ([#185](https://github.com/lifinance/types/issues/185)) ([14ceea0](https://github.com/lifinance/types/commit/14ceea03f7e95466061c46b70998738114812f80))

## [8.2.0](https://github.com/lifinance/types/compare/v8.0.4...v8.2.0) (2023-07-26)


### Features

* add LNA and update multicall addresses ([#182](https://github.com/lifinance/types/issues/182)) ([6a4b374](https://github.com/lifinance/types/commit/6a4b374cb43c822e2014e98e24c61e8d88a1f25c))

### [8.1.0](https://github.com/lifinance/types/compare/v8.0.3...v8.1.0) (2023-07-20)


### Bug Fixes

* **chains:** update zkEVM rpc ([#181](https://github.com/lifinance/types/issues/181)) ([55b45fa](https://github.com/lifinance/types/commit/55b45fa6f6b76c65f5a9b71da7cbe97c37b828bb))

### [8.0.3](https://github.com/lifinance/types/compare/v8.0.2...v8.0.3) (2023-07-04)


### Bug Fixes

* remove unused and failing install script ([#177](https://github.com/lifinance/types/issues/177)) ([334b69b](https://github.com/lifinance/types/commit/334b69bd462f60dd36fdc43a54228d08b9a43b8a))
* set right polygon zkevm WETH address ([67d39bb](https://github.com/lifinance/types/commit/67d39bb60423f96f142d38e3ff2e6466d2f8f0a8))
* validate chains with custom matchers ([#178](https://github.com/lifinance/types/issues/178)) ([780a6d0](https://github.com/lifinance/types/commit/780a6d0fabb3b07464b63d0fc1132c462d3d63de))

### [8.0.2](https://github.com/lifinance/types/compare/v8.0.1...v8.0.2) (2023-06-30)


### Bug Fixes

* findTokenByChainIdAndAddress was broken ([#176](https://github.com/lifinance/types/issues/176)) ([04db211](https://github.com/lifinance/types/commit/04db2111a7254014d274352b23e90f57c48b8c7e))

### [8.0.1](https://github.com/lifinance/types/compare/v8.0.0...v8.0.1) (2023-06-29)


### Bug Fixes

* logo URLs ([#175](https://github.com/lifinance/types/issues/175)) ([9b625d5](https://github.com/lifinance/types/commit/9b625d53d3ac87349d47c042e386132ca767230f))
* removed status type ([4055ae4](https://github.com/lifinance/types/commit/4055ae4e4e56707a35fbdfb7fa31df942e7084f5))
* renamed multisig property ([3a5fe96](https://github.com/lifinance/types/commit/3a5fe96496ca92776e2cd758f916d424757d45f3))
* updating types for safe integration ([189a375](https://github.com/lifinance/types/commit/189a375dc0b20b6aba16eff6aef5ed54a91e3c82))

## [8.0.0](https://github.com/lifinance/types/compare/v5.3.0...v8.0.0) (2023-06-19)


### ⚠ BREAKING CHANGES

* new types for status endpoint (#166)

### Features

* add vvs finance logo png ([8dd8990](https://github.com/lifinance/types/commit/8dd89901f905768aa12f8bca75ffa4a7e43169c2))
* error reporting ([#171](https://github.com/lifinance/types/issues/171)) ([97eae77](https://github.com/lifinance/types/commit/97eae7777f0efd0fdbb442f47e0ba6d43d19be4a))
* new types for status endpoint ([#166](https://github.com/lifinance/types/issues/166)) ([b7262e2](https://github.com/lifinance/types/commit/b7262e2bd531bcfb84fcc756e1cd96ad79a261b9))


### Bug Fixes

* differentiate between USDC and USDC.e ([#173](https://github.com/lifinance/types/issues/173)) ([ed6572a](https://github.com/lifinance/types/commit/ed6572aff49ea3e58212551ddf8491aa7e97b4f0))

## [7.0.0](https://github.com/lifinance/types/compare/v5.3.0...v7.0.0) (2023-06-06)


### ⚠ BREAKING CHANGES

* new types for status endpoint (#166)

### Features

* add vvs finance logo png ([8dd8990](https://github.com/lifinance/types/commit/8dd89901f905768aa12f8bca75ffa4a7e43169c2))
* error reporting ([#171](https://github.com/lifinance/types/issues/171)) ([97eae77](https://github.com/lifinance/types/commit/97eae7777f0efd0fdbb442f47e0ba6d43d19be4a))
* new types for status endpoint ([#166](https://github.com/lifinance/types/issues/166)) ([b7262e2](https://github.com/lifinance/types/commit/b7262e2bd531bcfb84fcc756e1cd96ad79a261b9))

## [6.0.0](https://github.com/lifinance/types/compare/v5.3.0...v6.0.0) (2023-05-09)


### ⚠ BREAKING CHANGES

* **explainableFailures:** added supporting types

### Features

* error reporting ([8120a4e](https://github.com/lifinance/types/commit/8120a4efe26c19d7fdc95ac9d72b91d1dc988fbc))
* **explainableFailures:** added supporting types ([50310b9](https://github.com/lifinance/types/commit/50310b93e3f55e3185b7234821fbf19efb5dd8d4))

## [5.3.0](https://github.com/lifinance/types/compare/v5.2.2...v5.3.0) (2023-05-05)


### Features

* add stargate testnet tokens ([#170](https://github.com/lifinance/types/issues/170)) ([20566ad](https://github.com/lifinance/types/commit/20566ad2e3b4485c25f715b26f7e95a4d5222e81))

### [5.2.2](https://github.com/lifinance/types/compare/v5.2.1...v5.2.2) (2023-05-02)


### Bug Fixes

* change AVA -> AVAT ([#169](https://github.com/lifinance/types/issues/169)) ([6b4e151](https://github.com/lifinance/types/commit/6b4e151026e96a9f2a9f80bd8ac1d10776828208))

### [5.2.1](https://github.com/lifinance/types/compare/v5.2.0...v5.2.1) (2023-05-02)


### Bug Fixes

* add cbridge tokens ([#168](https://github.com/lifinance/types/issues/168)) ([6702984](https://github.com/lifinance/types/commit/67029845bc68b2b1a083ecfe26268c478b8d3d61))

## [5.2.0](https://github.com/lifinance/types/compare/v5.1.0...v5.2.0) (2023-04-28)


### Features

* add Polygon zkEVM and zkSync Era ([#167](https://github.com/lifinance/types/issues/167)) ([922dc70](https://github.com/lifinance/types/commit/922dc70c92a085391a2fc5e5c8b4407d487a4a2f))

## [5.1.0](https://github.com/lifinance/types/compare/v5.0.0...v5.1.0) (2023-04-28)


### Features

* add circle logo ([7f68249](https://github.com/lifinance/types/commit/7f68249aa10f301d6ad1805c49690f1628b5ed7e))


### Bug Fixes

* more explicit type for GasRecommendationResponse ([#165](https://github.com/lifinance/types/issues/165)) ([9fc5756](https://github.com/lifinance/types/commit/9fc57560356ecc977785b6dccce3b060523c32e3))

## [5.0.0](https://github.com/lifinance/types/compare/v4.0.0...v5.0.0) (2023-04-25)


### ⚠ BREAKING CHANGES

* introduce Base and StaticToken and make priceUSD in Token required (#153)

### Features

* introduce Base and StaticToken and make priceUSD in Token required ([#153](https://github.com/lifinance/types/issues/153)) ([85b9ab1](https://github.com/lifinance/types/commit/85b9ab10570c9a3cce8ab076fa7b77fb339fc492))

## [4.0.0](https://github.com/lifinance/types/compare/v3.2.8...v4.0.0) (2023-04-24)


### ⚠ BREAKING CHANGES

* continue removing old testnets references (#164)

### Features

* continue removing old testnets references ([#164](https://github.com/lifinance/types/issues/164)) ([1dc005b](https://github.com/lifinance/types/commit/1dc005b5e16be567f572aee6f89d6125eb95a16a))

### [3.2.8](https://github.com/lifinance/types/compare/v3.2.7...v3.2.8) (2023-04-21)


### Bug Fixes

* add cbridge testnet USDC ([#163](https://github.com/lifinance/types/issues/163)) ([f039d8d](https://github.com/lifinance/types/commit/f039d8d19e1a70c66531cae501143e6c03a6f530))

### [3.2.7](https://github.com/lifinance/types/compare/v3.2.6...v3.2.7) (2023-04-19)


### Bug Fixes

* add BUSD to BSCT ([#162](https://github.com/lifinance/types/issues/162)) ([08bb821](https://github.com/lifinance/types/commit/08bb821f4751633197d37bd97e1e5563e27d3f75))

### [3.2.6](https://github.com/lifinance/types/compare/v3.2.5...v3.2.6) (2023-04-18)


### Bug Fixes

* add cBridge supported coins to coins list ([#161](https://github.com/lifinance/types/issues/161)) ([3fe0558](https://github.com/lifinance/types/commit/3fe0558aceb15ed7831a05b7a43f4ee1a3e400c2))
* restore consensys zkevm testnet logo ([16bbaf6](https://github.com/lifinance/types/commit/16bbaf643961f48a1115ed47f6f0213e654275d8))

### [3.2.5](https://github.com/lifinance/types/compare/v3.2.4...v3.2.5) (2023-04-14)


### Bug Fixes

* add cross chain Linea test tokens ([#158](https://github.com/lifinance/types/issues/158)) ([29d5bae](https://github.com/lifinance/types/commit/29d5bae8dd8387903375cdf6f0346f755f34f414))

### [3.2.4](https://github.com/lifinance/types/compare/v3.2.3...v3.2.4) (2023-04-13)

### [3.2.3](https://github.com/lifinance/types/compare/v3.2.2...v3.2.3) (2023-04-13)


### Bug Fixes

* add Linea Test token ([#157](https://github.com/lifinance/types/issues/157)) ([c448503](https://github.com/lifinance/types/commit/c448503bd84db9aefc8b1d4275950764fbff03a9))

### [3.2.2](https://github.com/lifinance/types/compare/v3.2.1...v3.2.2) (2023-04-12)


### Bug Fixes

* rename CZKT to LNA (Linea) ([#156](https://github.com/lifinance/types/issues/156)) ([b414277](https://github.com/lifinance/types/commit/b414277a37ebeefa37871f2e766915d9d75dd65b))

### [3.2.1](https://github.com/lifinance/types/compare/v3.2.0...v3.2.1) (2023-04-11)


### Bug Fixes

* step types cleanup ([#155](https://github.com/lifinance/types/issues/155)) ([8d3caed](https://github.com/lifinance/types/commit/8d3caedc417bdcc3e4fedba575f1438092be8f23))

## [3.2.0](https://github.com/lifinance/types/compare/v3.1.1...v3.2.0) (2023-04-05)


### Features

* add BUSD tokens ([#152](https://github.com/lifinance/types/issues/152)) ([fb96b21](https://github.com/lifinance/types/commit/fb96b217809fab3627dd8ce9eb6c1374481a0f94))

### [3.1.1](https://github.com/lifinance/types/compare/v3.1.0...v3.1.1) (2023-03-24)

## [3.1.0](https://github.com/lifinance/types/compare/v3.0.0...v3.1.0) (2023-03-24)


### Features

* add allbridge icon ([#150](https://github.com/lifinance/types/issues/150)) ([880f74b](https://github.com/lifinance/types/commit/880f74be7ef92cfbc7bb80fec16b3e6504277c47))

## [3.0.0](https://github.com/lifinance/types/compare/v2.6.1...v3.0.0) (2023-03-23)

### [2.6.2](https://github.com/lifinance/types/compare/v2.6.1...v2.6.2) (2023-03-24)

### ⚠ BREAKING CHANGES

* make feeCosts mandatory

### Bug Fixes

* make description mandatory ([b279da3](https://github.com/lifinance/types/commit/b279da3f5d577ca349c70e93bc22d73ed7c20eb2))
* make feeCosts mandatory ([fe637a9](https://github.com/lifinance/types/commit/fe637a98aba93c3eeb1d9d36555e24549352fbe3))

### [2.6.1](https://github.com/lifinance/types/compare/v2.6.0...v2.6.1) (2023-03-22)


### Bug Fixes

* rendered gasCosts properties non-optional ([#149](https://github.com/lifinance/types/issues/149)) ([02414a2](https://github.com/lifinance/types/commit/02414a2470127b198095716a153388726b7283eb))

## [2.6.0](https://github.com/lifinance/types/compare/v2.5.7...v2.6.0) (2023-03-22)


### Features

* supporting types ([#124](https://github.com/lifinance/types/issues/124)) ([9fc1fa7](https://github.com/lifinance/types/commit/9fc1fa718ff7dc8fa1c33990bb136357179131cf))

### [2.5.7](https://github.com/lifinance/types/compare/v2.5.6...v2.5.7) (2023-03-20)

### [2.5.6](https://github.com/lifinance/types/compare/v2.5.5...v2.5.6) (2023-03-17)

### [2.5.5](https://github.com/lifinance/types/compare/v2.5.4...v2.5.5) (2023-03-17)

### [2.5.4](https://github.com/lifinance/types/compare/v2.5.2...v2.5.4) (2023-03-17)


### Bug Fixes

* make insurance on route optional ([#143](https://github.com/lifinance/types/issues/143)) ([0eb8f1b](https://github.com/lifinance/types/commit/0eb8f1bca49f960f8f79d37fac4c94a5c14505a4))

### [2.5.3](https://github.com/lifinance/types/compare/v2.5.2...v2.5.3) (2023-03-17)


### Bug Fixes

* make insurance on route optional ([#143](https://github.com/lifinance/types/issues/143)) ([0eb8f1b](https://github.com/lifinance/types/commit/0eb8f1bca49f960f8f79d37fac4c94a5c14505a4))

### [2.5.2](https://github.com/lifinance/types/compare/v2.5.1...v2.5.2) (2023-03-16)


### Bug Fixes

* set to two decimals ([#142](https://github.com/lifinance/types/issues/142)) ([ef2fe3f](https://github.com/lifinance/types/commit/ef2fe3f41f0258d1358908b10bc8ef0d40c36f80))

### [2.5.1](https://github.com/lifinance/types/compare/v2.5.0...v2.5.1) (2023-03-14)


### Bug Fixes

* update insurance feeAmountUsd type to string ([#141](https://github.com/lifinance/types/issues/141)) ([e1ec826](https://github.com/lifinance/types/commit/e1ec8267eefa77d1e0cd8e25ae6f888dffc99b4b))

## [2.5.0](https://github.com/lifinance/types/compare/v2.4.1...v2.5.0) (2023-03-14)


### Features

* add insurance to route ([#140](https://github.com/lifinance/types/issues/140)) ([f909c51](https://github.com/lifinance/types/commit/f909c510a3448826aa4125ed5792107eae4a7b46))

### [2.4.1](https://github.com/lifinance/types/compare/v2.4.0...v2.4.1) (2023-03-10)


### Bug Fixes

* block explorer and rpc urls ([7d805e2](https://github.com/lifinance/types/commit/7d805e2edb9470603f95210789c0fdbf2e585b31))

## [2.4.0](https://github.com/lifinance/types/compare/v2.3.0...v2.4.0) (2023-03-08)


### Features

* partial GetStatusRequest properties -- fromChain and toChain ([132ac7a](https://github.com/lifinance/types/commit/132ac7a3e594b8e272110bccf6c70e00f27e0079))

## [2.3.0](https://github.com/lifinance/types/compare/v2.2.1...v2.3.0) (2023-03-06)


### Features

* move NOT_PROCESSABLE_REFUND_NEEDED to FAILED ([#138](https://github.com/lifinance/types/issues/138)) ([82a1a26](https://github.com/lifinance/types/commit/82a1a261792ad861873ec07631e1903f2ff25f01))


### Bug Fixes

* improve DAI token names ([9c7f35a](https://github.com/lifinance/types/commit/9c7f35ac39563faedffcacf55686b19e26d3c75d))
* replace outdated gnosis chain rpcs ([376d743](https://github.com/lifinance/types/commit/376d743bb6db24f55acebd1c1eadfd5daad426f0))

### [2.2.1](https://github.com/lifinance/types/compare/v2.2.0...v2.2.1) (2023-03-02)

## [2.2.0](https://github.com/lifinance/types/compare/v2.1.1...v2.2.0) (2023-03-02)


### Features

* add gas suggestion and status types, lifuel icon ([#137](https://github.com/lifinance/types/issues/137)) ([94ae5f2](https://github.com/lifinance/types/commit/94ae5f2a5358e08e2096dddfe79cbad23c94eaff))
* add protocol icons ([97cf747](https://github.com/lifinance/types/commit/97cf747d3cf8c4704e15dc23ecfd019cd0ed7bd2))
* deprecate the possibilities endpoint ([#136](https://github.com/lifinance/types/issues/136)) ([53fa193](https://github.com/lifinance/types/commit/53fa193334fc0f929325c3e8f9b3f2c07a52edb7))


### Bug Fixes

* rename gasUp to getGas ([b2dfda9](https://github.com/lifinance/types/commit/b2dfda984e923c74275c99498e6d5818b7447a91))
* typo ([62981c6](https://github.com/lifinance/types/commit/62981c60254cbe4342129fad88029e5870d30321))

### [2.1.1](https://github.com/lifinance/types/compare/v2.1.0...v2.1.1) (2023-02-17)


### Bug Fixes

* add CZKT default tokens ([df967ac](https://github.com/lifinance/types/commit/df967ac4fb3ee89a701d89950f50b438cc67b656))

## [2.1.0](https://github.com/lifinance/types/compare/v2.0.4...v2.1.0) (2023-02-17)


### Features

* add ConsenSys zkEVM Testnet ([ac5f315](https://github.com/lifinance/types/commit/ac5f31562db6f521e6b83cf73ee54e5b48f5680c))

### [2.0.4](https://github.com/lifinance/types/compare/v2.0.3...v2.0.4) (2023-02-16)


### Bug Fixes

* revert changes ([#134](https://github.com/lifinance/types/issues/134)) ([32a6a7c](https://github.com/lifinance/types/commit/32a6a7c973d2febdeef6c6ce621e1b9b37398357))

### [2.0.3](https://github.com/lifinance/types/compare/v2.0.1...v2.0.3) (2023-02-16)


### Bug Fixes

* remove allowDestCallFalg from /routes ([#133](https://github.com/lifinance/types/issues/133)) ([0524e79](https://github.com/lifinance/types/commit/0524e790b5813fef7dc438fa6ddfdf70480652cf))
* renamed trusted gas param ([#135](https://github.com/lifinance/types/issues/135)) ([98a811a](https://github.com/lifinance/types/commit/98a811a154928389f2f014fbb14a332428ca130c))

### [2.0.2](https://github.com/lifinance/types/compare/v2.0.1...v2.0.2) (2023-02-16)


### Bug Fixes

* remove allowDestCallFalg from /routes ([#133](https://github.com/lifinance/types/issues/133)) ([0524e79](https://github.com/lifinance/types/commit/0524e790b5813fef7dc438fa6ddfdf70480652cf))

### [2.0.1](https://github.com/lifinance/types/compare/v2.0.0...v2.0.1) (2023-02-15)


### Bug Fixes

* rename flag for max price impact ([#131](https://github.com/lifinance/types/issues/131)) ([f633d3a](https://github.com/lifinance/types/commit/f633d3a44ca30b631bca076715022df4ee59bedd))

## [2.0.0](https://github.com/lifinance/types/compare/v1.19.0...v2.0.0) (2023-02-13)


### Features

* add lif3swap dex on POL and BSC ([#120](https://github.com/lifinance/types/issues/120)) ([b213e28](https://github.com/lifinance/types/commit/b213e281ce777465180b11a0585ad71f98404df7))
* add opt allowDestCall flag to /routes,/quote ([#122](https://github.com/lifinance/types/issues/122)) ([a899bf2](https://github.com/lifinance/types/commit/a899bf2fee112de6fff002ee0c737f3325f71efa))
* add types for quests ([#116](https://github.com/lifinance/types/issues/116)) ([ce923d3](https://github.com/lifinance/types/commit/ce923d311ce3921c736ae75e3316fb66415b98b4))
* add wantInsurance flag to RoutesContext ([#126](https://github.com/lifinance/types/issues/126)) ([cfa6f76](https://github.com/lifinance/types/commit/cfa6f769756be18a821af1e4577c6f28c83db2d3))
* added flag for variable price impact ([#127](https://github.com/lifinance/types/issues/127)) ([7adf21b](https://github.com/lifinance/types/commit/7adf21baa809c388421b10dad51d18731829372e))
* added protocol step type + routes can only contain lifi steps ([#130](https://github.com/lifinance/types/issues/130)) ([cedfeec](https://github.com/lifinance/types/commit/cedfeec618b243700bc44e305e29057dceaefc38))
* insurance option in quoteRequest ([#128](https://github.com/lifinance/types/issues/128)) ([4a9a064](https://github.com/lifinance/types/commit/4a9a064c2c3d92f55d97b700669e2be491e7ab41))
* make properties of Interface GetStatusRequest optional ([f2be836](https://github.com/lifinance/types/commit/f2be8362c4cad7227dba9ff4d4d9d885b9de4bc5))
* trusted gas parameter for routes and quote request ([#129](https://github.com/lifinance/types/issues/129)) ([927adaa](https://github.com/lifinance/types/commit/927adaa83129a6422718d65a26f39ae0d4d90dfc))


### Bug Fixes

* rename XDAI token to DAI on most chains ([#125](https://github.com/lifinance/types/issues/125)) ([32a17b9](https://github.com/lifinance/types/commit/32a17b93cc9abd2b764bb03e9c7c1a06522bbf36))

## [1.24.0](https://github.com/lifinance/types/compare/v1.23.0...v1.24.0) (2023-02-09)


### Features

* insurance option in quoteRequest ([#128](https://github.com/lifinance/types/issues/128)) ([4a9a064](https://github.com/lifinance/types/commit/4a9a064c2c3d92f55d97b700669e2be491e7ab41))

## [1.23.0](https://github.com/lifinance/types/compare/v1.22.2...v1.23.0) (2023-02-08)


### Features

* add wantInsurance flag to RoutesContext ([#126](https://github.com/lifinance/types/issues/126)) ([cfa6f76](https://github.com/lifinance/types/commit/cfa6f769756be18a821af1e4577c6f28c83db2d3))

### [1.22.2](https://github.com/lifinance/types/compare/v1.22.1...v1.22.2) (2023-02-07)


### Bug Fixes

* rename XDAI token to DAI on most chains ([#125](https://github.com/lifinance/types/issues/125)) ([32a17b9](https://github.com/lifinance/types/commit/32a17b93cc9abd2b764bb03e9c7c1a06522bbf36))

### [1.22.1](https://github.com/lifinance/types/compare/v1.22.0...v1.22.1) (2023-02-06)

## [1.22.0](https://github.com/lifinance/types/compare/v1.21.0...v1.22.0) (2023-02-06)


### Features

* add opt allowDestCall flag to /routes,/quote ([#122](https://github.com/lifinance/types/issues/122)) ([a899bf2](https://github.com/lifinance/types/commit/a899bf2fee112de6fff002ee0c737f3325f71efa))
* make properties of Interface GetStatusRequest optional ([f2be836](https://github.com/lifinance/types/commit/f2be8362c4cad7227dba9ff4d4d9d885b9de4bc5))

## [1.21.0](https://github.com/lifinance/types/compare/v1.20.0...v1.21.0) (2023-01-26)


### Features

* add lif3swap dex on POL and BSC ([#120](https://github.com/lifinance/types/issues/120)) ([b213e28](https://github.com/lifinance/types/commit/b213e281ce777465180b11a0585ad71f98404df7))

## [1.20.0](https://github.com/lifinance/types/compare/v1.19.0...v1.20.0) (2022-12-21)


### Features

* add types for quests ([#116](https://github.com/lifinance/types/issues/116)) ([ce923d3](https://github.com/lifinance/types/commit/ce923d311ce3921c736ae75e3316fb66415b98b4))

## [1.19.0](https://github.com/lifinance/types/compare/v1.8.0...v1.19.0) (2022-12-09)


### Features

* add arbitrum goerli ([a6cc01d](https://github.com/lifinance/types/commit/a6cc01d7573fd39630d7cbbb60ff23dfd693f952))
* add execution gas info and substatus ([#115](https://github.com/lifinance/types/issues/115)) ([ac32647](https://github.com/lifinance/types/commit/ac326472ad25f28486ba0b901b747d0559707742))
* add gas info in tx info ([#111](https://github.com/lifinance/types/issues/111)) ([d56277d](https://github.com/lifinance/types/commit/d56277dd22ad19fded6e0aa2a7d5ee2c67861f19))
* add gnosis bridge logo ([#101](https://github.com/lifinance/types/issues/101)) ([47c322e](https://github.com/lifinance/types/commit/47c322e3c10a92a7c3bccd73461ae5a1da61e415))
* add Pangolin DEX on AVA ([#110](https://github.com/lifinance/types/issues/110)) ([6f85bf1](https://github.com/lifinance/types/commit/6f85bf19f7be34e9866840134d0bb18a11cef1ec))
* add solana tokens to coins ([#112](https://github.com/lifinance/types/issues/112)) ([c848cdc](https://github.com/lifinance/types/commit/c848cdc6ff8b9b247e19ad46f6ff40c082e034e9))
* add support for token symbols in /routes ([#107](https://github.com/lifinance/types/issues/107)) ([b149aa0](https://github.com/lifinance/types/commit/b149aa0f43b3a9e78beb7b2e536979bbb6766ade))
* **api:** include nativeToken in chains response ([#104](https://github.com/lifinance/types/issues/104)) ([caf6262](https://github.com/lifinance/types/commit/caf6262ca634e063d832f0495710cb5b54a8f3ae))
* extend interface with integrator fee methods ([#99](https://github.com/lifinance/types/issues/99)) ([75f107f](https://github.com/lifinance/types/commit/75f107fc06dfbb9312f9026a68676d499c2a188b))
* moved lifiApi class to the backend ([#106](https://github.com/lifinance/types/issues/106)) ([b416a9c](https://github.com/lifinance/types/commit/b416a9c716423465faa26ae7aca6f652ba5c9587))
* **omni:** add logo for omni bridge ([#105](https://github.com/lifinance/types/issues/105)) ([64ed097](https://github.com/lifinance/types/commit/64ed097fead9ccbcd6cd60dbf9df2ffdada6cec9))
* update multicall addresses ([c2f9c3c](https://github.com/lifinance/types/commit/c2f9c3c4156471ee791aa5730baae595d25fddcc))


### Bug Fixes

* a lifi step should always have includedSteps ([#118](https://github.com/lifinance/types/issues/118)) ([e0b662b](https://github.com/lifinance/types/commit/e0b662b240f7ce5f5a5de8fc533a339f31e1ef76))
* adjust Arbitrum One name ([#102](https://github.com/lifinance/types/issues/102)) ([530ba68](https://github.com/lifinance/types/commit/530ba68e415c2c6e279aa60749ffaf1cbd579ef1))
* align integrator withdrawal endpoint ([4de24fb](https://github.com/lifinance/types/commit/4de24fb25795d44053dfa27e09b5716fdf63ea57))
* **EVMOS:** fix name of native evmos coin ([#103](https://github.com/lifinance/types/issues/103)) ([60490c0](https://github.com/lifinance/types/commit/60490c000e3fea06eca415e1c53619ff46ba1208))
* export ExtendedChain ([73f3cc5](https://github.com/lifinance/types/commit/73f3cc5007973aad48cdb59b4f93542e8cc2541d))
* replaced nomad versions of tokens with multichain ([#100](https://github.com/lifinance/types/issues/100)) ([e5b2726](https://github.com/lifinance/types/commit/e5b2726e5cb66e56e8716dab667342b4642dc1ca))
* revert changes in /routes ([#109](https://github.com/lifinance/types/issues/109)) ([5fd4234](https://github.com/lifinance/types/commit/5fd4234ccab68ad8558180a3923d6e363eb5ce1d))
* update solana supported chains to include network information ([#117](https://github.com/lifinance/types/issues/117)) ([f3bb532](https://github.com/lifinance/types/commit/f3bb5329f4c034521170b05d64286b4fd2cd3a0c))

## [1.18.0](https://github.com/lifinance/types/compare/v1.17.1...v1.18.0) (2022-11-23)


### Features

* add execution gas info and substatus ([#115](https://github.com/lifinance/types/issues/115)) ([ac32647](https://github.com/lifinance/types/commit/ac326472ad25f28486ba0b901b747d0559707742))

### [1.17.1](https://github.com/lifinance/types/compare/v1.17.0...v1.17.1) (2022-11-22)

## [1.17.0](https://github.com/lifinance/types/compare/v1.16.0...v1.17.0) (2022-11-17)


### Features

* add solana tokens to coins ([#112](https://github.com/lifinance/types/issues/112)) ([c848cdc](https://github.com/lifinance/types/commit/c848cdc6ff8b9b247e19ad46f6ff40c082e034e9))

## [1.16.0](https://github.com/lifinance/types/compare/v1.15.0...v1.16.0) (2022-11-11)


### Features

* add gas info in tx info ([#111](https://github.com/lifinance/types/issues/111)) ([d56277d](https://github.com/lifinance/types/commit/d56277dd22ad19fded6e0aa2a7d5ee2c67861f19))

## [1.15.0](https://github.com/lifinance/types/compare/v1.14.1...v1.15.0) (2022-11-09)


### Features

* add Pangolin DEX on AVA ([#110](https://github.com/lifinance/types/issues/110)) ([6f85bf1](https://github.com/lifinance/types/commit/6f85bf19f7be34e9866840134d0bb18a11cef1ec))

### [1.14.1](https://github.com/lifinance/types/compare/v1.14.0...v1.14.1) (2022-11-09)


### Bug Fixes

* revert changes in /routes ([#109](https://github.com/lifinance/types/issues/109)) ([5fd4234](https://github.com/lifinance/types/commit/5fd4234ccab68ad8558180a3923d6e363eb5ce1d))

## [1.14.0](https://github.com/lifinance/types/compare/v1.13.0...v1.14.0) (2022-11-09)


### Features

* add support for token symbols in /routes ([#107](https://github.com/lifinance/types/issues/107)) ([b149aa0](https://github.com/lifinance/types/commit/b149aa0f43b3a9e78beb7b2e536979bbb6766ade))

## [1.13.0](https://github.com/lifinance/types/compare/v1.12.0...v1.13.0) (2022-11-09)


### Features

* moved lifiApi class to the backend ([#106](https://github.com/lifinance/types/issues/106)) ([b416a9c](https://github.com/lifinance/types/commit/b416a9c716423465faa26ae7aca6f652ba5c9587))

## [1.12.0](https://github.com/lifinance/types/compare/v1.11.1...v1.12.0) (2022-10-27)


### Features

* **omni:** add logo for omni bridge ([#105](https://github.com/lifinance/types/issues/105)) ([64ed097](https://github.com/lifinance/types/commit/64ed097fead9ccbcd6cd60dbf9df2ffdada6cec9))

### [1.11.1](https://github.com/lifinance/types/compare/v1.11.0...v1.11.1) (2022-10-25)


### Bug Fixes

* export ExtendedChain ([73f3cc5](https://github.com/lifinance/types/commit/73f3cc5007973aad48cdb59b4f93542e8cc2541d))

## [1.11.0](https://github.com/lifinance/types/compare/v1.10.1...v1.11.0) (2022-10-25)


### Features

* **api:** include nativeToken in chains response ([#104](https://github.com/lifinance/types/issues/104)) ([caf6262](https://github.com/lifinance/types/commit/caf6262ca634e063d832f0495710cb5b54a8f3ae))


### Bug Fixes

* **EVMOS:** fix name of native evmos coin ([#103](https://github.com/lifinance/types/issues/103)) ([60490c0](https://github.com/lifinance/types/commit/60490c000e3fea06eca415e1c53619ff46ba1208))

### [1.10.1](https://github.com/lifinance/types/compare/v1.10.0...v1.10.1) (2022-10-24)


### Bug Fixes

* adjust Arbitrum One name ([#102](https://github.com/lifinance/types/issues/102)) ([530ba68](https://github.com/lifinance/types/commit/530ba68e415c2c6e279aa60749ffaf1cbd579ef1))

## [1.10.0](https://github.com/lifinance/types/compare/v1.9.1...v1.10.0) (2022-10-21)


### Features

* add gnosis bridge logo ([#101](https://github.com/lifinance/types/issues/101)) ([47c322e](https://github.com/lifinance/types/commit/47c322e3c10a92a7c3bccd73461ae5a1da61e415))

## [1.8.0](https://github.com/lifinance/types/compare/v1.7.0...v1.8.0) (2022-09-30)


### Features

* add Swapr on Gnosis and OKCSwap on OKT ([#97](https://github.com/lifinance/types/issues/97)) ([9abab9b](https://github.com/lifinance/types/commit/9abab9bbe500355de07b61bf8cdb7100e868cf76))
* add Wagyu Dex on Velas ([#98](https://github.com/lifinance/types/issues/98)) ([d3201a2](https://github.com/lifinance/types/commit/d3201a2c8eaf4a385d79333c3b0ce4923ac58ead))

## [1.7.0](https://github.com/lifinance/types/compare/v1.6.0...v1.7.0) (2022-09-13)


### Features

* **api:** add bridgeExplorerLink ([#96](https://github.com/lifinance/types/issues/96)) ([9f37087](https://github.com/lifinance/types/commit/9f37087fe5815512104b3a78d00526188de2c341))
* **exchanges:** add soulswap on FTM ([#95](https://github.com/lifinance/types/issues/95)) ([3fdf438](https://github.com/lifinance/types/commit/3fdf438066af9f09ff89942613dde0876d638a7f))

## [1.6.0](https://github.com/lifinance/types/compare/v1.5.1...v1.6.0) (2022-09-02)


### Features

* add gasInformation to execution object ([#89](https://github.com/lifinance/types/issues/89)) ([a0e30e9](https://github.com/lifinance/types/commit/a0e30e96497b58d02b980efcff1578e8aeb424c3))
* add optimism goerli ([#94](https://github.com/lifinance/types/issues/94)) ([899089a](https://github.com/lifinance/types/commit/899089acd3572678614a898f958abcbde00d2bd9))

### [1.5.1](https://github.com/lifinance/types/compare/v1.5.0...v1.5.1) (2022-08-19)

## [1.5.0](https://github.com/lifinance/types/compare/v1.4.1...v1.5.0) (2022-08-10)


### Features

* **bridges:** rename AcrossV2 in Across ([#92](https://github.com/lifinance/types/issues/92)) ([5bd7e7a](https://github.com/lifinance/types/commit/5bd7e7ac045b2a93b0e6e7803c2ddfa087385a27))

### [1.4.1](https://github.com/lifinance/types/compare/v1.4.0...v1.4.1) (2022-08-09)


### Bug Fixes

* okx icon ([#91](https://github.com/lifinance/types/issues/91)) ([d356e19](https://github.com/lifinance/types/commit/d356e1983fb4fef604fd92e3bb87cf908d24fa8a))

## [1.4.0](https://github.com/lifinance/types/compare/v1.3.0...v1.4.0) (2022-08-08)


### Features

* add new svg chain icons ([#90](https://github.com/lifinance/types/issues/90)) ([34ffbdd](https://github.com/lifinance/types/commit/34ffbddeb31d4cf352fba5430ea71df74d793d96))
* add voltage exchange icon ([24cde33](https://github.com/lifinance/types/commit/24cde33e57a436c93c6a9da9265ad0c97b0b561e))

## [1.3.0](https://github.com/lifinance/types/compare/v1.2.1...v1.3.0) (2022-07-28)


### Features

* add fee parameter to quote and route requests ([#88](https://github.com/lifinance/types/issues/88)) ([cea2166](https://github.com/lifinance/types/commit/cea216696ee0c68c41baec8235937ab19ff6ac07))

### [1.2.1](https://github.com/lifinance/types/compare/v1.2.0...v1.2.1) (2022-07-21)


### Bug Fixes

* **coins:** remove duplicated ETH definition on AUR ([b264800](https://github.com/lifinance/types/commit/b26480088c3d5e5c4a1f442c9e15d251565416b8))

## [1.2.0](https://github.com/lifinance/types/compare/v1.1.1...v1.2.0) (2022-07-21)


### Features

* add custom step and contract call endpoints ([#85](https://github.com/lifinance/types/issues/85)) ([bd49fae](https://github.com/lifinance/types/commit/bd49faefc924d7a06818ab6cb3589db633c58e9c))

### [1.1.1](https://github.com/lifinance/types/compare/v1.1.0...v1.1.1) (2022-07-21)


### Bug Fixes

* remove .DS_Store files ([ccd0112](https://github.com/lifinance/types/commit/ccd01122f15f099e17eb3253a87c008f65c991ba))

## [1.1.0](https://github.com/lifinance/types/compare/v1.0.1...v1.1.0) (2022-07-14)


### Features

* **evmos:** add wrapped and native gas token on Evmos ([#86](https://github.com/lifinance/types/issues/86)) ([0f7eff8](https://github.com/lifinance/types/commit/0f7eff874e7dce1446bfb0b4dacb18b91cb9475f))


### Bug Fixes

* publishing script ([d5e85eb](https://github.com/lifinance/types/commit/d5e85ebfd4de7695082736049bbc0b76a4ed02a2))

### [1.0.1](https://github.com/lifinance/types/compare/v1.0.0...v1.0.1) (2022-07-12)


### Bug Fixes

* github package scope ([1c05268](https://github.com/lifinance/types/commit/1c05268218595bfc91b2440a10bb1c8a78f23f23))

## [1.0.0](https://github.com/lifinance/types/compare/v0.14.20...v1.0.0) (2022-07-12)


### ⚠ BREAKING CHANGES

* move to a new @lifi scope (#83)

### Features

* move to a new [@lifi](https://github.com/lifi) scope ([#83](https://github.com/lifinance/types/issues/83)) ([ba1a3c1](https://github.com/lifinance/types/commit/ba1a3c14eb54fbc5e3ff9070137891fa5d12a262))

### [0.14.20](https://github.com/lifinance/types/compare/v0.14.19...v0.14.20) (2022-07-12)


### Features

* add evmos on chain list ([#82](https://github.com/lifinance/types/issues/82)) ([c86e989](https://github.com/lifinance/types/commit/c86e9897e22c25173f9a7f7205beca7f220f9c45))

### [0.14.19](https://github.com/lifinance/types/compare/v0.14.18...v0.14.19) (2022-07-07)


### Bug Fixes

* **coin:** add coin keys again ([#81](https://github.com/lifinance/types/issues/81)) ([4fc2b9f](https://github.com/lifinance/types/commit/4fc2b9fdc24eb7f4800dfeb69dd13ef10f853f07))

### [0.14.18](https://github.com/lifinance/types/compare/v0.14.17...v0.14.18) (2022-07-06)


### Bug Fixes

* **coins:** update names and symbols or tokens ([#80](https://github.com/lifinance/types/issues/80)) ([6f773e5](https://github.com/lifinance/types/commit/6f773e5bef863d7dd2ed238ac6fb32779d340424))

### [0.14.17](https://github.com/lifinance/types/compare/v0.14.16...v0.14.17) (2022-07-06)


### Bug Fixes

* the native token on Gnosis is called XDAI, not DAI ([#79](https://github.com/lifinance/types/issues/79)) ([20e35d1](https://github.com/lifinance/types/commit/20e35d123b24726247999b43ec03da1152940d7a))

### [0.14.16](https://github.com/lifinance/types/compare/v0.14.14...v0.14.16) (2022-07-05)


### Features

* added ToolError ([#78](https://github.com/lifinance/types/issues/78)) ([e2960ba](https://github.com/lifinance/types/commit/e2960ba955afdc4e7464cba1c4ca0286b6fb5b55))
* **api:** make `getTools` async ([1457c33](https://github.com/lifinance/types/commit/1457c335578a0ef3bccfc4a76a42e016a9344237))

### [0.14.15](https://github.com/lifinance/types/compare/v0.14.12...v0.14.15) (2022-07-05)


### Features

* added substatus 'REFUND_IN_PROGRESS' ([#77](https://github.com/lifinance/types/issues/77)) ([56b0ef1](https://github.com/lifinance/types/commit/56b0ef172177c7a86fe290b0e507e5859ddec577))
* **api:** make `getTools` async ([1457c33](https://github.com/lifinance/types/commit/1457c335578a0ef3bccfc4a76a42e016a9344237))
* stargate logo ([#75](https://github.com/lifinance/types/issues/75)) ([710c9f2](https://github.com/lifinance/types/commit/710c9f2aff5b6f414c0c3ac64a38515aec0d8c66))

### [0.14.14](https://github.com/lifinance/types/compare/v0.14.13...v0.14.14) (2022-06-22)

### [0.14.13](https://github.com/lifinance/types/compare/v0.14.11...v0.14.13) (2022-06-22)


### Features

* added substatus 'REFUND_IN_PROGRESS' ([#77](https://github.com/lifinance/types/issues/77)) ([56b0ef1](https://github.com/lifinance/types/commit/56b0ef172177c7a86fe290b0e507e5859ddec577))
* stargate logo ([#75](https://github.com/lifinance/types/issues/75)) ([710c9f2](https://github.com/lifinance/types/commit/710c9f2aff5b6f414c0c3ac64a38515aec0d8c66))


### Bug Fixes

* rename _Order ([b627ac7](https://github.com/lifinance/types/commit/b627ac785dc6d31d3172d93369d8e1dada74bb25))

### [0.14.12](https://github.com/lifinance/types/compare/v0.14.11...v0.14.12) (2022-06-08)


### Bug Fixes

* rename _Order ([b627ac7](https://github.com/lifinance/types/commit/b627ac785dc6d31d3172d93369d8e1dada74bb25))

### [0.14.11](https://github.com/lifinance/types/compare/v0.14.9...v0.14.11) (2022-06-08)


### Features

* extend order type ([#73](https://github.com/lifinance/types/issues/73)) ([e49f64b](https://github.com/lifinance/types/commit/e49f64b7e10f130f155767f24ee59bf3ac243035))


### Bug Fixes

* removed substatus type RECEIVED_UNKNOWN_TOKEN ([#74](https://github.com/lifinance/types/issues/74)) ([41b49ed](https://github.com/lifinance/types/commit/41b49ede290e19c7f17d88563f1d7db954c173d6))
* removed unused NOT_AVAILABLE status ([#72](https://github.com/lifinance/types/issues/72)) ([3c570e2](https://github.com/lifinance/types/commit/3c570e2047a12f4c7b74ac920f7a1240c0ab91fc))

### [0.14.10](https://github.com/lifinance/types/compare/v0.14.9...v0.14.10) (2022-06-07)


### Features

* extend order type ([#73](https://github.com/lifinance/types/issues/73)) ([e49f64b](https://github.com/lifinance/types/commit/e49f64b7e10f130f155767f24ee59bf3ac243035))


### Bug Fixes

* removed unused NOT_AVAILABLE status ([#72](https://github.com/lifinance/types/issues/72)) ([3c570e2](https://github.com/lifinance/types/commit/3c570e2047a12f4c7b74ac920f7a1240c0ab91fc))

### [0.14.9](https://github.com/lifinance/types/compare/v0.14.8...v0.14.9) (2022-06-06)


### Features

* added substatus to status messages ([#71](https://github.com/lifinance/types/issues/71)) ([25982c8](https://github.com/lifinance/types/commit/25982c89bbc9fe705d211f9a5bde961b65f166d4))

### [0.14.8](https://github.com/lifinance/types/compare/v0.14.6...v0.14.8) (2022-06-02)


### Features

* added tags to Route ([#70](https://github.com/lifinance/types/issues/70)) ([1ce70b0](https://github.com/lifinance/types/commit/1ce70b0da3bcc338461d3e50b939e9d034c39fca))


### Bug Fixes

* add padding to okex logo ([36abfc4](https://github.com/lifinance/types/commit/36abfc45fe6299961dd152140e7d269ae3d6062c))
* add padding to okex logo ([1c26d55](https://github.com/lifinance/types/commit/1c26d553cb04f6977ef54c4bb6162685c8383ff8))
* update OKX name and icon ([#69](https://github.com/lifinance/types/issues/69)) ([1ae44c0](https://github.com/lifinance/types/commit/1ae44c086ee6a814efb93957af8821bcebd151d8))

### [0.14.7](https://github.com/lifinance/types/compare/v0.14.6...v0.14.7) (2022-06-02)


### Bug Fixes

* update OKX name and icon ([#69](https://github.com/lifinance/types/issues/69)) ([1ae44c0](https://github.com/lifinance/types/commit/1ae44c086ee6a814efb93957af8821bcebd151d8))

### [0.14.6](https://github.com/lifinance/types/compare/v0.14.5...v0.14.6) (2022-05-25)


### Bug Fixes

* update getTokens method in LifiAPI class ([#68](https://github.com/lifinance/types/issues/68)) ([90570b5](https://github.com/lifinance/types/commit/90570b56f1a5a2fe7e515da796957f9cd057c48c))

### [0.14.5](https://github.com/lifinance/types/compare/v0.14.3...v0.14.5) (2022-05-25)


### Features

* update testnets and multicall ([#65](https://github.com/lifinance/types/issues/65)) ([b5390a3](https://github.com/lifinance/types/commit/b5390a3ce3a39708ea9238da47907e224a5d257c))

### [0.14.4](https://github.com/lifinance/types/compare/v0.14.3...v0.14.4) (2022-05-25)


### Features

* update testnets and multicall ([#65](https://github.com/lifinance/types/issues/65)) ([b5390a3](https://github.com/lifinance/types/commit/b5390a3ce3a39708ea9238da47907e224a5d257c))

### [0.14.3](https://github.com/lifinance/types/compare/v0.14.2...v0.14.3) (2022-05-23)


### Bug Fixes

* re-added npm.README.md ([52ceace](https://github.com/lifinance/types/commit/52ceace0724f30140dcb07739e6203b8cfd978c2))

### [0.14.2](https://github.com/lifinance/types/compare/v0.14.1...v0.14.2) (2022-05-23)


### Bug Fixes

* **deprecation:** marked methods and constants as deprecated (LF-766) ([#62](https://github.com/lifinance/types/issues/62)) ([3ac61a3](https://github.com/lifinance/types/commit/3ac61a3226e11991201297514e54febc01926f9b))
* removed cbridge encryption support ([#66](https://github.com/lifinance/types/issues/66)) ([a79e6fa](https://github.com/lifinance/types/commit/a79e6fa57c02b7b3b01dfe44129553cf8b98928b))

### [0.14.1](https://github.com/lifinance/types/compare/v0.14.0...v0.14.1) (2022-05-20)


### Features

* new ordering possibilities ([#64](https://github.com/lifinance/types/issues/64)) ([ea2f336](https://github.com/lifinance/types/commit/ea2f3369c25049f5de0fe10abd11682b1e4f30ad))

## [0.14.0](https://github.com/lifinance/types/compare/v0.13.2...v0.14.0) (2022-05-13)


### ⚠ BREAKING CHANGES

* add request options type (#61)

### Features

* add request options type ([#61](https://github.com/lifinance/types/issues/61)) ([0345946](https://github.com/lifinance/types/commit/034594622047f189b622cc33cbe7d6fd1708bd95))

### [0.13.2](https://github.com/lifinance/types/compare/v0.13.1...v0.13.2) (2022-05-12)


### Features

* changes to support non EVM chains ([#59](https://github.com/lifinance/types/issues/59)) ([a8ae8a6](https://github.com/lifinance/types/commit/a8ae8a6add9e921e86b4566d9a1464478747b01e))


### Bug Fixes

* updated multicall contract to multicallv2 ([#60](https://github.com/lifinance/types/issues/60)) ([2cd2dc0](https://github.com/lifinance/types/commit/2cd2dc0aa1f2df5d0feed205c2501824ef972f9b))

### [0.13.1](https://github.com/lifinance/types/compare/v0.13.0...v0.13.1) (2022-05-09)


### Features

* supporting types for LF-770 ([#57](https://github.com/lifinance/types/issues/57)) ([4b36e61](https://github.com/lifinance/types/commit/4b36e61db70f137623f761a9047fa2301cb5f736))
* supporting types for portal bridge ([#58](https://github.com/lifinance/types/issues/58)) ([0b813e3](https://github.com/lifinance/types/commit/0b813e3846c1b32c418e4c01cf3f8577aa8baf2b))

## [0.13.0](https://github.com/lifinance/types/compare/v0.12.1...v0.13.0) (2022-05-06)


### ⚠ BREAKING CHANGES

* add error object to process (#56)

### Features

* add error object to process ([#56](https://github.com/lifinance/types/issues/56)) ([cf7cea6](https://github.com/lifinance/types/commit/cf7cea6a062b85d202f9b20098b6519958811ebb))

### [0.12.1](https://github.com/lifinance/types/compare/v0.12.0...v0.12.1) (2022-05-05)

## [0.12.0](https://github.com/lifinance/types/compare/v0.11.9...v0.12.0) (2022-05-05)


### ⚠ BREAKING CHANGES

* add process types (#55)

### Features

* add process types ([#55](https://github.com/lifinance/types/issues/55)) ([9c52305](https://github.com/lifinance/types/commit/9c5230546c4d57eae62b7ef0e368657fa43f169d))

### [0.11.9](https://github.com/lifinance/types/compare/v0.11.8...v0.11.9) (2022-05-04)


### Features

* **api:** add getTokens endpoint ([#54](https://github.com/lifinance/types/issues/54)) ([0f4895b](https://github.com/lifinance/types/commit/0f4895b9800163df926a86f08d7a9848731dbb20))

### [0.11.8](https://github.com/lifinance/types/compare/v0.11.7...v0.11.8) (2022-05-03)


### Features

* added required types for LF-672 ([#48](https://github.com/lifinance/types/issues/48)) ([9ff0c74](https://github.com/lifinance/types/commit/9ff0c74b0b1556448ab063d29879120ea5a1a8f9))
* added supporting types for LF-608 ([#53](https://github.com/lifinance/types/issues/53)) ([48454c5](https://github.com/lifinance/types/commit/48454c53bdac399a12ae2190931cdc9bffc1dc31))

### [0.11.7](https://github.com/lifinance/types/compare/v0.11.6...v0.11.7) (2022-04-26)


### Features

* add wrapped gas for ARBT ([#50](https://github.com/lifinance/types/issues/50)) ([2c2d5f8](https://github.com/lifinance/types/commit/2c2d5f848aeb30d2f817bb10bc7ba51a45267e40))
* update CHANGELOG.md ([6b5323b](https://github.com/lifinance/types/commit/6b5323ba4c45623cca9ff72374d0e442848fe4a6))
* update CHANGELOG.md ([b44c835](https://github.com/lifinance/types/commit/b44c83526831917e0e3a99b4b9a3f80787fa4608))

### [0.11.6](https://github.com/lifinance/types/compare/v0.11.5...v0.11.6) (2022-04-14)


### Features

* add JSwap on OKEX chain ([#43](https://github.com/lifinance/types/issues/43)) ([3400375](https://github.com/lifinance/types/commit/3400375f8bd6eabe3b792083569db78b40b0b6a9))

### [0.11.5](https://github.com/lifinance/types/compare/v0.11.4...v0.11.5) (2022-04-13)


### Features

* add optimism multicall ([#46](https://github.com/lifinance/types/issues/46)) ([0d0bb02](https://github.com/lifinance/types/commit/0d0bb024fb49c3be1863a980112ac1b0e625929c))

### [0.11.4](https://github.com/lifinance/types/compare/v0.11.1...v0.11.4) (2022-04-07)


### Features

* add multicall address to Chain type ([#45](https://github.com/lifinance/types/issues/45)) ([cfe5dcc](https://github.com/lifinance/types/commit/cfe5dcca9bef03b54f0bd716b189686505d16bcf))


### Bug Fixes

* fix sushiswap token lists ([#44](https://github.com/lifinance/types/issues/44)) ([03fd5a1](https://github.com/lifinance/types/commit/03fd5a1d9365abe1450c827656cbc30a9e372289))

### [0.11.2](https://github.com/lifinance/types/compare/v0.11.1...v0.11.2) (2022-04-07)


### Bug Fixes

* fix sushiswap token lists ([#44](https://github.com/lifinance/types/issues/44)) ([03fd5a1](https://github.com/lifinance/types/commit/03fd5a1d9365abe1450c827656cbc30a9e372289))


### [0.11.1](https://github.com/lifinance/types/compare/v0.11.0...v0.11.1) (2022-04-04)


### Bug Fixes

* export PossibilityTopic ([25c8150](https://github.com/lifinance/types/commit/25c815097fe03e6f25335b6492079241295c2910))

## [0.11.0](https://github.com/lifinance/types/compare/v0.10.15...v0.11.0) (2022-04-04)


### ⚠ BREAKING CHANGES

* add query option to possibilities (#42)

### Features

* add Aurora chain to types ([#41](https://github.com/lifinance/types/issues/41)) ([c176bb2](https://github.com/lifinance/types/commit/c176bb2547444130d6983bc3219961a5c196261e))
* add query option to possibilities ([#42](https://github.com/lifinance/types/issues/42)) ([319f85c](https://github.com/lifinance/types/commit/319f85c1535201e85b5e20ca9b58e4f7c84b283b))

### [0.10.15](https://github.com/lifinance/types/compare/v0.10.14...v0.10.15) (2022-03-31)


### Features

* remove horizon bridge ([#40](https://github.com/lifinance/types/issues/40)) ([34d15d2](https://github.com/lifinance/types/commit/34d15d250ad291be05a5e4c9c0c0b76d27ff89f3))


### Bug Fixes

* fix decimals of WETH on Optimism ([#39](https://github.com/lifinance/types/issues/39)) ([5c4e370](https://github.com/lifinance/types/commit/5c4e3700f7a26d0d31bcf2c0111a785b07cf49f7))
* update CHANGELOG.md ([eca4639](https://github.com/lifinance/types/commit/eca46390b4f55fd09e2c8d9837cc68de87f10a47))

### [0.10.14](https://github.com/lifinance/types/compare/v0.10.13...v0.10.14) (2022-03-22)


### Features

* extend StatusResponse to include gasPrice and gasUsed ([8eddc63](https://github.com/lifinance/types/commit/8eddc6342bfb3faafe7e160fd45bd4552e32ba40))

### [0.10.13](https://github.com/lifinance/types/compare/v0.10.12...v0.10.13) (2022-03-17)


### Bug Fixes

* add missing beamswap icon ([#36](https://github.com/lifinance/types/issues/36)) ([5df4012](https://github.com/lifinance/types/commit/5df40128add17ba541e1056e9f47d28ad7643e3b))
* update celo token address ([#37](https://github.com/lifinance/types/issues/37)) ([32932e7](https://github.com/lifinance/types/commit/32932e7b7ad9e9b793207f6b8099ed63f0e8608c))

### [0.10.12](https://github.com/lifinance/types/compare/v0.10.11...v0.10.12) (2022-03-15)


### Features

* add toToken to Execution ([#34](https://github.com/lifinance/types/issues/34)) ([0b73108](https://github.com/lifinance/types/commit/0b73108607710deeebf333bffc2dfebf7e7f8383))

### [0.10.11](https://github.com/lifinance/types/compare/v0.10.10...v0.10.11) (2022-03-09)


### Features

* **GetStatusRequest:** make bridge parameter optional ([71e928f](https://github.com/lifinance/types/commit/71e928fa1a540b687ea89d29a28dfe1010719381))

### [0.10.10](https://github.com/lifinance/types/compare/v0.10.9...v0.10.10) (2022-03-09)


### Bug Fixes

* update moonriver default RPC ([#33](https://github.com/lifinance/types/issues/33)) ([df7d80e](https://github.com/lifinance/types/commit/df7d80eb714fc355ec5eed6c023f12e7f075bb30))

### [0.10.9](https://github.com/lifinance/types/compare/v0.10.8...v0.10.9) (2022-03-09)


### Features

* add usd value of fromAmount and toAmount to Estimate ([e69fd3c](https://github.com/lifinance/types/commit/e69fd3c3790f571fed01aff869c8d0d03db6726c))
* **api:** add chains endpoint ([#31](https://github.com/lifinance/types/issues/31)) ([d1ba120](https://github.com/lifinance/types/commit/d1ba12077ed24339484e2f22d09238200c887a95))
* **api:** add connections endpoint ([#32](https://github.com/lifinance/types/issues/32)) ([1bc650c](https://github.com/lifinance/types/commit/1bc650c09819a89aac956d25e8ec57df918c6b6e))


### Bug Fixes

* fix broken changelog ([4daa86a](https://github.com/lifinance/types/commit/4daa86a398ef2e5a012ca771059dbdf56725289c))

### [0.10.8](https://github.com/lifinance/types/compare/v0.10.7...v0.10.8) (2022-02-24)


### Features

* add SpiritSwap as an Exchange ([#29](https://github.com/lifinance/types/issues/29)) ([683422f](https://github.com/lifinance/types/commit/683422f6cb79804fcbfb09d4ef231f137f9e674e))

### [0.10.7](https://github.com/lifinance/types/compare/v0.10.6...v0.10.7) (2022-02-24)


### Bug Fixes

* **Hyphen:** fix logo URL ([3399a58](https://github.com/lifinance/types/commit/3399a58ee3a1fdc61fe18995849db8bdfc433268))

### [0.10.6](https://github.com/lifinance/types/compare/v0.10.5...v0.10.6) (2022-02-24)


### Features

* add more bridge definitions ([#26](https://github.com/lifinance/types/issues/26)) ([81dde1e](https://github.com/lifinance/types/commit/81dde1ecc41763f999e896bbd380245812ed14bf))

### [0.10.5](https://github.com/lifinance/types/compare/v0.10.4...v0.10.5) (2022-02-22)


### Bug Fixes

* remove connections endpoint ([#28](https://github.com/lifinance/types/issues/28)) ([7fa83f1](https://github.com/lifinance/types/commit/7fa83f1cbbabe456021e8a551148be4eb9a58a46))

### [0.10.4](https://github.com/lifinance/types/compare/v0.10.3...v0.10.4) (2022-02-22)


### Bug Fixes

* **MATIC:** fix token address of matic on bsc ([#27](https://github.com/lifinance/types/issues/27)) ([7641432](https://github.com/lifinance/types/commit/7641432bc43e07b8be95f2f385362a93a5165609))

### [0.10.3](https://github.com/lifinance/types/compare/v0.10.2...v0.10.3) (2022-02-14)


### Features

* **LifiAPI:** add getConnections endpoint ([#24](https://github.com/lifinance/types/issues/24)) ([0e6506b](https://github.com/lifinance/types/commit/0e6506bbfa0ce4f65ee3ebb1635e6b6a49d7d26d))

### [0.10.2](https://github.com/lifinance/types/compare/v0.10.1...v0.10.2) (2022-02-11)


### Bug Fixes

* some types for new chains ([57d33cb](https://github.com/lifinance/types/commit/57d33cb9bf169dd9434c37b4673c435fc054ac19))

### [0.10.1](https://github.com/lifinance/types/compare/v0.10.0...v0.10.1) (2022-02-08)


### Features

* add new chains and exchanges ([#19](https://github.com/lifinance/types/issues/19)) ([a898b58](https://github.com/lifinance/types/commit/a898b58c24fe4a998cd92e4ee01320d01cc6a358))

## [0.10.0](https://github.com/lifinance/types/compare/v0.9.8...v0.10.0) (2022-02-07)


### ⚠ BREAKING CHANGES

* **Estimate:** add executionDuration (#23)

### Features

* **Estimate:** add executionDuration ([#23](https://github.com/lifinance/types/issues/23)) ([fd08887](https://github.com/lifinance/types/commit/fd08887b96af2a6be6f6a3743e2f9392d54d0098))


### Bug Fixes

* remove old xDAI rpc ([9b57f35](https://github.com/lifinance/types/commit/9b57f35ad55aac920eedcc31e3a900cf625e857f))

### [0.9.8](https://github.com/lifinance/types/compare/v0.9.7...v0.9.8) (2022-01-28)


### Bug Fixes

* make new TransactionInfo parameters optional ([577f97f](https://github.com/lifinance/types/commit/577f97faadd2b93b69fefc7336ec2e3ba4dca732))

### [0.9.7](https://github.com/lifinance/types/compare/v0.9.6...v0.9.7) (2022-01-28)


### Features

* update tool names and add dodo ([#22](https://github.com/lifinance/types/issues/22)) ([f3fb9e3](https://github.com/lifinance/types/commit/f3fb9e396a5ab117bd4f042c6adba1c977ae411e))

### [0.9.6](https://github.com/lifinance/types/compare/v0.9.5...v0.9.6) (2022-01-28)


### Features

* extend status response type ([#21](https://github.com/lifinance/types/issues/21)) ([8b72734](https://github.com/lifinance/types/commit/8b727349c9a05e5c1bddbd0cd32cb074049d4cee))


### Bug Fixes

* **chains:** add new Gnosis chain default rpc ([1db5287](https://github.com/lifinance/types/commit/1db52879f094d4dc7d23164db70b988ab77652d9))

### [0.9.5](https://github.com/lifinance/types/compare/v0.9.4...v0.9.5) (2022-01-26)


### Features

* add  status endpoint ([#20](https://github.com/lifinance/types/issues/20)) ([7c22d40](https://github.com/lifinance/types/commit/7c22d4015bfade43e51cde3ec0604d0cd2e408cd))
* **Process:** add htmlErrorMessage field ([#18](https://github.com/lifinance/types/issues/18)) ([580964d](https://github.com/lifinance/types/commit/580964d462d62f8dfb9cd2f1b61247444d6ab836))
* rename xDai to Gnosis ([#16](https://github.com/lifinance/types/issues/16)) ([ed1db72](https://github.com/lifinance/types/commit/ed1db72a31b9e8b85f14f366d09c564b4b16e233))

### [0.9.4](https://github.com/lifinance/types/compare/v0.9.3...v0.9.4) (2022-01-11)


### Bug Fixes

* **scripts:** make install script OS agnostic ([b829a48](https://github.com/lifinance/types/commit/b829a48c4baebf1fc8b32ad62d9c56f0978a8afc))

### [0.9.3](https://github.com/lifinance/types/compare/v0.9.2...v0.9.3) (2022-01-05)


### Features

* **status:** add cancelled status for executions ([04b7a7e](https://github.com/lifinance/types/commit/04b7a7e0403339ebd61bc2bc663bcbcfc84b1cb2))


### Bug Fixes

* **rpc:** update default rpcs ([820b762](https://github.com/lifinance/types/commit/820b762e3e6725bfcb0c3c5775debe4206efe9e7))

### [0.9.2](https://github.com/lifinance/types/compare/v0.8.2...v0.9.2) (2022-01-04)


### Features

* **TokenAmount:** add blockNumbers to TokenAmounts ([#14](https://github.com/lifinance/types/issues/14)) ([703b8d1](https://github.com/lifinance/types/commit/703b8d1b7eeb24db1b082d454268a0c51df428a6))

### [0.8.2](https://github.com/lifinance/types/compare/v0.8.1...v0.8.2) (2021-12-30)


### Features

* **bridges:** add bridges definitions ([b3a0816](https://github.com/lifinance/types/commit/b3a081600ef04ae74c0528193ba9b2b43fb802d3))
* **chains:** add chain icons ([a7034a3](https://github.com/lifinance/types/commit/a7034a3af87806ec6343945b1f3bbf278c45358c))
* **exchanges:** add logos and aggregators ([f5cf9fa](https://github.com/lifinance/types/commit/f5cf9fae0826672243bce3afdcffa175178ce08d))
* **icons:** add icon resources for chains, exchanges, bridges ([#13](https://github.com/lifinance/types/issues/13)) ([2e4331a](https://github.com/lifinance/types/commit/2e4331ab078de251eb86254937efe9f879c960c2))

### [0.8.1](https://github.com/lifinance/types/compare/v0.8.0...v0.8.1) (2021-12-21)

## [0.8.0](https://github.com/lifinance/types/compare/v0.7.0...v0.8.0) (2021-12-15)

## [0.7.0](https://github.com/lifinance/types/compare/v0.6.8...v0.7.0) (2021-12-09)


### Features

* **Status:** add CHAIN_SWITCH_REQUIRED status ([#9](https://github.com/lifinance/types/issues/9)) ([8dc03d5](https://github.com/lifinance/types/commit/8dc03d5a7fdd3a5199d17b24df82c559189aec65))
* **Token:** refactor token type ([#8](https://github.com/lifinance/types/issues/8)) ([ce444ce](https://github.com/lifinance/types/commit/ce444ce63cb83235c4563b93fca1914ff9d5e471))

### [0.6.8](https://github.com/lifinance/types/compare/v0.6.7...v0.6.8) (2021-12-06)

### [0.6.7](https://github.com/lifinance/types/compare/v0.6.6...v0.6.7) (2021-12-03)

### [0.6.6](https://github.com/lifinance/types/compare/v0.6.5...v0.6.6) (2021-12-03)

### [0.6.5](https://github.com/lifinance/types/compare/v0.6.4...v0.6.5) (2021-12-01)

### [0.6.4](https://github.com/lifinance/types/compare/v0.6.3...v0.6.4) (2021-11-25)

### [0.6.3](https://github.com/lifinance/types/compare/v0.6.2...v0.6.3) (2021-11-24)

### [0.6.2](https://github.com/lifinance/types/compare/v0.6.1...v0.6.2) (2021-11-22)

### [0.6.1](https://github.com/lifinance/types/compare/v0.5.2...v0.6.1) (2021-11-17)

## [0.6.0](https://github.com/lifinance/types/compare/v0.5.1...v0.6.0) (2021-11-16)

### [0.5.2](https://github.com/lifinance/types/compare/v0.6.0...v0.5.2) (2021-11-16)

## [0.6.0](https://github.com/lifinance/types/compare/v0.5.1...v0.6.0) (2021-11-16)

### [0.5.1](https://github.com/lifinance/types/compare/v0.5.0...v0.5.1) (2021-11-15)

## [0.5.0](https://github.com/lifinance/types/compare/v0.4.5...v0.5.0) (2021-11-15)

### [0.4.5](https://github.com/lifinance/types/compare/v0.4.4...v0.4.5) (2021-11-15)


### Features

* **config:** added watch script ([4e27e29](https://github.com/lifinance/types/commit/4e27e29a67e98e7f5a0f201355ab9118d94f4220))

### [0.4.4](https://github.com/lifinance/types/compare/v0.4.3...v0.4.4) (2021-11-15)

### [0.4.3](https://github.com/lifinance/types/compare/v0.4.2...v0.4.3) (2021-11-11)

### [0.4.2](https://github.com/lifinance/types/compare/v0.4.1...v0.4.2) (2021-11-09)


### Features

* **step, exchanges:** fixed linting ([3b74ccb](https://github.com/lifinance/types/commit/3b74ccba02ab7fb3d38ee0442cd8888d6e91d486))

### [0.4.1](https://github.com/lifinance/types/compare/v0.4.0...v0.4.1) (2021-11-09)


### Features

* **step, exchanges:** fixed linting ([9c76876](https://github.com/lifinance/types/commit/9c76876235508f231124014fdebfb7d381f754b0))

## [0.4.0](https://github.com/lifinance/types/compare/v0.3.0...v0.4.0) (2021-11-09)


### Features

* **app:** synced types with lifi-backend ([6d31482](https://github.com/lifinance/types/commit/6d314826e310f5bf03d9b41598fe02c69402e2c1))
* **step, exchanges:** fixed linting ([ceef8f6](https://github.com/lifinance/types/commit/ceef8f6de6f8264adb397c0bf0b0a63585343eb0))

## [0.3.0](https://github.com/lifinance/types/compare/v0.2.0...v0.3.0) (2021-11-08)


### Features

* **step:** added resume status ([71bff07](https://github.com/lifinance/types/commit/71bff07dd92c00a0aa5df5e5c422e511af658c5c))

## [0.2.0](https://github.com/lifinance/types/compare/v0.1.1...v0.2.0) (2021-11-04)

### [0.1.1](https://github.com/lifinance/types/compare/v0.1.0...v0.1.1) (2021-10-28)


### Features

* **types:** updated ([df0733c](https://github.com/lifinance/types/commit/df0733c790d79e9280e166580456673bed59dddb))

## [0.1.0](https://github.com/lifinance/types/compare/v0.0.9...v0.1.0) (2021-10-28)


### Features

* **package:** updated ([d95830c](https://github.com/lifinance/types/commit/d95830c059eb36defa49b5fb7aacbd7035188f97))

### [0.0.8](https://github.com/lifinance/types/compare/v0.0.7...v0.0.8) (2021-10-25)


### Features

* **readme:** updated ([2fd464a](https://github.com/lifinance/types/commit/2fd464a883773ca15f1747b2a24c9d32d9f1cee4))

### [0.0.7](https://github.com/lifinance/types/compare/v0.0.6...v0.0.7) (2021-10-25)


### Features

* **version:** updated ([fb72157](https://github.com/lifinance/types/commit/fb721577cb9e95acfc9f0c07cadb9be22c73803e))


### Bug Fixes

* **configs:** fixed ([74819c1](https://github.com/lifinance/types/commit/74819c1ba4e367466afff49f977e90cb6a5dc8d3))

### [0.0.6](https://github.com/lifinance/types/compare/v0.0.5...v0.0.6) (2021-10-25)


### Bug Fixes

* **configs:** fixed ([6cb6830](https://github.com/lifinance/types/commit/6cb68304640a98fbec34bcee8687d3dd70dde498))
