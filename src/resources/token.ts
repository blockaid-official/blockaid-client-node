// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as EvmAPI from './evm/evm';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

export class Token extends APIResource {
  /**
   * Report for misclassification of a token.
   *
   * @deprecated
   */
  report(body: TokenReportParams, options?: RequestOptions): APIPromise<unknown> {
    return this._client.post('/v0/token/report', { body, ...options });
  }

  /**
   * Gets a token address and scan the token to identify any indication of malicious
   * behavior
   *
   * @example
   * ```ts
   * const response = await client.token.scan({
   *   address: '0x66587563e933bbf3974b89156b47bb82b921eb35',
   *   chain: 'ethereum',
   * });
   * ```
   */
  scan(body: TokenScanParams, options?: RequestOptions): APIPromise<TokenScanResponse> {
    return this._client.post('/v0/token/scan', { body, ...options });
  }
}

export interface FinancialStats {
  /**
   * Percentage of token currently held by bundlers: wallets that bought in the same
   * pool in the same second, at any point in the token's life-cycle. Currently
   * available for Solana only.
   */
  bundlers_holding_percentage?: number | null;

  /**
   * Token liquidity burned percentage
   */
  burned_liquidity_percentage?: number | null;

  /**
   * Percentage of token's supply held in known developer wallets (0.0 to 100.0)
   */
  dev_holding_percentage?: number | null;

  /**
   * Amount of token holders
   */
  holders_count?: number | null;

  /**
   * Percentage of token's supply _currently_ held by sniper bots (0.0 to 100.0).
   * Currently available for Solana only.
   */
  initial_snipers_holding_percentage?: number | null;

  /**
   * Percentage of supply that is currently held by insiders - defined as wallets
   * exhibiting early acquisition behaviors typically associated with insider
   * activity.
   */
  insiders_holding_percentage?: number | null;

  /**
   * Token liquidity locked percentage
   */
  locked_liquidity_percentage?: number | null;

  /**
   * Token markets/pools
   */
  markets?: Array<TokenMarket>;

  /**
   * Percentage of token's supply _initially_ held by sniper bots (0.0 to 100.0).
   * Currently available for Solana only.
   */
  snipers_holding_percentage?: number | null;

  /**
   * token supply
   */
  supply?: number | null;

  /**
   * Top token holders
   */
  top_holders?: Array<TopHolder>;

  /**
   * Total reserve in USD
   */
  total_reserve_in_usd?: number | null;

  /**
   * token price in USD
   */
  usd_price_per_unit?: number | null;
}

export type MarketType = 'BONDING_CURVE' | 'AMM' | 'UNKNOWN';

export interface TokenMarket {
  address: string;

  base_token: string;

  market_name: string;

  market_type: MarketType;

  pair_name: string;

  quote_token: string;

  reserve_in_usd: number;
}

export interface TopHolder {
  /**
   * Address
   */
  address?: string | null;

  /**
   * Holding position out of total token liquidity
   */
  holding_percentage?: number | null;

  label?: TopHolderLabel | null;

  name?: string | null;
}

export type TopHolderLabel = 'market' | 'locker' | 'wallet' | 'contract' | 'program';

export type TokenReportResponse = unknown;

export interface TokenScanResponse {
  /**
   * Token address to validate (EVM / Solana)
   */
  address: string;

  /**
   * Dictionary of detected attacks found during the scan
   */
  attack_types: { [key: string]: TokenScanResponse.AttackTypes };

  /**
   * Blockchain network
   */
  chain: EvmAPI.TokenScanSupportedChain;

  /**
   * Fees associated with the token
   */
  fees: TokenScanResponse.Fees;

  /**
   * financial stats of the token
   */
  financial_stats: FinancialStats;

  /**
   * Score between 0 to 1 (double)
   */
  malicious_score: string;

  /**
   * Metadata of the token
   */
  metadata:
    | TokenScanResponse.SolanaMetadata
    | TokenScanResponse.BitcoinMetadataToken
    | TokenScanResponse.EvmMetadataToken;

  /**
   * General indication
   */
  result_type: 'Benign' | 'Warning' | 'Malicious' | 'Spam';

  /**
   * Trading limits of the token
   */
  trading_limits: TokenScanResponse.TradingLimits;

  /**
   * List of features associated with the token. See
   * [Red Signal Features](/api-reference/end-user-protection/token-scanning/parse-security-risk-and-context#red-signal-features),
   * [Green Signal Features](/api-reference/end-user-protection/token-scanning/parse-security-risk-and-context#green-signal-features),
   * and
   * [Info Features](/api-reference/end-user-protection/token-scanning/parse-security-risk-and-context#info-features)
   * for the full feature ID catalog.
   */
  features?: Array<TokenScanResponse.Feature>;
}

export namespace TokenScanResponse {
  export interface AttackTypes {
    /**
     * Score between 0 to 1 (double) that indicates the assurance this attack happened
     */
    score: string;

    /**
     * Object contains an extra information related to the attack
     */
    features?: unknown;

    /**
     * If score is higher or equal to this field, the token is using this attack type
     */
    threshold?: string;
  }

  /**
   * Fees associated with the token
   */
  export interface Fees {
    /**
     * Buy fee of the token
     */
    buy?: number | null;

    /**
     * Sell fee of the token
     */
    sell?: number | null;

    /**
     * Transfer fee of the token
     */
    transfer?: number | null;

    /**
     * The maximum value that a transfer fee will cost
     */
    transfer_fee_max_amount?: number | null;
  }

  export interface SolanaMetadata {
    /**
     * Contract balance
     */
    contract_balance?: SolanaMetadata.ContractBalance | null;

    /**
     * Contract deploy date
     */
    creation_timestamp?: string | null;

    /**
     * Decimals of the token
     */
    decimals?: number | null;

    /**
     * Address of the deployer of the fungible token
     */
    deployer?: string | null;

    /**
     * Contract creator balance
     */
    deployer_balance?: SolanaMetadata.DeployerBalance | null;

    /**
     * Description of the token
     */
    description?: string | null;

    /**
     * social links of the token
     */
    external_links?: SolanaMetadata.ExternalLinks;

    /**
     * Solana token freeze authority account
     */
    freeze_authority?: string | null;

    /**
     * URL of the token image
     */
    image_url?: string | null;

    /**
     * List of tokens that this token is impersonating, if detected as an impersonator
     */
    impersonation_targets?: Array<SolanaMetadata.ImpersonationTarget> | null;

    /**
     * Malicious urls associated with the token
     */
    malicious_urls?: Array<string> | null;

    /**
     * Solana token mint authority account
     */
    mint_authority?: string | null;

    /**
     * Name of the token
     */
    name?: string | null;

    /**
     * Contract owner address
     */
    owner?: string | null;

    /**
     * Contract owner balance
     */
    owner_balance?: SolanaMetadata.OwnerBalance | null;

    /**
     * Solana token permanent delegate account
     */
    permanent_delegate?: string | null;

    /**
     * Symbol of the token
     */
    symbol?: string | null;

    /**
     * Address of the token creation initiator, only set if the tokens was created by a
     * well known token launch platform
     */
    token_creation_initiator?: string | null;

    /**
     * Type of the token
     */
    type?: string | null;

    /**
     * Solana token update authority account
     */
    update_authority?: string | null;

    /**
     * Urls associated with the token
     */
    urls?: Array<string> | null;
  }

  export namespace SolanaMetadata {
    /**
     * Contract balance
     */
    export interface ContractBalance {
      amount?: number | null;

      amount_wei?: string | null;
    }

    /**
     * Contract creator balance
     */
    export interface DeployerBalance {
      amount?: number | null;

      amount_wei?: string | null;
    }

    /**
     * social links of the token
     */
    export interface ExternalLinks {
      homepage?: string | null;

      telegram_channel_id?: string | null;

      twitter_page?: string | null;
    }

    export interface ImpersonationTarget {
      /**
       * Address of the token being impersonated
       */
      address: string;

      /**
       * Blockchain network of the target token
       */
      chain: string;

      /**
       * Name of the token being impersonated
       */
      name?: string | null;

      /**
       * Source of the impersonation match
       */
      source?: 'TOP_TOKEN' | 'USER_DEFINED' | null;

      /**
       * Symbol of the token being impersonated
       */
      symbol?: string | null;
    }

    /**
     * Contract owner balance
     */
    export interface OwnerBalance {
      amount?: number | null;

      amount_wei?: string | null;
    }
  }

  export interface BitcoinMetadataToken {
    /**
     * The unique ID for the Rune
     */
    id?: string | null;

    /**
     * Decimals of the token
     */
    decimals?: number | null;

    /**
     * The formatted name of the rune, with spacers
     */
    formatted_name?: string | null;

    /**
     * Name of the token
     */
    name?: string | null;

    /**
     * The rune's unique sequential number.
     */
    number?: number | null;

    /**
     * Symbol of the token
     */
    symbol?: string | null;

    /**
     * Type of the token
     */
    type?: string | null;
  }

  export interface EvmMetadataToken {
    /**
     * Contract balance
     */
    contract_balance?: EvmMetadataToken.ContractBalance | null;

    /**
     * Contract deploy date
     */
    creation_timestamp?: string | null;

    /**
     * Decimals of the token
     */
    decimals?: number | null;

    /**
     * Address of the deployer of the fungible token
     */
    deployer?: string | null;

    /**
     * Contract creator balance
     */
    deployer_balance?: EvmMetadataToken.DeployerBalance | null;

    /**
     * Description of the token
     */
    description?: string | null;

    /**
     * social links of the token
     */
    external_links?: EvmMetadataToken.ExternalLinks;

    /**
     * URL of the token image
     */
    image_url?: string | null;

    /**
     * List of tokens that this token is impersonating, if detected as an impersonator
     */
    impersonation_targets?: Array<EvmMetadataToken.ImpersonationTarget> | null;

    /**
     * Malicious urls associated with the token
     */
    malicious_urls?: Array<string> | null;

    /**
     * Name of the token
     */
    name?: string | null;

    /**
     * Contract owner address
     */
    owner?: string | null;

    /**
     * Contract owner balance
     */
    owner_balance?: EvmMetadataToken.OwnerBalance | null;

    /**
     * Symbol of the token
     */
    symbol?: string | null;

    /**
     * Address of the token creation initiator, only set if the tokens was created by a
     * well known token launch platform
     */
    token_creation_initiator?: string | null;

    /**
     * Type of the token
     */
    type?: string | null;

    /**
     * Urls associated with the token
     */
    urls?: Array<string> | null;
  }

  export namespace EvmMetadataToken {
    /**
     * Contract balance
     */
    export interface ContractBalance {
      amount?: number | null;

      amount_wei?: string | null;
    }

    /**
     * Contract creator balance
     */
    export interface DeployerBalance {
      amount?: number | null;

      amount_wei?: string | null;
    }

    /**
     * social links of the token
     */
    export interface ExternalLinks {
      homepage?: string | null;

      telegram_channel_id?: string | null;

      twitter_page?: string | null;
    }

    export interface ImpersonationTarget {
      /**
       * Address of the token being impersonated
       */
      address: string;

      /**
       * Blockchain network of the target token
       */
      chain: string;

      /**
       * Name of the token being impersonated
       */
      name?: string | null;

      /**
       * Source of the impersonation match
       */
      source?: 'TOP_TOKEN' | 'USER_DEFINED' | null;

      /**
       * Symbol of the token being impersonated
       */
      symbol?: string | null;
    }

    /**
     * Contract owner balance
     */
    export interface OwnerBalance {
      amount?: number | null;

      amount_wei?: string | null;
    }
  }

  /**
   * Trading limits of the token
   */
  export interface TradingLimits {
    /**
     * Max amount that can be bought at once
     */
    max_buy?: TradingLimits.MaxBuy | null;

    /**
     * Max amount that can be held by a single address
     */
    max_holding?: TradingLimits.MaxHolding | null;

    /**
     * Max amount that can be sold at once
     */
    max_sell?: TradingLimits.MaxSell | null;

    /**
     * Maximum amount of the token that can be sold in a block
     */
    sell_limit_per_block?: TradingLimits.SellLimitPerBlock | null;
  }

  export namespace TradingLimits {
    /**
     * Max amount that can be bought at once
     */
    export interface MaxBuy {
      amount?: number | null;

      amount_wei?: string | null;
    }

    /**
     * Max amount that can be held by a single address
     */
    export interface MaxHolding {
      amount?: number | null;

      amount_wei?: string | null;
    }

    /**
     * Max amount that can be sold at once
     */
    export interface MaxSell {
      amount?: number | null;

      amount_wei?: string | null;
    }

    /**
     * Maximum amount of the token that can be sold in a block
     */
    export interface SellLimitPerBlock {
      amount?: number | null;

      amount_wei?: string | null;
    }
  }

  export interface Feature {
    /**
     * Description of the feature
     */
    description: string;

    /**
     * Feature identifier
     */
    feature_id:
      | 'VERIFIED_CONTRACT'
      | 'UNVERIFIED_CONTRACT'
      | 'HIGH_TRADE_VOLUME'
      | 'MARKET_PLACE_SALES_HISTORY'
      | 'HIGH_REPUTATION_TOKEN'
      | 'ONCHAIN_ACTIVITY_VALIDATOR'
      | 'STATIC_CODE_SIGNATURE'
      | 'KNOWN_MALICIOUS'
      | 'IS_EOA'
      | 'IS_CONTRACT'
      | 'ERC20_CONTRACT'
      | 'TRUSTED_CONTRACT'
      | 'BENIGN_CREATOR'
      | 'METADATA'
      | 'AIRDROP_PATTERN'
      | 'IMPERSONATOR'
      | 'INORGANIC_VOLUME'
      | 'DYNAMIC_ANALYSIS'
      | 'CONCENTRATED_SUPPLY_DISTRIBUTION'
      | 'HONEYPOT'
      | 'INSUFFICIENT_LOCKED_LIQUIDITY'
      | 'UNSTABLE_TOKEN_PRICE'
      | 'RUGPULL'
      | 'KNOWN_RUGPULL_CODE_PATTERN'
      | 'WASH_TRADING'
      | 'CONSUMER_OVERRIDE'
      | 'INAPPROPRIATE_CONTENT'
      | 'HIGH_TRANSFER_FEE'
      | 'HIGH_BUY_FEE'
      | 'HIGH_SELL_FEE'
      | 'UNSELLABLE_TOKEN'
      | 'IS_MINTABLE'
      | 'MODIFIABLE_TAXES'
      | 'CAN_BLACKLIST'
      | 'CAN_WHITELIST'
      | 'HAS_TRADING_COOLDOWN'
      | 'EXTERNAL_FUNCTIONS'
      | 'HIDDEN_OWNER'
      | 'TRANSFER_PAUSEABLE'
      | 'OWNERSHIP_RENOUNCED'
      | 'OWNER_CAN_CHANGE_BALANCE'
      | 'PROXY_CONTRACT'
      | 'SIMILAR_MALICIOUS_CONTRACT'
      | 'IMPERSONATOR_SENSITIVE_ASSET'
      | 'IMPERSONATOR_HIGH_CONFIDENCE'
      | 'IMPERSONATOR_MEDIUM_CONFIDENCE'
      | 'IMPERSONATOR_LOW_CONFIDENCE'
      | 'IMPERSONATION_PROTECTED'
      | 'FAKE_VOLUME'
      | 'HIDDEN_SUPPLY_BY_KEY_HOLDER'
      | 'FAKE_TRADE_MAKER_COUNT'
      | 'TRANSFER_FROM_REVERTS'
      | 'OFFENSIVE_TOKEN_METADATA'
      | 'LISTED_ON_CENTRALIZED_EXCHANGE'
      | 'SANCTIONED_CREATOR'
      | 'SPAM_TEXT'
      | 'BONDING_CURVE_TOKEN'
      | 'HEAVILY_SNIPED'
      | 'SOLANA_TOKEN_2022'
      | 'POST_DUMP'
      | 'DEX_PAID'
      | 'LOW_REPUTATION_CREATOR'
      | 'SNIPE_AT_MINT'
      | 'TRANSFER_HOOK_ENABLED'
      | 'CONFIDENTIAL_TRANSFERS_ENABLED'
      | 'NON_TRANSERABLE'
      | 'TOKEN_BACKDOOR'
      | 'CREATED_VIA_LAUNCHPAD'
      | 'COMPROMISED_TOKEN'
      | 'LONG_FUND_TRAIL'
      | 'METADATA_PROMPT_INJECTION'
      | 'RWA_TOKEN';

    /**
     * Type of the feature
     */
    type: 'Benign' | 'Info' | 'Warning' | 'Malicious';
  }
}

export interface TokenReportParams {
  /**
   * Details about the report.
   */
  details: string;

  /**
   * The event type of the report. Could be `FALSE_POSITIVE` or `FALSE_NEGATIVE`.
   */
  event: 'FALSE_POSITIVE' | 'FALSE_NEGATIVE';

  /**
   * Parameters identifying the token to report, provided either as token details
   * (address and chain) or as a request ID from a previous scan.
   */
  report: TokenReportParams.ParamReportTokenReportParams | TokenReportParams.RequestIDReport;
}

export namespace TokenReportParams {
  export interface ParamReportTokenReportParams {
    params: ParamReportTokenReportParams.Params;

    type: 'params';
  }

  export namespace ParamReportTokenReportParams {
    export interface Params {
      /**
       * The address of the token to report on.
       */
      address: string;

      /**
       * The chain name
       */
      chain: EvmAPI.TokenScanSupportedChain;
    }
  }

  export interface RequestIDReport {
    /**
     * The request ID of a previous request. This can be found in the value of the
     * `x-request-id` field in the headers of the response of the previous request. For
     * instance: `6c3cf6c1-a80d-4927-91b9-03d841ea61fe`.
     */
    request_id: string;

    /**
     * The type identifier indicating that a request ID from a previous scan is being
     * used.
     */
    type: 'request_id';
  }
}

export interface TokenScanParams {
  /**
   * Token address to validate (EVM / Solana / Stellar / Starknet)
   */
  address: string;

  /**
   * The chain name
   */
  chain: EvmAPI.TokenScanSupportedChain;

  /**
   * Optional token metadata context (e.g., source/integration hints) used to enrich
   * results.
   */
  metadata?: TokenScanParams.Metadata;

  /**
   * The ID of the specific NFT within an ERC-721 or ERC-1155 collection.
   */
  token_id?: number | null;
}

export namespace TokenScanParams {
  /**
   * Optional token metadata context (e.g., source/integration hints) used to enrich
   * results.
   */
  export interface Metadata {
    /**
     * cross reference transaction against the domain.
     */
    domain?: string | null;
  }
}

export declare namespace Token {
  export {
    type FinancialStats as FinancialStats,
    type MarketType as MarketType,
    type TokenMarket as TokenMarket,
    type TopHolder as TopHolder,
    type TopHolderLabel as TopHolderLabel,
    type TokenReportResponse as TokenReportResponse,
    type TokenScanResponse as TokenScanResponse,
    type TokenReportParams as TokenReportParams,
    type TokenScanParams as TokenScanParams,
  };
}
