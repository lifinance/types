import type { BridgeDefinition } from './bridges.js'
import type { Chain, ChainId, ChainKey, ChainType } from './chains/index.js'
import type { ExchangeDefinition } from './exchanges.js'
import type {
  Action,
  DestinationAction,
  DestinationActionKind,
  FeeCost,
  LiFiStep,
  SignedLiFiStep,
  StepToolDetails,
} from './step.js'
import type {
  BaseToken,
  Token,
  TokenExtended,
  TokenTag,
} from './tokens/index.js'
import type { RouteSlippageCommitment, SlippageScope } from './routeSlippage.js'
import type {
  Address,
  Hash,
  Hex,
  TypedDataDomain,
  TypedDataParameter,
} from './typed-data.js'

export enum SVMPriorityFeeLevel {
  NORMAL = 'NORMAL',
  FAST = 'FAST',
  ULTRA = 'ULTRA',
}

/**
 * Used as a bigint replacement for TransactionRequest because bigint is not serializable
 */
export type BigIntish = string

/**
 * Pagination options for the API
 */
export interface PaginationQuery {
  limit?: number
  next?: string
  previous?: string
}

/**
 * API response for paginated requests
 */
export interface PaginatedResponse<T> {
  hasNext?: boolean
  hasPrevious?: boolean
  next?: string
  previous?: string
  total?: number
  data: T[]
}

export type TransactionRequest = {
  to?: string
  from?: string
  nonce?: number

  gasLimit?: BigIntish
  gasPrice?: BigIntish

  data?: string
  value?: BigIntish
  chainId?: number

  type?: number
  accessList?: { address: string; storageKeys: string[] }[]

  maxPriorityFeePerGas?: BigIntish
  maxFeePerGas?: BigIntish

  // oxlint-disable-next-line typescript/no-explicit-any -- public API type; narrowing it is a breaking change
  customData?: Record<string, any>
  ccipReadEnabled?: boolean

  /** Solana transaction version actually built. May be lower than the
   * requested maximum. Present on Solana transaction responses. */
  svmTransactionVersion?: 0 | 1
}

/**
 * Timing options
 */
export interface TimingStrategyMinWaitTime {
  strategy: 'minWaitTime'
  minWaitTimeMs: number
  startingExpectedResults: number
  reduceEveryMs: number
}

export type TimingStrategyMinWaitTimeString =
  `minWaitTime-${number}-${number}-${number}`

export type TimingStrategy = TimingStrategyMinWaitTime
export type TimingStrategyString = TimingStrategyMinWaitTimeString

export interface Timing {
  swapStepTimingStrategies?: TimingStrategy[]
  routeTimingStrategies?: TimingStrategy[]
}

export interface TimingStrings {
  swapStepTimingStrategies?: TimingStrategyString[]
  routeTimingStrategies?: TimingStrategyString[]
}

/**
 * RECOMMENDED and SAFEST are deprecated as of 28.06.24
 * https://lifi.atlassian.net/browse/LF-8826
 */
export const Orders = ['RECOMMENDED', 'FASTEST', 'CHEAPEST', 'SAFEST'] as const
export type Order = (typeof Orders)[number]

export interface RoutesRequest {
  fromChainId: number
  fromAmount: string

  fromTokenAddress: string
  fromAddress?: string

  toChainId: number
  toTokenAddress: string
  toAddress?: string

  options?: RouteOptions
  fromAmountForGas?: string
}

export interface RouteOptionsBase {
  /** 0.03 = take 3% integrator fee (requires verified integrator to be set) */
  fee?: number

  /** Hide routes with price impact greater than or equal to this value */
  maxPriceImpact?: number

  /** (default: CHEAPEST) 'FASTEST' | 'CHEAPEST' */
  order?: Order

  /** (default: 0.03) Expressed as decimal proportion, 0.03 represents 3%.
   * With `slippageScope: 'route'` this is the total budget `S` for the whole
   * route instead (explicit value in `[0, 1)` required; no default applies). */
  slippage?: number

  /** Scope of `slippage`. Omitted and `'step'` are identical (per-step
   * slippage, today's behaviour). `'route'` opts into route-wide protection:
   * the response carries a {@link RouteSlippageCommitment} and unsupported
   * paths are rejected instead of downgraded. @default 'step' */
  slippageScope?: SlippageScope

  /** (default: false) Whether chain switches should be allowed in the routes */
  allowSwitchChain?: boolean

  /** (default: true) destination calls are enabled by default */
  allowDestinationCall?: boolean

  /** Bridges that should or should not be taken into consideration for the possibilities */
  bridges?: AllowDenyPrefer

  /** Exchanges that should or should not be taken into consideration for the possibilities */
  exchanges?: AllowDenyPrefer

  /** Protocols that should or should not be taken into consideration for the possibilities */
  protocols?: AllowDenyPrefer

  /** Pools that should not be taken into consideration for the possibilities.
   *  Only supported by the `fly` exchange — see {@link PoolDeny}. */
  pools?: PoolDeny

  /** Liquidity venues each swap leg may execute against, per side.
   *  Only supported by the `fly` exchange — see {@link LiquiditySources}. */
  liquiditySources?: LiquiditySources

  /** Timing strategies for the routes */
  timing?: Timing

  /** Whether to include routes that require a transaction or a message, or both
   * @default 'transaction' */
  executionType?: ExecutionType

  /** Opt the request into gasless execution. The returned steps carry signable
   * typed data instead of a `transactionRequest`, and a relay fee is deducted
   * from the input amount as a `feeCosts` entry named `LIFI Gasless Relay Fee`.
   * @default false */
  gasless?: boolean
}

/**
 * A single entry in the `distributionFees` request parameter.
 *
 * `distributionFees` lets a verified integrator carve additional on-chain
 * recipients out of their integrator-fee pool, in parallel with the
 * optional `intermediary` carve. Each entry produces an extra fee transfer
 * to `receiver` proportional to `percentage` of the source amount, executed
 * via the LI.FI FeeForwarder contract. Partner-provided receivers are
 * sanction-screened at quote time (warn-log on failure, see backend logs).
 *
 * Constraints (enforced server-side, subject to change without a types
 * major bump — read the current values from the API error responses if
 * you need them programmatically):
 * - `percentage` is a decimal proportion ( `0.001` = 0.1% ), exclusive of 0
 *   and bounded by a per-request cap. The aggregate fee (integrator `fee`
 *   plus all `distributionFees[].percentage`) is also capped by the
 *   backend; exceeding either limit yields a `ValidationError`.
 * - At most ~10 entries per request.
 * - `receiver` must be a non-zero EVM address (`0x` followed by 40 hex
 *   characters). Non-EVM receivers are not yet supported.
 *
 * Only meaningful when `integrator` is set and has an active fee agreement.
 */
export interface DistributionFee {
  /** Fraction of the swap input taken as a distribution fee (e.g. `0.001` = 0.1%). */
  percentage: number
  /** On-chain EVM recipient address; must be a non-zero `0x`-prefixed hex address. */
  receiver: string
}

export interface RouteOptions extends RouteOptionsBase {
  /** Should contain the identifier of the integrator. Usually, it's dApp/company name. */
  integrator?: string

  /** Optional intermediary identifier for multi-party fee splitting.
   *  Requires a registered integrator with a `fee` and a configured intermediary share on the backend. */
  intermediary?: string

  /**
   * Partner-provided fee distribution recipients. Each entry adds an
   * independent on-chain transfer to `receiver` in proportion to
   * `percentage` of the swap input, in parallel with the integrator and
   * (optional) intermediary carves. Requires a verified `integrator` with
   * an active fee agreement.
   * @see {@link DistributionFee} for per-entry constraints.
   */
  distributionFees?: DistributionFee[]

  /**
   * Disable the backend integrator fee for this request.
   *
   * Permissioned: honoured only for allowlisted integrations (authenticated via
   * their API key). Non-allowlisted callers that set it are ignored and charged
   * normally. Attribution and integrator-specific config still resolve from
   * `integrator` — only the fee is suppressed.
   */
  disableFees?: boolean

  /** Integrators can set a wallet address as a referrer to track them */
  referrer?: string

  /**
   * Recipient of source-chain bridge principal refunds, independent of the
   * funding sender and successful recipient. Must be valid on the source chain.
   * When supplied, bridges and quote variants that cannot honor it are excluded
   * or rejected rather than falling back to the sender. Does not redirect
   * destination swap/call recovery. Omission preserves the bridge's default.
   */
  refundAddress?: string

  /** SVM specific option, without it implicit source swaps routes are discarded */
  jitoBundle?: boolean

  /** SVM specific option, wallet to sponsor tx costs */
  svmSponsor?: string

  /** SVM specific option, priority fee level */
  svmPriorityFeeLevel?: SVMPriorityFeeLevel

  /** Maximum Solana transaction version the client can sign. Defaults to 0.
   * Set to 1 to allow V1 where enabled; the API may still return v0.
   * Jito requests always use v0, including single-transaction responses.
   * Read transactionRequest.svmTransactionVersion
   * for the version actually built. */
  svmMaxSupportedTransactionVersion?: 0 | 1

  /** SVM specific option, number of account locks (0-10) to keep free under
   * Solana's 64-account limit, for accounts the caller adds when wrapping the
   * returned transaction (e.g. a smart wallet executing it via CPI).
   * Served on V1 transactions only: requires svmMaxSupportedTransactionVersion
   * set to 1, and a request that can only be built as v0 is rejected.
   * Routes that only fit by dropping LI.FI fee collection or tracking are
   * excluded. Send the same value on routes and stepTransaction.
   * @default 0 */
  svmReserveAccounts?: number

  /** Mayan specific option to bridge from non-EVM chain to Hyperliquid */
  mayanNonEvmPermitSignature?: boolean

  /** Preset configuration for stablecoin routing optimization.
   * When provided, this preset will override other route options with optimized settings */
  preset?: string

  /** Opt into amount-flexible routing where the underlying tool supports it.
   * Instead of a fixed minimum output, an amount-flexible route carries a signed
   * rate floor, a minimum deposit and a rate expiry alongside a deposit address:
   * any amount at or above the minimum, funded within the window, executes at
   * the live price no worse than the floor. Currently honored only by
   * cross-chain Smart Deposit Address routes; ignored by tools that do not
   * support it.
   * @default false */
  amountFlexible?: boolean

  /** Requests a destination-side action executed after the bridge leg
   * (cross-chain EVM Smart Deposits routes only). The returned route's Smart
   * Deposits step carries the action — post that step unchanged to
   * `/v1/advanced/stepTransaction`. Routes that cannot execute the action are
   * rejected or excluded rather than silently served without it. */
  destinationAction?: DestinationAction

  /** Whole seconds the Smart Deposits deposit address stays open, 600 to 86400;
   * the API reads `null` as absent. EVM-source Smart Deposits routes only, not
   * composed routes, destination swap legs, target amounts or contract-call
   * quotes; routes that cannot honour it are rejected or excluded. The
   * effective expiry is echoed at `estimate.toolData.expiresAt`. */
  depositWindow?: number

  /** Requests a Smart Deposits payment that delivers the same token on the
   * same chain to `toAddress`, which is required. EVM, non-native tokens only,
   * and only on chains where the capability is enabled. Refused together with
   * `destinationAction`, `amountFlexible`, a non-zero `fee`, non-empty
   * `distributionFees` or `intermediary`, or `disableFees: true`, with a
   * target amount, and on contract-call quotes. The returned route's step
   * carries the forward marker. */
  forward?: boolean

  /** Whether the user wants to insure their tx
   * @deprecated This property is deprecated and will be removed in future versions. */
  insurance?: boolean
}

export const ExecutionTypes = ['transaction', 'message', 'all'] as const
export type ExecutionType = (typeof ExecutionTypes)[number]

export type ToolsResponse = {
  exchanges: {
    key: string
    name: string
    logoURI: string
    supportedChains: ChainId[]
  }[]
  bridges: {
    key: string
    name: string
    logoURI: string
    supportedChains: {
      fromChainId: ChainId
      toChainId: ChainId
    }[]
  }[]
}

export interface AllowDenyPrefer {
  allow?: string[] // (default: [all])
  deny?: string[] // (default: [])
  prefer?: string[] // (default: []) // eg. ['1inch'] to use 1inch if available and fall back to others if not
}

export interface PoolDeny {
  /**
   * AMM pool identifiers to exclude from swap quoting. Accepts either:
   *   - Uniswap V2 / V3: a plain EVM pool address (`0x` + 40 hex, non-zero).
   *   - Uniswap V4: `${poolManagerAddress}-${poolId}` where `poolId` is a
   *     32-byte hex string.
   * Pool-level exclusion is only supported by the `fly` exchange aggregator, so
   * setting this restricts every swap in the route to `fly`.
   */
  deny?: string[]
}

/**
 * Liquidity venues a swap leg is allowed to execute against, scoped per side of
 * the route. Names come from Fly's liquidity-source list and are chain-specific
 * (e.g. `aerodrome-stable` on Base); a name valid on another chain simply yields
 * no route. Venue-level filtering is only supported by the `fly` exchange
 * aggregator, so a side with a list set is restricted to `fly`.
 *
 * On a same-chain route the single swap counts as the source leg, so `source`
 * applies and `destination` is ignored.
 */
export interface LiquiditySources {
  /** Venues allowed for the swap on the source chain. */
  source?: string[]
  /** Venues allowed for the swap on the destination chain. */
  destination?: string[]
}

/**
 * @deprecated _InsuranceState is deprecated and will be removed in future versions.
 */
export const _InsuranceState = [
  'INSURED',
  'INSURABLE',
  'NOT_INSURABLE',
] as const
/**
 * @deprecated InsuranceState is deprecated and will be removed in future versions.
 */
export type InsuranceState = (typeof _InsuranceState)[number]

/**
 * @deprecated InsuranceState is deprecated and will be removed in future versions.
 */
export interface Insurance {
  state: InsuranceState
  feeAmountUsd: string
}
export interface Route {
  id: string
  insurance: Insurance
  fromChainId: number
  fromAmountUSD: string
  fromAmount: string
  fromToken: Token
  fromAddress?: string

  toChainId: number
  toAmountUSD: string
  toAmount: string
  toAmountMin: string
  toToken: Token
  toAddress?: string

  /** Present iff the route was admitted with `slippageScope: 'route'`; also
   * mirrored onto every participating root step. Absent on step-scope routes. */
  routeSlippage?: RouteSlippageCommitment

  gasCostUSD?: string // Aggregation of underlying gas costs in usd

  containsSwitchChain?: boolean // Features required for route execution

  steps: LiFiStep[]

  tags?: Order[]
}

export type ToolErrorType = 'NO_QUOTE'

export interface ToolError {
  errorType: ToolErrorType
  code: string
  action: Action
  tool: string
  message: string
}

export type ErroredPaths = { [subpath: string]: ToolError[] }

export type ErroredRoute = {
  overallPath: string
  subpaths: ErroredPaths
}

export type FilteredResult = {
  overallPath: string
  reason: string
}

export type UnavailableRoutes = {
  filteredOut: FilteredResult[]
  failed: ErroredRoute[]
}

export interface RoutesResponse {
  routes: Route[]
  unavailableRoutes: UnavailableRoutes
}

export type PossibilityTopic = 'chains' | 'tokens' | 'bridges' | 'exchanges'

/**
 * We don't want to support this endpoint anymore in the future. /chains, /tools, /connections, and /tokens should be used instead
 * @deprecated
 */
export interface PossibilitiesRequest {
  chains?: number[] // (default: [all]) // eg. [1, 56, 100]
  bridges?: AllowDenyPrefer
  exchanges?: AllowDenyPrefer
  include?: PossibilityTopic[]
}

/**
 * Should not be accessed via the types package anymore
 * @deprecated
 */
export interface PossibilitiesResponse {
  chains?: Chain[]
  tokens?: Token[]
  bridges?: BridgeDefinition[]
  exchanges?: ExchangeDefinition[]
}

export interface GetTokenRequest {
  chain: number | string
  token: string
}

export enum TokenHistoricGranularity {
  THIRTY_MIN = '30min',
  HOUR = 'hour',
  DAY = 'day',
  OVER_DAY = '>day',
}

export interface GetTokenHistoricRequest {
  chain: number | string
  token: string
  timestamp: number
  granularity?: TokenHistoricGranularity
}

export interface TokenPriceHistoricResponse {
  chainId: number
  tokenAddress: string
  isNativeToken: boolean
  priceUSD: string
  timestamp: number
  granularity: TokenHistoricGranularity
}

export interface ToolConfiguration {
  allowBridges?: string[]
  denyBridges?: string[]
  preferBridges?: string[]
  allowExchanges?: string[]
  denyExchanges?: string[]
  preferExchanges?: string[]
  allowProtocols?: string[]
  denyProtocols?: string[]
  denyPools?: string[]
  liquiditySourcesSource?: string[]
  liquiditySourcesDestination?: string[]
}

export interface QuoteRequest extends ToolConfiguration, TimingStrings {
  fromChain: number | string
  fromToken: string
  fromAddress: string
  fromAmount: string

  toChain: number | string
  toToken: string
  toAddress?: string
  /** @see {@link RouteOptions.refundAddress} */
  refundAddress?: string

  /** @see {@link RouteOptionsBase.order} */
  order?: Order
  /** @see {@link RouteOptionsBase.slippage} */
  slippage?: number | string
  /** Scope of `slippage` — see {@link RouteOptionsBase.slippageScope}.
   * Exact-input quotes only; other surfaces reject `'route'`. @default 'step' */
  slippageScope?: SlippageScope
  /** @see {@link RouteOptions.integrator} */
  integrator?: string
  /** Optional intermediary identifier for multi-party fee splitting.
   *  Requires a registered integrator with a `fee` and a configured intermediary share on the backend. */
  intermediary?: string
  /** @see {@link RouteOptions.distributionFees} and {@link DistributionFee} */
  distributionFees?: DistributionFee[]
  /** @see {@link RouteOptions.referrer} */
  referrer?: string
  /** @see {@link RouteOptionsBase.fee} */
  fee?: number | string
  /** @see {@link RouteOptions.disableFees} */
  disableFees?: boolean

  /** Whether destination calls are enabled by default
   * @default true */
  allowDestinationCall?: boolean

  /** Requests a destination-side action executed after the bridge leg (Smart Deposits routes only).
   *  Must be sent together with `destinationActionVault`; cross-chain EVM routes only. */
  destinationActionKind?: DestinationActionKind

  /** The ERC-4626 vault the bridged funds are deposited into. Must be on the curated allowlist
   *  and its underlying asset must equal `toToken`. Must be sent together with `destinationActionKind`. */
  destinationActionVault?: string

  /** @see {@link RouteOptions.depositWindow} */
  depositWindow?: number

  /** @see {@link RouteOptions.forward} */
  forward?: boolean

  /** The amount of token to convert to gas */
  fromAmountForGas?: string

  /** Hide routes with price impact greater than or equal to this value */
  maxPriceImpact?: number

  /** Whether to skip simulation of the quote */
  skipSimulation?: boolean

  /** The execution type of the quote
   * @default 'transaction' */
  executionType?: ExecutionType

  /** Opt the request into gasless execution. The response returns signable
   * typed data instead of a `transactionRequest`, and a relay fee is deducted
   * from the input amount as a `feeCosts` entry named `LIFI Gasless Relay Fee`.
   * @default false */
  gasless?: boolean

  /** Opt this quote's transaction into status webhooks: the API sends an event
   * to the integrator's configured endpoint when the transfer's status
   * changes. Only for integrators enabled for status webhooks, and only for
   * quotes that start on an EVM chain. The response confirms enrollment with
   * {@link LiFiStep.notificationRegistered}.
   * @default false */
  notify?: boolean

  /** SVM specific option, without it implicit source swaps routes are discarded */
  jitoBundle?: boolean

  /** SVM specific option, wallet to sponsor tx costs */
  svmSponsor?: string

  /** SVM specific option, priority fee level */
  svmPriorityFeeLevel?: SVMPriorityFeeLevel

  /** Maximum Solana transaction version the client can sign. Defaults to 0.
   * Set to 1 to allow V1 where enabled; the API may still return v0.
   * Jito requests always use v0, including single-transaction responses.
   * Read transactionRequest.svmTransactionVersion
   * for the version actually built. */
  svmMaxSupportedTransactionVersion?: 0 | 1

  /** SVM specific option, number of account locks (0-10) to keep free under
   * Solana's 64-account limit, for accounts the caller adds when wrapping the
   * returned transaction (e.g. a smart wallet executing it via CPI).
   * Served on V1 transactions only: requires svmMaxSupportedTransactionVersion
   * set to 1, and a request that can only be built as v0 is rejected.
   * Routes that only fit by dropping LI.FI fee collection or tracking are
   * excluded. Send the same value on routes and stepTransaction.
   * @default 0 */
  svmReserveAccounts?: number

  /** Preset configuration for stablecoin routing optimization
   * When provided, this preset will override other route options with optimized settings */
  preset?: string

  /** Indicates whether the user wants a quote with bridge insurance
   * @deprecated This property is deprecated and will be removed in future versions. */
  insurance?: boolean
}

export interface QuoteToAmountRequest extends Omit<
  QuoteRequest,
  // Destination actions are excluded: a target output amount cannot be
  // inverted across the action leg, and the endpoint rejects the params.
  | 'fromAmount'
  | 'fromAmountForGas'
  | 'insurance'
  | 'destinationActionKind'
  | 'destinationActionVault'
  | 'depositWindow'
  | 'forward'
  // Route-wide protection is exact-input only: exact-output stays on step
  // scope and rejects `'route'` instead of downgrading.
  | 'slippageScope'
> {
  toAmount: string
  slippageScope?: 'step'
}

export interface ContractCall {
  fromAmount: string
  fromTokenAddress: string
  toContractAddress: string
  toContractCallData: string
  toContractGasLimit: string
  toApprovalAddress?: string
  toTokenAddress?: string
}

type PartialContractCallsQuoteRequest = ToolConfiguration & {
  fromChain: number | string
  fromToken: string
  fromAddress: string
  /** @see {@link RouteOptions.refundAddress} */
  refundAddress?: string

  toChain: number | string
  toToken: string

  toFallbackAddress?: string
  contractOutputsToken?: string
  contractCalls: ContractCall[]

  slippage?: number | string
  /** Contract-call quotes stay on step scope; `'route'` is rejected. */
  slippageScope?: 'step'
  integrator?: string
  referrer?: string
  fee?: number | string
  /** @see {@link RouteOptions.disableFees} */
  disableFees?: boolean
  allowDestinationCall?: boolean // (default : true) // destination calls are enabled by default
}

export type ContractCallsQuoteRequestToAmount =
  PartialContractCallsQuoteRequest & {
    toAmount: string
  }

export type ContractCallsQuoteRequestFromAmount =
  PartialContractCallsQuoteRequest & {
    fromAmount: string
  }

export type ContractCallsQuoteRequest =
  | ContractCallsQuoteRequestFromAmount
  | ContractCallsQuoteRequestToAmount
export const isContractCallsRequestWithFromAmount = (
  r: ContractCallsQuoteRequestFromAmount | ContractCallsQuoteRequestToAmount
): r is ContractCallsQuoteRequestFromAmount => 'fromAmount' in r

export const isContractCallsRequestWithToAmount = (
  r: ContractCallsQuoteRequestFromAmount | ContractCallsQuoteRequestToAmount
): r is ContractCallsQuoteRequestToAmount => 'toAmount' in r

/* @deprecated */
export interface ContractCallQuoteRequest extends ToolConfiguration {
  fromChain: number | string
  fromToken: string
  fromAddress: string
  /** @see {@link RouteOptions.refundAddress} */
  refundAddress?: string
  toChain: number | string
  toToken: string
  toAmount: string
  toContractAddress: string
  toContractCallData: string
  toContractGasLimit: string
  toApprovalAddress?: string
  toFallbackAddress?: string
  contractOutputsToken?: string
  slippage?: number | string
  integrator?: string
  referrer?: string
  fee?: number | string
  allowDestinationCall?: boolean
}

export interface ConnectionsRequest extends ToolConfiguration {
  fromChain: number | string
  fromToken?: string
  toChain: number | string
  toToken?: string
  allowSwitchChain?: boolean // (default: true) the connections that require chain switch (multiple signatures) are included by default
  allowDestinationCall?: boolean // (default: true) the connections that includes destination calls are included by default
  chainTypes?: ChainType[]
}

export interface Connection {
  fromChainId: number
  toChainId: number
  fromTokens: Token[]
  toTokens: Token[]
}

export type BasicConnection = Omit<Connection, 'fromTokens' | 'toTokens'> & {
  fromTokens: BaseToken[]
  toTokens: BaseToken[]
}

export interface ConnectionsResponse {
  connections: BasicConnection[]
}

export type GetStatusRequest = {
  bridge?: string
  fromChain?: number | string
  toChain?: number | string
  transactionId?: string
  depositAddress?: string
} & (
  | { txHash: string }
  | { taskId: string }
  | {
      depositAddress: string
      /** Smart Deposit Address routes: the deposit's source chain. EVM or Bitcoin source chains; Solana-origin deposits are looked up by `txHash`. */
      fromChain: number | string
    }
)

export interface BaseTransactionInfo {
  txHash: string
  chainId: ChainId
  txLink: string
}

export interface ExtendedTransactionInfo extends BaseTransactionInfo {
  amount?: string
  amountUSD?: string
  token?: Token
  gasPrice: string
  gasUsed: string
  gasToken: Token
  gasAmount: string
  gasAmountUSD: string
  timestamp?: number
  value?: string
  includedSteps?: IncludedStep[]
}

export interface PendingReceivingInfo {
  chainId: ChainId
}

const _StatusMessage = [
  // The transaction was not found -- likely not mined yet
  'NOT_FOUND',
  // A third party service is not available
  'INVALID',
  // The transfer is pending
  'PENDING',
  // The transfer is done
  'DONE',
  // The transfer failed
  'FAILED',
] as const
export type StatusMessage = (typeof _StatusMessage)[number]

const _SubstatusPending = [
  // The bridge is waiting for additional confirmations
  'WAIT_SOURCE_CONFIRMATIONS',
  // The off-chain logic is in progress, waiting for the destination tx to be mined
  'WAIT_DESTINATION_TRANSACTION',
  // The bridge API / subgraph is temporarily unavailable
  'BRIDGE_NOT_AVAILABLE',
  // The RPC for source/destination chain is temporarily unavailable
  'CHAIN_NOT_AVAILABLE',
  // A refund has been requested and is in progress
  'REFUND_IN_PROGRESS',
  // We cannot determine the status of the transfer
  'UNKNOWN_ERROR',
  // Intent is waiting for funds to arrive at the smart contract account
  'INTENT_AWAITING_FUNDS',
  // Intent funds detected, preparing execution
  'INTENT_READY',
  // Intent is being executed by solver
  'INTENT_EXECUTING',
  // Intent execution failed, solver retrying
  'INTENT_FAILED_RETRYABLE',
  // Intent simulation failed, solver retrying
  'INTENT_SIMULATION_FAILURE',
] as const
export type SubstatusPending = (typeof _SubstatusPending)[number]

const _SubstatusDone = [
  // The transfer was successful
  'COMPLETED',
  // The transfer was partially successful
  // This can happen for specific bridges like Across
  // which may provide alternative tokens in case of low liquidity
  'PARTIAL',
  // The transfer was not successful but it has been refunded
  'REFUNDED',
] as const
export type SubstatusDone = (typeof _SubstatusDone)[number]

const _SubstatusFailed = [
  // The amount in the request exceeds the allowance
  'INSUFFICIENT_ALLOWANCE',
  // The token amount is not enough to execute the transfer
  'INSUFFICIENT_BALANCE',
  // The gas limit is lower than tx would consume
  'OUT_OF_GAS',
  // The requested quote is expired and can’t be processed anymore
  'EXPIRED',
  // Slippage conditions were not met
  'SLIPPAGE_EXCEEDED',
  // We cannot determine the cause of the failure
  'UNKNOWN_FAILED_ERROR',
  // A Smart Deposits refund attempt failed
  'INTENT_REFUND_FAILED',
] as const
export type SubstatusFailed = (typeof _SubstatusFailed)[number]

export type Substatus = SubstatusPending | SubstatusDone | SubstatusFailed

export const isSubstatusPending = (
  substatus: Substatus
): substatus is SubstatusPending =>
  _SubstatusPending.includes(substatus as SubstatusPending)
export const isSubstatusDone = (
  substatus: Substatus
): substatus is SubstatusDone =>
  _SubstatusDone.includes(substatus as SubstatusDone)
export const isSubstatusFailed = (
  substatus: Substatus
): substatus is SubstatusFailed =>
  _SubstatusFailed.includes(substatus as SubstatusFailed)

export interface BaseStatusData {
  status: StatusMessage
  substatus?: Substatus
  substatusMessage?: string
  /** Present on Smart Deposits statuses: the deposit shortfall or the refund lifecycle, and the deposit-level fields. */
  smartDeposits?: SmartDepositsStatus
  /**
   * One entry per LI.FI userOp, in bundle order. Present only on the response
   * for an ERC-4337 bundle with at least one LI.FI userOp, never on a call.
   * The rest of the response describes one LI.FI call of those userOps, as for
   * any other transaction.
   */
  batchStatus?: BatchStatusEntry[]
}

export interface StatusData extends BaseStatusData {
  tool: string
  sending: BaseTransactionInfo
  receiving: PendingReceivingInfo
}

export interface FailedStatusData extends BaseStatusData {
  status: 'FAILED'
  sending: BaseTransactionInfo
}

export type StatusResponse = FullStatusData | StatusData | FailedStatusData

export type SmartDepositsRefundStage =
  | 'initiated'
  | 'submitted'
  | 'confirmed'
  | 'failed'

export type SmartDepositsRefundFailureReason =
  | 'tx_failed'
  | 'tx_incomplete'
  | 'never_broadcast'
  | 'unknown'

export interface SmartDepositsDepositStatus {
  token: string
  received: string
  required: string
  outstanding: string
  observedAt: string | null
}

export interface SmartDepositsRefundStatus {
  stage: SmartDepositsRefundStage
  txHash: string | null
  initiatedAt: string | null
  submittedAt: string | null
  confirmedAt: string | null
  failedAt: string | null
  failureReason: SmartDepositsRefundFailureReason | null
  attempts: number
}

/**
 * `expected`: LI.FI still has an automatic step scheduled for the deposit (a
 * refund, a carrier refund, a delivery or a re-drive). `not_expected`: no
 * automatic step is scheduled for the funds LI.FI has observed. A deposit on
 * which nothing was observed (for example one that expired empty) also reads
 * `not_expected`: there is nothing to refund.
 */
export type SmartDepositsRefundOutlook = 'expected' | 'not_expected'

/**
 * The minimum total balance the deposit address must hold before the payment
 * executes. Partial deposits do not reduce it; what is still missing is
 * `deposit.outstanding`.
 */
export interface SmartDepositsRequiredDeposit {
  /** The token's address on the chain of the deposit account. */
  token: string
  /** The minimum total balance, in the token's raw base units. */
  amount: string
}

/**
 * Deposit-level detail, independent of the `deposit` and `refund` blocks.
 * Every field is optional; later fields are added here. Bitcoin-origin
 * deposits carry none of them. A composed Solana-origin deposit carries
 * `expiresAt` and `refundOutlook` of the landing-chain bundle and no
 * `requiredDeposit`; once that bundle has delivered, the status shows none of
 * them for the next leg. Other Solana-origin deposits carry these fields as
 * EVM-origin ones do.
 */
export interface SmartDepositsCommonStatus {
  /**
   * When the deposit address expires (ISO 8601). Present while the deposit
   * waits for funds or is ready, including before anything was received, and
   * while LI.FI retries after a failed simulation or a failed attempt. Also
   * present on an expired deposit until LI.FI starts its refund, so it can
   * accompany REFUND_IN_PROGRESS while that refund is due. Absent while a
   * transaction executes, after the payment completes or fails for good, and
   * once the refund is under way. On a composed Solana-origin deposit it is
   * the expiry of the landing-chain bundle.
   */
  expiresAt?: string
  /**
   * Present while the deposit waits for funds and holds less than its
   * committed minimum. For an amount-flexible deposit the minimum is the
   * route minimum, not a target. A deposit-address lookup drops it once LI.FI
   * has accepted the deposit as funded; a transaction-hash lookup keeps it
   * while the deposit waits for funds with an amount outstanding.
   */
  requiredDeposit?: SmartDepositsRequiredDeposit
  /**
   * Present when LI.FI reports one for the deposit's current state (an
   * expired deposit, a failed settlement, a failed refund). A failed
   * settlement of a deposit address on a non-EVM chain carries none.
   */
  refundOutlook?: SmartDepositsRefundOutlook
}

/** At most one of `deposit` (still short of the required amount) or `refund`, plus the deposit-level fields. */
export type SmartDepositsStatus = SmartDepositsCommonStatus &
  (
    | { deposit: SmartDepositsDepositStatus; refund?: never }
    | { refund: SmartDepositsRefundStatus; deposit?: never }
    | { deposit?: never; refund?: never }
  )

export interface SmartDepositsTransactionInfo {
  chainId: ChainId
  txHash?: string
  txLink?: string
  amount?: string
  amountUSD?: string
  token?: Token
}

/**
 * What `GET /v1/status` answers for a Smart Deposits deposit-address lookup at
 * every stage, and for the Bitcoin-origin lane and the Solana-origin (txHash)
 * lanes: `sending` and `receiving` may carry only the chain, and there is no
 * `transactionId`. Not part of `StatusResponse`.
 */
export interface SmartDepositsStatusResponse {
  status: StatusMessage
  substatus?: Substatus
  substatusMessage?: string
  tool: string
  fromAddress?: string
  toAddress?: string
  sending: SmartDepositsTransactionInfo
  receiving?: SmartDepositsTransactionInfo
  smartDeposits?: SmartDepositsStatus
  metadata?: { integrator: string }
}

/**
 * One LI.FI userOp of an ERC-4337 bundle: what the EntryPoint reports about it,
 * and the status of each LI.FI call it made.
 */
export interface BatchStatusEntry {
  /**
   * The userOp's 0-based position in the bundle, counting every userOp, LI.FI
   * or not, so it matches the order of the `handleOps` calldata.
   */
  index: number
  /** The hash of the userOp, as the EntryPoint emits it. */
  userOpHash: string
  /** The smart account that sent the userOp. */
  sender: string
  /** False when the userOp reverted, which makes each of its calls FAILED. */
  success: boolean
  /**
   * The gas the userOp paid. The EntryPoint charges it once for all the
   * calls, so the calls report no gas of their own.
   */
  gas: Pick<
    ExtendedTransactionInfo,
    'gasPrice' | 'gasUsed' | 'gasToken' | 'gasAmount' | 'gasAmountUSD'
  >
  /** The status of each LI.FI call the userOp made, in call order. */
  calls: BatchStatusCall[]
}

/**
 * The status of one LI.FI call of a userOp, such as one of several swaps a
 * smart account batched. Each call is its own transfer, with its own
 * `transactionId`.
 */
export type BatchStatusCall = StatusResponse & {
  /** The call's 0-based position among the userOp's LI.FI calls. */
  callIndex: number
  /**
   * Set when the call will never show a fill. `AMBIGUOUS_FILL`: the bundle has
   * other calls of the same bridge, and the bridge can't be asked about this
   * call alone. The call stays `PENDING`, with no `receiving` transaction, and
   * polling it again won't change that.
   */
  fillUnknownReason?: 'AMBIGUOUS_FILL'
}

interface TransferMetadata {
  integrator: string
  referrer?: string
}

export type IncludedStep = {
  fromAmount: string
  fromToken: Token
  toAmount: string
  toToken: Token
  bridgedAmount?: string
  tool: string
  toolDetails: StepToolDetails
}

export interface FullStatusData extends StatusData {
  transactionId: string
  sending: ExtendedTransactionInfo
  receiving: PendingReceivingInfo | ExtendedTransactionInfo
  feeCosts: FeeCost[]
  lifiExplorerLink: string
  fromAddress: string
  toAddress: string
  metadata: TransferMetadata
  bridgeExplorerLink?: string
}

export interface ExtendedChain extends Chain {
  nativeToken: Token
  diamondAddress?: string
  permit2?: string
  permit2Proxy?: string
  /**
   * Whether the chain has a non-standard native decimals handling like Tempo or Stable
   * @default false
   */
  nonStandardNativeDecimals?: boolean
}

export interface ChainsResponse {
  chains: ExtendedChain[]
}

export interface ChainsRequest {
  chainTypes?: ChainType[]
}

export interface ToolsRequest {
  chains?: (ChainKey | ChainId)[]
}

export const TokensSortOrders = [
  'marketCapUSD',
  'priceUSD',
  'volumeUSD24H',
  'fdvUSD',
] as const
export type TokensSortOrder = (typeof TokensSortOrders)[number]

export type TokensRequest = {
  chains?: (ChainId | ChainKey)[]
  chainTypes?: ChainType[]
  minPriceUSD?: number
  orderBy?: TokensSortOrder
  limit?: number
  extended?: boolean
  search?: string
  tags?: TokenTag[]
}

export type TokensResponse = {
  tokens: { [chainId: number]: Token[] }
}

export type TokensExtendedResponse = {
  tokens: { [chainId: number]: TokenExtended[] }
}

export type RequestOptions = {
  signal?: AbortSignal
}

export interface Integrator {
  integratorId: string
  feeBalances: FeeBalance[]
}

export type FeeBalance = {
  chainId: ChainId
  tokenBalances: TokenBalance[]
}

export type TokenBalance = {
  token: Token
  amount: string
  amountUsd: string
}

export interface IntegratorWithdrawalRequest {
  integratorId: string
  chainId: ChainId
  tokens?: string[]
}

export interface IntegratorWithdrawalTransactionResponse {
  transactionRequest: TransactionRequest
}

const _LIFuelState = ['PENDING', 'DONE', 'NOT_FOUND'] as const
type LIFuelState = (typeof _LIFuelState)[number]
// Response to the status API for trusted gas
export type LIFuelStatusResponse = {
  status: LIFuelState
  sending?: ExtendedTransactionInfo
  receiving?: PendingReceivingInfo | ExtendedTransactionInfo
}

export type GasRecommendationRequest = {
  chainId: ChainId
  fromChain?: ChainId
  fromToken?: string
}

export type RefetchSourceLIFuelRequest = {
  txHash: string
  chainId: ChainId
}

export type LIFuelStatusRequest = {
  txHash: string
}

export type RefetchLIFuelRequest = {
  txHash: string
  chainId: ChainId
}

export type GasRecommendationResponse = {
  // whether we can support that
  available: boolean
  // reason why the gas feature is not available (e.g. missing liquidity)
  message?: string
  recommended?: TokenBalance
  limit?: TokenBalance // Maximum of gas the user can transfer
  serviceFee?: TokenBalance // LI.FI fee for providing the service

  // information about what the user has to pay to get the recommended gas amount
  fromToken?: Token
  fromAmount?: string
}

export interface TransactionAnalyticsResponse {
  transfers: StatusResponse[]
}

export type TransactionAnalyticsStatus =
  | Exclude<StatusMessage, 'NOT_FOUND' | 'INVALID'>
  | 'ALL'

export interface TransactionAnalyticsRequest {
  wallet: string
  fromTimestamp?: number
  toTimestamp?: number
  status?: TransactionAnalyticsStatus
}

export interface CreateIntegratorRequest {
  name: string
  integratorId: string
  fee?: number
  feeType?: IntegratorFeeType
  defaultWallet?: string
  chainWallets?: ChainWalletConfiguration
}

export interface UpdateIntegratorRequest {
  name?: string
  fee?: number
  feeType?: IntegratorFeeType
  defaultWallet?: string
  chainWallets?: ChainWalletConfiguration
}

export type IntegratorResult = {
  name: string
  integratorId: string
  fee: number
  feeType: IntegratorFeeType
  defaultWallet?: string
  chainWallets?: ChainWalletConfiguration
}

export type ChainWalletConfiguration = {
  [key in ChainId]?: string
}

export enum IntegratorFeeType {
  FIXED = 'FIXED',
  SHARED = 'SHARED',
  DYNAMIC = 'DYNAMIC',
  INTERMEDIARY = 'INTERMEDIARY',
}

export type TransferSummary = {
  id: {
    toAddress: string
    sendingChainId?: number
  }
  totalReceivedAmount: number
}

export type TransferSummariesResponse = PaginatedResponse<TransferSummary>

export interface GetStepRequest {
  stepId: string
}

export interface GetTokenApprovalRequest {
  tokenContractAddress: string
  chainId: string
  userWalletAddress: string
  requiredAmount: string
}

export interface GetTokenApprovalResponse {
  isApproved: boolean
  approvedAmount: string
  approvalTransaction: {
    to?: string
    from?: string
    nonce?: string
    gasLimit?: string
    gasPrice?: string
    data?: string
    value?: string
    chainId?: number
    type?: number
    accessList?: { address: string; storageKeys: string[] }[]
    maxPriorityFeePerGas?: string
    maxFeePerGas?: string
    customData?: string
    ccipReadEnabled?: boolean
  }
}

export type PermitBase<T extends bigint | string> = {
  spender: Address
  nonce: T
  deadline: T
}

export type PermitMessage<T extends bigint | string> = PermitBase<T> & {
  owner: Address
  value: T
}

export type TokenPermissions<T extends bigint | string> = {
  token: Address
  amount: T
}

export type PermitWitnessTransferFromMessage<T extends bigint | string> =
  PermitBase<T> & {
    permitted: TokenPermissions<T>
  }
export const TypedDataPrimaryTypes = [
  'Permit',
  'PermitTransferFrom',
  'PermitBatchTransferFrom',
  'PermitWitnessTransferFrom',
  'PermitBatchWitnessTransferFrom',
  'Order',
  'HyperliquidTransaction:UsdSend',
  'HyperliquidTransaction:SpotSend',
  'HyperliquidTransaction:SendAsset',
  'HyperliquidTransaction:Withdraw',
  'HyperliquidTransaction:ApproveAgent',
  'Agent',
  'NonceMapping',
  'HyperliquidTransaction:ApproveBuilderFee',
  'PermitSingle',
] as const
export type TypedDataPrimaryType = (typeof TypedDataPrimaryTypes)[number]

/**
 * EIP-712 Typed Data
 * @link https://eips.ethereum.org/EIPS/eip-712
 */
export type TypedData = {
  primaryType: TypedDataPrimaryType
  domain: TypedDataDomain
  types: Record<string, readonly TypedDataParameter[]>
  // oxlint-disable-next-line typescript/no-explicit-any -- public API type; narrowing it is a breaking change
  message: Record<string, any>
}

/**
 * EIP-712 Typed Data with signature
 */
export interface SignedTypedData extends TypedData {
  signature: Hex
}

export type RelayerErrorResponse = {
  status: 'error'
  data: {
    code: number
    message: string
  }
}

export type RelayerResponse<T> =
  | { status: 'ok'; data: T }
  | RelayerErrorResponse

export type RelayerQuoteResponse = RelayerResponse<LiFiStep>

export type RelayRequest = SignedLiFiStep

export type RelayResponseData = {
  taskId: string
  txLink?: string
}
export type RelayResponse = RelayerResponse<RelayResponseData>

export type RelayStatusRequest = {
  taskId: Hash
  bridge?: string
  fromChain?: number
  toChain?: number
}

export type RelayStatusResponseData = {
  status: 'DONE' | 'PENDING' | 'FAILED'
  message?: string
  metadata: { chainId: number; txHash?: Hash }
  transactionStatus?: StatusResponse
}

export type RelayStatusResponse = RelayerResponse<RelayStatusResponseData>

export type PatchCallDataRequest = {
  chainId: ChainId
  fromTokenAddress: string
  targetContractAddress: string
  callDataToPatch: string
  patches: {
    amountToReplace: string
  }[]
  value?: string
  delegateCall?: boolean
}[]
