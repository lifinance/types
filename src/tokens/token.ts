import type { ChainId } from '../chains/base.js'
import type { CoinKey } from './base.js'

export type VerificationStatus = 'verified' | 'unverified' | 'flagged'

export type VerificationStatusBreakdown = {
  provider: string
  result: VerificationStatus
  providerResult?: string
  reason?: string
}

export const PriceSources = ['issuer', 'market', 'dex', 'manual'] as const
export type PriceSource = (typeof PriceSources)[number]

export const MarketStates = [
  'regular',
  'extended',
  'closed',
  'unknown',
] as const
export type MarketState = (typeof MarketStates)[number]

export interface BaseToken {
  chainId: ChainId
  address: string
}

export interface StaticToken extends BaseToken {
  symbol: string
  decimals: number
  name: string
  coinKey?: CoinKey
  logoURI?: string
  tags?: TokenTag[]
  verificationStatus?: VerificationStatus
  verificationStatusBreakdown?: VerificationStatusBreakdown[]
}

export interface Token extends StaticToken {
  priceUSD: string
  priceSource?: PriceSource
  priceSourceUpdatedAt?: string
  /**
   * Trading session of the underlying stock market. Only present on tokenized stocks.
   * Absent means the token is not a tokenized stock or the endpoint does not report it; it never means closed.
   * `unknown` means the issuer's market status could not be confirmed.
   */
  marketState?: MarketState
}

export interface TokenExtended extends Token {
  marketCapUSD?: number | null
  volumeUSD24H?: number | null
  fdvUSD?: number | null
}

export interface TokenAmount extends Token {
  amount?: bigint
  blockNumber?: bigint
}

export interface TokenAmountExtended extends TokenExtended, TokenAmount {}

export interface Coin {
  key: CoinKey
  name: string
  logoURI: string
  verified: boolean
  chains: {
    [ChainId: string]: StaticToken
  }
}

export enum TokenTag {
  STABLECOIN = 'stablecoin',
  MAJOR_ASSET = 'major_asset',
  RWA = 'rwa',
  // Request-only filter for GET /tokens: tokens submitted by allowlisted
  // integrators. Never present in a token's `tags`.
  EXTERNAL_DISCOVERY = 'external_discovery',
  // Legacy tags
  SUPERTOKEN = 'supertoken',
  TESTNET = 'testnet',
}
