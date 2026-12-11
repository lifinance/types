import type {
  TypedData,
  TransactionRequest,
  SignedTypedData,
  ExecutionType,
} from './api.js'
import type { RouteSlippageCommitment } from './routeSlippage.js'
import type { BaseToken, Token } from './tokens/index.js'

/**
 * How a fee was calculated / the role of the recipient in the split.
 *
 * - `FIXED` — a fixed LI.FI cut applied alongside the integrator's own fee.
 * - `SHARED` — a single shared pool divided between LI.FI and the integrator.
 * - `DYNAMIC` — fee resolved at quote time from configured rules (e.g. dynamic
 *   stablecoin pricing).
 * - `INTERMEDIARY` — a third-party recipient that carves a configured share
 *   from the integrator pool (e.g. a widget or aggregator).
 * - `DISTRIBUTION` — a partner-specified extra recipient added in parallel to
 *   the integrator/intermediary split via the `distributionFees` request param.
 *
 * The union is expected to grow over time. When pattern-matching with a
 * `switch`, always include a `default` branch so adding a new value remains
 * a non-breaking minor for consumers.
 */
export type FeeSplitType =
  | 'FIXED'
  | 'SHARED'
  | 'DYNAMIC'
  | 'INTERMEDIARY'
  | 'DISTRIBUTION'

export interface FeeRecipient {
  /** Recipient identifier. Polymorphic — interpret in conjunction with `type`:
   * - `'lifi'` for the LI.FI platform recipient,
   * - the integrator id (e.g. `'jumper'`) for the integrator recipient,
   * - the intermediary id (e.g. `'mesh'`) when `type === 'INTERMEDIARY'`,
   * - the recipient wallet address when `type === 'DISTRIBUTION'`.
   *
   * Do not display this value directly in user-facing UI without
   * `type`-aware formatting — for `DISTRIBUTION` rows the value is a
   * raw hex address. */
  name: string

  /** Absolute fee amount, a big number in source token base units (string-encoded). */
  fee: string

  /** Fee calculation type. Absent when not statically determinable (e.g.
   * an integrator entry whose `feeType` could not be resolved from the
   * matching planned fee cost). Consumers should null-check before reading. */
  type?: FeeSplitType

  /** Recipient wallet address on the source chain. */
  walletAddress?: string
}

export interface FeeSplit {
  /** LI.FI's slice of THIS `FeeCost.amount`. */
  lifiFee: string

  /** The integrator's slice of THIS `FeeCost.amount` — the integrator's
   * portion only, NOT including any intermediary or distribution amounts. */
  integratorFee: string

  /** The intermediary's slice of THIS `FeeCost.amount` when an intermediary
   * participates in the split. Absent otherwise. */
  intermediaryFee?: string

  /** Per-recipient breakdown of THIS `FeeCost.amount`. Source of truth for
   * new consumers — the aggregate fields above are disjoint slices kept
   * for backward compatibility with 2-recipient consumers.
   *
   * Note: partner-specified distribution recipients are aggregated into a
   * single `FeeCost` entry (`name: "Distributions"`) whose `amount` is the
   * total distributed and whose `recipients[]` lists each receiver. This
   * entry sits beside the integrator/LI.FI/intermediary entry, with the same
   * shape on quote, route, and status responses. */
  recipients?: FeeRecipient[]
}

export interface FeeCost {
  name: string
  description: string
  percentage: string
  token: Token
  amount: string
  amountUSD: string
  included: boolean

  feeSplit?: FeeSplit
}

export interface GasCost {
  type: 'SUM' | 'APPROVE' | 'SEND' | 'FEE'
  price: string // suggested current standard price for chain
  estimate: string // estimate how much gas will be needed
  limit: string // suggested gas limit (estimate +25%)
  amount: string // estimate * price = amount of tokens that will be needed
  amountUSD: string // usd value of token amount
  token: Token // the used gas token
}

// ACTION
export interface Action {
  fromChainId: number
  fromAmount: string
  fromToken: Token
  fromAddress?: string

  toChainId: number
  toToken: Token
  toAddress?: string
  /** Recipient of source-chain bridge principal refunds, not destination swap/call recovery. */
  refundAddress?: string

  slippage?: number
}

// ESTIMATE
/** One hop of a swap route: a trade through a single venue and pool. */
export interface EstimateHop {
  /** Display name of the venue, e.g. 'Aquarius' */
  venue: string
  /** Pool id or address, when the venue has one */
  pool?: string
  /** Split path index. Hops with the same index run in order. */
  path?: number
  /** chainId + address only; clients resolve symbol/decimals via /v1/token */
  fromToken: BaseToken
  toToken: BaseToken
  /** Base units, quote-time estimates. Only `toAmountMin` is enforced on chain. */
  fromAmount: string
  toAmount: string
}

export interface Estimate {
  tool: string
  fromAmount: string
  fromAmountUSD?: string
  toAmount: string
  toAmountMin: string
  toAmountUSD?: string
  approvalAddress: string
  feeCosts?: FeeCost[]
  /** This is a list to account for approval gas costs and transaction gas costs. However, approval gas costs are not integrated yet. */
  gasCosts?: GasCost[]
  /** Estimated duration in seconds */
  executionDuration: number
  /** Optional flag to indicate approval reset requirement for legacy ERC-20 tokens */
  approvalReset?: boolean
  /** Optional flag to skip approval in the cases where we only need to sign the message (e.g. Hyperliquid)*/
  skipApproval?: boolean
  /** Optional flag to skip permit usage when the tx doesn't include diamond interaction (some HyperEVM txs) */
  skipPermit?: boolean
  /** Optional allowance to request when approving `approvalAddress`, in base units. Defaults to `fromAmount` when absent. */
  approvalAmount?: string
  /** Smart Deposits steps carry `SmartDepositsToolData`; Bitcoin- and Zcash-origin steps of other tools carry their venue's own data. */
  toolData?:
    | SmartDepositsToolData
    | { depositAddress?: never; amountModel?: never; [key: string]: unknown }
  /** Per-hop breakdown of a swap step, when the tool returns one */
  hops?: EstimateHop[]
}

export type SmartDepositsToolData =
  | {
      depositAddress: string
      amountModel?: never
      /** ISO-8601 expiry of the deposit address; present when `depositWindow` was requested. */
      expiresAt?: string
    }
  | {
      depositAddress: string
      amountModel: 'solve_time_quote'
      /** Minimum raw destination units per raw source unit, after fees. */
      minRate: { numerator: string; denominator: string }
      /** Minimum deposit, in raw source units. */
      sourceAmountMin: string
      /** ISO-8601. */
      rateExpiresAt: string
      /** ISO-8601 expiry of the deposit address; present when `depositWindow` was requested. */
      expiresAt?: string
    }

// STEP
export const _StepType = [
  'lifi',
  'swap',
  'cross',
  'protocol',
  'custom',
] as const
export type StepType = (typeof _StepType)[number]
export type StepTool = string
export type StepToolDetails = {
  key: string
  name: string
  logoURI: string
}

type StepInformationBase = {
  tool: string
  type: string
  action: Action
  estimate: Estimate
}

export type StepInformation = StepInformationBase & {
  createdAt: Date
  gasLimit: string
  stepId: string
  transactionId: string
  intermediateActions: StepInformationBase[]
  integrator?: string
  relatedLifiSteps?: string[]
}

export interface StepBase {
  id: string
  type: StepType
  tool: StepTool
  toolDetails: StepToolDetails
  integrator?: string
  /** Intermediary identifier set when the route was generated with a multi-party fee split.
   *  Threaded through to /stepTransaction so the same split can be reproduced at tx-generation time. */
  intermediary?: string
  referrer?: string
  action: Action
  estimate?: Estimate
  executionType?: ExecutionType
  transactionRequest?: TransactionRequest
  transactionId?: string
  /**
   * EIP-712 Typed Data
   * @link https://eips.ethereum.org/EIPS/eip-712
   */
  typedData?: TypedData[]
}

export interface DestinationCallInfo {
  toContractAddress: string
  toContractCallData: string
  toFallbackAddress: string
  callDataGasLimit: string
}

export type CallAction = Action & DestinationCallInfo

export interface SwapStep extends StepBase {
  type: 'swap'
  action: Action
  estimate: Estimate
}

export interface CrossStep extends StepBase {
  type: 'cross'
  action: Action
  estimate: Estimate
}

export interface ProtocolStep extends StepBase {
  type: 'protocol'
  action: Action
  estimate: Estimate
}

export interface CustomStep extends StepBase {
  type: 'custom'
  action: CallAction
  estimate: Estimate
}

export type Step = SwapStep | CrossStep | CustomStep | ProtocolStep

/** Destination-side actions the Smart Deposits lane can execute once the
 * bridged funds land. A closed set: the kind is the forward-compatibility
 * axis, so a new action ships as a new literal rather than a free-form string. */
export const DESTINATION_ACTION_KINDS = ['erc4626_deposit'] as const

export type DestinationActionKind = (typeof DESTINATION_ACTION_KINDS)[number]

/** One destination-side action, executed by the Smart Deposits lane on the
 * destination chain after the bridge leg. The vault address is forwarded
 * verbatim — the Intent Factory's curated allowlist is the enforcement point. */
export interface DestinationAction {
  kind: DestinationActionKind
  vault: string
}

export interface LiFiStep extends Omit<Step, 'type'> {
  type: 'lifi'
  includedSteps: Step[]

  /** Present on Smart Deposits steps whose route was requested with a
   * destination action. Round-trip the step unchanged to
   * `/v1/advanced/stepTransaction` — a step posted without it prepares a
   * plain bundle that delivers the raw token instead of the action's output. */
  destinationAction?: DestinationAction

  /** On EVM cross-chain Smart Deposits steps: whether the routing-time quote
   * was a two-leg composed route (`false` = direct, absent = unknown).
   * Round-trip the step unchanged to `/v1/advanced/stepTransaction`. */
  smartDepositsComposed?: boolean

  /** Present on Smart Deposits steps of an amount-flexible route. Round-trip
   * the step unchanged to `/v1/advanced/stepTransaction`. */
  amountFlexible?: boolean

  /** Present on Smart Deposits steps of a route requested with `depositWindow`:
   * the seconds the deposit address stays open. Round-trip the step unchanged
   * to `/v1/advanced/stepTransaction`. */
  depositWindow?: number

  /** Present on the Smart Deposits step of a route requested with `forward`.
   * Round-trip the step unchanged to `/v1/advanced/stepTransaction`; a
   * same-chain, same-token Smart Deposits step with no destination action is
   * refused without it. */
  forward?: boolean

  /** Present iff the step belongs to a route admitted with
   * `slippageScope: 'route'`. Same object as `Route.routeSlippage` — round-trip
   * it unchanged to `/v1/advanced/stepTransaction` and through SDK resume; the
   * server validates it and refuses to build below its floor. */
  routeSlippage?: RouteSlippageCommitment

  /** Present when the request opted in with `notify` and the transaction was
   * enrolled for status webhooks. Absent when it was not enrolled. */
  notificationRegistered?: true
}

export interface SignedLiFiStep extends LiFiStep {
  typedData: SignedTypedData[]
}

export function isSwapStep(step: Step): step is SwapStep {
  return step.type === 'swap'
}

export function isCrossStep(step: Step): step is CrossStep {
  return step.type === 'cross'
}

export function isProtocolStep(step: Step): step is ProtocolStep {
  return step.type === 'protocol'
}

export function isCustomStep(step: Step): step is CustomStep {
  return step.type === 'custom'
}
