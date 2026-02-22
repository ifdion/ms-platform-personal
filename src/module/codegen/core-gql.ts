export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Map: { input: any; output: any; }
};

export type AcceptCollectionInvitationInput = {
  token: Scalars['String']['input'];
};

export type AcceptInvitationResponse = {
  __typename?: 'AcceptInvitationResponse';
  collectionName?: Maybe<Scalars['String']['output']>;
  collectionUuid?: Maybe<Scalars['String']['output']>;
  errorMessage?: Maybe<Scalars['String']['output']>;
  isSuccess: Scalars['Boolean']['output'];
  member?: Maybe<CollectionMember>;
};

export type Activity = {
  __typename?: 'Activity';
  cityName?: Maybe<Scalars['String']['output']>;
  cityUUID?: Maybe<Scalars['String']['output']>;
  createdDate?: Maybe<Scalars['Int']['output']>;
  disctricName?: Maybe<Scalars['String']['output']>;
  districtUUID?: Maybe<Scalars['String']['output']>;
  maxPrice?: Maybe<Scalars['Int']['output']>;
  minPrice?: Maybe<Scalars['Int']['output']>;
  originId?: Maybe<Scalars['String']['output']>;
  priceType?: Maybe<Scalars['Int']['output']>;
  property?: Maybe<Property>;
  propertyType?: Maybe<Scalars['Int']['output']>;
  rentType?: Maybe<Scalars['Int']['output']>;
  userUuid?: Maybe<Scalars['String']['output']>;
};

export type ActivityLocation = {
  __typename?: 'ActivityLocation';
  name?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export type AddCollectionNoteInput = {
  collectionUuid: Scalars['String']['input'];
  content: Scalars['String']['input'];
  listingUuid: Scalars['String']['input'];
};

export type AddMortgageByAgentRequest = {
  enquiriesUuid: Scalars['String']['input'];
  status?: InputMaybe<EnumStatusConsumerMortgage>;
  userBankAccountUuid: Scalars['String']['input'];
};

export type AddMortgageByAgentResponse = {
  __typename?: 'AddMortgageByAgentResponse';
  createdDate: Scalars['Int']['output'];
  enquiriesUuid: Scalars['String']['output'];
  status?: Maybe<EnumStatusConsumerMortgage>;
  updatedDate?: Maybe<Scalars['Int']['output']>;
  userBankAccountUuid: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type AddNoteResponse = {
  __typename?: 'AddNoteResponse';
  errorMessage?: Maybe<Scalars['String']['output']>;
  isSuccess: Scalars['Boolean']['output'];
  note?: Maybe<CollectionComment>;
};

export type AddUserBankAccountRequest = {
  bank?: InputMaybe<Scalars['String']['input']>;
  bankAccountName?: InputMaybe<Scalars['String']['input']>;
  bankAccountNumber?: InputMaybe<Scalars['String']['input']>;
  isDefault: Scalars['Boolean']['input'];
  originId: Scalars['String']['input'];
};

export type AddUserBankAccountResponse = {
  __typename?: 'AddUserBankAccountResponse';
  bank?: Maybe<Scalars['String']['output']>;
  bankAccountName?: Maybe<Scalars['String']['output']>;
  bankAccountNumber?: Maybe<Scalars['String']['output']>;
  createdDate: Scalars['String']['output'];
  isDefault: Scalars['Boolean']['output'];
  originId: Scalars['String']['output'];
  updatedDate?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export type AddUserDreamhomeRequest = {
  consent?: InputMaybe<Scalars['Boolean']['input']>;
  data: Scalars['String']['input'];
};

export type AddUserDreamhomeResponse = {
  __typename?: 'AddUserDreamhomeResponse';
  isSuccess: Scalars['Boolean']['output'];
  userDreamhome?: Maybe<UserDreamhome>;
};

export type AdditionalRentType = {
  __typename?: 'AdditionalRentType';
  isActive: Scalars['Boolean']['output'];
  key: EnumRentType;
  rentType: Scalars['Int']['output'];
};

export type AdjacentCollection = {
  __typename?: 'AdjacentCollection';
  next?: Maybe<ListingCollection>;
  previous?: Maybe<ListingCollection>;
};

/**
 * Represents qualitative insight of user's affordability level
 * based on ratio between installment and income after existing loans.
 */
export enum AffordabilityInsight {
  /**
   * Monthly installment is between >25%–40% of (monthly income - existing installments).
   * Considered risky; high debt-to-income ratio.
   */
  Risky = 'RISKY',
  /**
   * Monthly installment is between >15%–25% of (monthly income - existing installments).
   * Considered safe and financially stable.
   */
  Safe = 'SAFE',
  /**
   * Monthly installment is between 10%–15% of (monthly income - existing installments).
   * Indicates very low risk of over-leverage.
   */
  VerySafe = 'VERY_SAFE'
}

export type AgentAccessCheckRequest = {
  originId: Scalars['String']['input'];
};

export type AgentAccessCheckResponse = {
  __typename?: 'AgentAccessCheckResponse';
  isSmartVideoAllowed?: Maybe<Scalars['Boolean']['output']>;
  originId: Scalars['String']['output'];
  smartVideo?: Maybe<SmartVideo>;
};

export type AgentAward = {
  __typename?: 'AgentAward';
  awardName: Scalars['String']['output'];
  awardType?: Maybe<EnumAwardType>;
  emblemUrl: Scalars['String']['output'];
  location?: Maybe<AgentAwardLocation>;
  /** The award period in YYYY-MM-DD format, e.g., 2025-01-31. */
  period?: Maybe<Scalars['String']['output']>;
  /**
   * The rank reflects the award type
   * A higher rank value indicates a higher priority.
   */
  rank: Scalars['Int']['output'];
};

export type AgentAwardLocation = {
  __typename?: 'AgentAwardLocation';
  cityId?: Maybe<Scalars['Int']['output']>;
  cityUuid?: Maybe<Scalars['String']['output']>;
  countryId?: Maybe<Scalars['Int']['output']>;
  countryUuid?: Maybe<Scalars['String']['output']>;
  districtId?: Maybe<Scalars['Int']['output']>;
  districtUuid?: Maybe<Scalars['String']['output']>;
  provinceId?: Maybe<Scalars['Int']['output']>;
  provinceUuid?: Maybe<Scalars['String']['output']>;
};

export type AgentSocialMedia = {
  __typename?: 'AgentSocialMedia';
  facebook?: Maybe<Scalars['String']['output']>;
  instagram?: Maybe<Scalars['String']['output']>;
  link?: Maybe<Scalars['String']['output']>;
  linkedin?: Maybe<Scalars['String']['output']>;
  twitter?: Maybe<Scalars['String']['output']>;
  youtube?: Maybe<Scalars['String']['output']>;
};

export type AggCitySpecialist = {
  __typename?: 'AggCitySpecialist';
  count?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export type AggPropertySpecialist = {
  __typename?: 'AggPropertySpecialist';
  count?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export enum AllocationType {
  BusinessCapital = 'BUSINESS_CAPITAL',
  EducationPurpose = 'EDUCATION_PURPOSE',
  HomePurchase = 'HOME_PURCHASE',
  MedicalExpenses = 'MEDICAL_EXPENSES'
}

/** Single entry in the amortization schedule for one month. */
export type AmortizationScheduleEntry = {
  __typename?: 'AmortizationScheduleEntry';
  /** Interest payment for this month */
  interestPayment: MortgageFormattedValue;
  /** Month number (1-based) */
  month: Scalars['Int']['output'];
  /** Month and year label (e.g., "Januari 2026") */
  periodLabel: Scalars['String']['output'];
  /** Principal payment for this month */
  principalPayment: MortgageFormattedValue;
  /** Interest rate applied in this month (percentage) */
  rate: Scalars['Float']['output'];
  /** Remaining principal balance after this payment */
  remainingPrincipal: MortgageFormattedValue;
  /** Total payment for this month (principal + interest) */
  totalPayment: MortgageFormattedValue;
  /** Year of this month (1-based) */
  year: Scalars['Int']['output'];
};

/** Summary of the amortization schedule. */
export type AmortizationSummary = {
  __typename?: 'AmortizationSummary';
  /** Loan principal amount */
  loanAmount: MortgageFormattedValue;
  /** Rate configuration used */
  rateConfig: MortgageRateConfig;
  /** Tenor in months */
  tenorMonths: Scalars['Int']['output'];
  /** Tenor in years */
  tenorYears: Scalars['Int']['output'];
  /** Total interest over loan lifetime */
  totalInterest: MortgageFormattedValue;
  /** Total payment (principal + interest) */
  totalPayment: MortgageFormattedValue;
};

export type AreaSpecialist = {
  __typename?: 'AreaSpecialist';
  agent: User;
  organization: Organization;
};

export type Article = {
  __typename?: 'Article';
  authorName?: Maybe<Scalars['String']['output']>;
  cover: ArticleCover;
  id: Scalars['Int']['output'];
  kind: Scalars['String']['output'];
  snippet?: Maybe<Scalars['String']['output']>;
  time?: Maybe<Time>;
  title: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type ArticleCover = {
  __typename?: 'ArticleCover';
  media?: Maybe<ArticleCoverMedia>;
};

export type ArticleCoverMedia = {
  __typename?: 'ArticleCoverMedia';
  type: Scalars['String']['output'];
  url: Scalars['String']['output'];
  urlTemplate: Scalars['String']['output'];
};

/** Represents the auction information of a listing */
export type AuctionInfo = {
  __typename?: 'AuctionInfo';
  auctionAdmin?: Maybe<Scalars['String']['output']>;
  auctionDate?: Maybe<Scalars['String']['output']>;
  auctionEndDate?: Maybe<Scalars['String']['output']>;
  auctionLocation?: Maybe<Scalars['String']['output']>;
  /** deprecated: Use `auctionStartDate` and `auctionEndDate` instead. */
  auctionStartDate?: Maybe<Scalars['String']['output']>;
  /** deprecated: Use price.marketPrice instead */
  auction_discount_price?: Maybe<Scalars['Float']['output']>;
  auction_starting_price?: Maybe<Scalars['Float']['output']>;
  minBid?: Maybe<Scalars['Float']['output']>;
};

export enum AuctionStatus {
  Ended = 'ENDED',
  Ongoing = 'ONGOING',
  Upcoming = 'UPCOMING'
}

export type AverageAggregationRequest = {
  field: EnumAggregationField;
};

export type AverageAggregationResponse = {
  __typename?: 'AverageAggregationResponse';
  field: EnumAggregationField;
  results: Scalars['Float']['output'];
};

export type AwardResponse = {
  __typename?: 'AwardResponse';
  awardType: EnumAwardType;
  cityUuid?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['Int']['output'];
  createdBy: Scalars['String']['output'];
  districtUuid?: Maybe<Scalars['String']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  originId?: Maybe<Scalars['String']['output']>;
  period: Scalars['String']['output'];
  provinceUuid?: Maybe<Scalars['String']['output']>;
  removedAt?: Maybe<Scalars['Int']['output']>;
  removedBy?: Maybe<Scalars['String']['output']>;
  status: EnumStatusAward;
  updatedAt?: Maybe<Scalars['Int']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export type Bank = {
  __typename?: 'Bank';
  about: Scalars['String']['output'];
  bankFlags: BankFlags;
  bankMetaData?: Maybe<BankMetaData>;
  bankName: Scalars['String']['output'];
  createdBy: Scalars['String']['output'];
  createdTime: Scalars['Int']['output'];
  floatingRate?: Maybe<Scalars['Float']['output']>;
  imageLink: Scalars['String']['output'];
  loanPrograms?: Maybe<Array<BankLoanProgram>>;
  position: Scalars['Int']['output'];
  removedBy?: Maybe<Scalars['String']['output']>;
  removedTime?: Maybe<Scalars['Int']['output']>;
  slug: Scalars['String']['output'];
  status: RecordStatus;
  updatedBy?: Maybe<Scalars['String']['output']>;
  updatedTime?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
};


export type BankLoanProgramsArgs = {
  filter?: InputMaybe<BankProgramFilterRequest>;
};

export type BankBanner = {
  __typename?: 'BankBanner';
  desktopBackground?: Maybe<Scalars['String']['output']>;
  desktopKeyVisual?: Maybe<Scalars['String']['output']>;
  mobile?: Maybe<Scalars['String']['output']>;
  subtitle?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type BankBannerInput = {
  desktopBackground?: InputMaybe<Scalars['String']['input']>;
  desktopKeyVisual?: InputMaybe<Scalars['String']['input']>;
  mobile?: InputMaybe<Scalars['String']['input']>;
  subtitle?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
};

/** CTA type variants for Bank & Media campaign */
export enum BankCtaKind {
  Enquiry = 'ENQUIRY',
  Redirection = 'REDIRECTION'
}

export type BankCampaignCta = {
  __typename?: 'BankCampaignCTA';
  /** URL to the bank logo image */
  bankLogo: Scalars['String']['output'];
  /** Display name of the partner bank (e.g. "Bank BTN") */
  bankName: Scalars['String']['output'];
  /** Branding colors used in the campaign (for background/button theming) */
  color?: Maybe<BankColor>;
  /** CTA type selection: enquiry form or redirection link */
  ctaType: BankCtaKind;
  /** Optional: the Strapi bank ID */
  id?: Maybe<Scalars['String']['output']>;
  /** Optional redirect URL (used only if ctaType = REDIRECTION) */
  redirectUrl?: Maybe<Scalars['String']['output']>;
  /** Optional variant texts for desktop and msite */
  textDesktop?: Maybe<Scalars['String']['output']>;
  textMsite?: Maybe<Scalars['String']['output']>;
};

export type BankColor = {
  __typename?: 'BankColor';
  /** Main branding color, e.g. primary bank color */
  main?: Maybe<Scalars['String']['output']>;
  /** Secondary accent color */
  secondary?: Maybe<Scalars['String']['output']>;
};

export type BankColors = {
  __typename?: 'BankColors';
  cta?: Maybe<Scalars['String']['output']>;
  main: Scalars['String']['output'];
  secondary?: Maybe<Scalars['String']['output']>;
};

export type BankColorsInput = {
  cta?: InputMaybe<Scalars['String']['input']>;
  main: Scalars['String']['input'];
  secondary?: InputMaybe<Scalars['String']['input']>;
};

export type BankFilterRequest = {
  isDefaultAffordability?: InputMaybe<Scalars['Boolean']['input']>;
  isDefaultOnSyariahPage?: InputMaybe<Scalars['Boolean']['input']>;
  isDefaultSimulation?: InputMaybe<Scalars['Boolean']['input']>;
  isHighlight?: InputMaybe<Scalars['Boolean']['input']>;
  isHighlightOnSyariahPage?: InputMaybe<Scalars['Boolean']['input']>;
  isNonBank?: InputMaybe<Scalars['Boolean']['input']>;
  isPartnership?: InputMaybe<Scalars['Boolean']['input']>;
  isSyariah?: InputMaybe<Scalars['Boolean']['input']>;
  search?: InputMaybe<Scalars['String']['input']>;
  slugs?: InputMaybe<Array<Scalars['String']['input']>>;
  status?: InputMaybe<RecordStatus>;
  useCalculator?: InputMaybe<Scalars['Boolean']['input']>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type BankFlags = {
  __typename?: 'BankFlags';
  isDefaultAffordability: Scalars['Boolean']['output'];
  isDefaultOnSyariahPage: Scalars['Boolean']['output'];
  isDefaultSimulation: Scalars['Boolean']['output'];
  isHighlight: Scalars['Boolean']['output'];
  isHighlightOnSyariahPage: Scalars['Boolean']['output'];
  isNonBank: Scalars['Boolean']['output'];
  isPartnership: Scalars['Boolean']['output'];
  isSyariah: Scalars['Boolean']['output'];
  useCalculator: Scalars['Boolean']['output'];
};

export type BankFlagsInput = {
  isDefaultAffordability: Scalars['Boolean']['input'];
  isDefaultOnSyariahPage: Scalars['Boolean']['input'];
  isDefaultSimulation: Scalars['Boolean']['input'];
  isHighlight: Scalars['Boolean']['input'];
  isHighlightOnSyariahPage: Scalars['Boolean']['input'];
  isNonBank: Scalars['Boolean']['input'];
  isPartnership: Scalars['Boolean']['input'];
  isSyariah: Scalars['Boolean']['input'];
  useCalculator: Scalars['Boolean']['input'];
};

export type BankLoanProgram = {
  __typename?: 'BankLoanProgram';
  bank: Bank;
  bankUuid: Scalars['String']['output'];
  collateralPercent?: Maybe<Scalars['Float']['output']>;
  createdBy: Scalars['String']['output'];
  createdTime: Scalars['Int']['output'];
  fixYear?: Maybe<Scalars['Int']['output']>;
  fixedRate?: Maybe<Scalars['Float']['output']>;
  loanMax?: Maybe<Scalars['Float']['output']>;
  loanMin?: Maybe<Scalars['Float']['output']>;
  maxTenor?: Maybe<Scalars['Int']['output']>;
  minTenor?: Maybe<Scalars['Int']['output']>;
  position: Scalars['Int']['output'];
  programFlags: BankLoanProgramFlags;
  programMetaData?: Maybe<BankLoanProgramMetaData>;
  programName: Scalars['String']['output'];
  programType: ProgramType;
  removedBy?: Maybe<Scalars['String']['output']>;
  removedTime?: Maybe<Scalars['Int']['output']>;
  status: RecordStatus;
  updatedBy?: Maybe<Scalars['String']['output']>;
  updatedTime?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
};

export type BankLoanProgramFilterRequest = {
  bankUuid?: InputMaybe<Scalars['String']['input']>;
  bankUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  isDefaultAffordability?: InputMaybe<Scalars['Boolean']['input']>;
  isDefaultSimulation?: InputMaybe<Scalars['Boolean']['input']>;
  isDefaultSimulationOnPropertyPage?: InputMaybe<Scalars['Boolean']['input']>;
  programTypes?: InputMaybe<Array<ProgramType>>;
  search?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<RecordStatus>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type BankLoanProgramFlags = {
  __typename?: 'BankLoanProgramFlags';
  isDefaultAffordability: Scalars['Boolean']['output'];
  isDefaultSimulation: Scalars['Boolean']['output'];
  isDefaultSimulationOnPropertyPage: Scalars['Boolean']['output'];
};

export type BankLoanProgramFlagsInput = {
  isDefaultAffordability: Scalars['Boolean']['input'];
  isDefaultSimulation: Scalars['Boolean']['input'];
  isDefaultSimulationOnPropertyPage: Scalars['Boolean']['input'];
};

export type BankLoanProgramMetaData = {
  __typename?: 'BankLoanProgramMetaData';
  allocationTypes?: Maybe<Array<AllocationType>>;
  collateralTypes?: Maybe<Array<CollateralType>>;
  tieredPeriods?: Maybe<Array<TieredPeriod>>;
};

export type BankLoanProgramMetaDataInput = {
  allocationTypes?: InputMaybe<Array<AllocationType>>;
  collateralTypes?: InputMaybe<Array<CollateralType>>;
  tieredPeriods?: InputMaybe<Array<TieredPeriodInput>>;
};

export enum BankLoanProgramSort {
  CreatedTimeAsc = 'CREATED_TIME_ASC',
  CreatedTimeDesc = 'CREATED_TIME_DESC',
  Position = 'POSITION',
  ProgramNameAsc = 'PROGRAM_NAME_ASC',
  ProgramNameDesc = 'PROGRAM_NAME_DESC',
  UpdatedTimeAsc = 'UPDATED_TIME_ASC',
  UpdatedTimeDesc = 'UPDATED_TIME_DESC'
}

/** Bank loan program with pre-calculated simulation result. */
export type BankLoanProgramWithSimulation = {
  __typename?: 'BankLoanProgramWithSimulation';
  /** Program information */
  program: BankLoanProgram;
  /** Simulation result for the requested tenor and property price */
  simulation: ProgramSimulationResult;
};

export type BankMetaData = {
  __typename?: 'BankMetaData';
  banner?: Maybe<BankBanner>;
  colors?: Maybe<BankColors>;
  highlightText?: Maybe<Scalars['String']['output']>;
  whatsappNumber?: Maybe<Scalars['String']['output']>;
};

export type BankMetaDataInput = {
  banner?: InputMaybe<BankBannerInput>;
  colors?: InputMaybe<BankColorsInput>;
  highlightText?: InputMaybe<Scalars['String']['input']>;
  whatsappNumber?: InputMaybe<Scalars['String']['input']>;
};

export type BankProgramFilterRequest = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  types?: InputMaybe<Array<ProgramType>>;
};

/** Sort options for bank program simulation results. */
export enum BankProgramSimulationSort {
  /** Sort alphabetically by bank name (A-Z). */
  BankNameAsc = 'BANK_NAME_ASC',
  /** Sort by lowest monthly installment across programs. */
  LowestInstallment = 'LOWEST_INSTALLMENT',
  /** Sort by lowest fixed interest rate across programs. */
  LowestRate = 'LOWEST_RATE',
  /** Sort by bank position (recommendation order). Note: Currently uses bank.position field. */
  Recommendation = 'RECOMMENDATION'
}

export enum BankSortField {
  BankNameAsc = 'BANK_NAME_ASC',
  BankNameDesc = 'BANK_NAME_DESC',
  CreatedTimeAsc = 'CREATED_TIME_ASC',
  CreatedTimeDesc = 'CREATED_TIME_DESC',
  Position = 'POSITION',
  UpdatedTimeAsc = 'UPDATED_TIME_ASC',
  UpdatedTimeDesc = 'UPDATED_TIME_DESC'
}

/** Bank data with its loan programs and simulation results. */
export type BankWithSimulation = {
  __typename?: 'BankWithSimulation';
  /** Bank information */
  bank: Bank;
  /** List of loan programs for this bank with simulations */
  programs: Array<BankLoanProgramWithSimulation>;
};

export type Basic = {
  __typename?: 'Basic';
  id: Scalars['String']['output'];
  label: Scalars['String']['output'];
  latitude?: Maybe<Scalars['Float']['output']>;
  longitude?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
};

export type BasicPrice = {
  __typename?: 'BasicPrice';
  display: Scalars['String']['output'];
  maxValue: Scalars['Float']['output'];
  minValue: Scalars['Float']['output'];
};

export type BedroomType = {
  from: Scalars['Int']['input'];
  key: Scalars['String']['input'];
  to: Scalars['Int']['input'];
};

export type BedroomTypeInLocationWithPropertyRequest = {
  bedroomType: Array<BedroomType>;
  locationType: EnumLocationType;
  locationUuid: Scalars['String']['input'];
  portalID: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
};

export type BedroomTypeInLocationWithPropertyResponse = {
  __typename?: 'BedroomTypeInLocationWithPropertyResponse';
  bedroomList?: Maybe<Array<Maybe<BedroomTypeResponse>>>;
  location?: Maybe<Location>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
};

export type BedroomTypeResponse = {
  __typename?: 'BedroomTypeResponse';
  count: Scalars['Int']['output'];
  from: Scalars['Int']['output'];
  key: Scalars['String']['output'];
  text: Scalars['String']['output'];
  to: Scalars['Int']['output'];
  url: Scalars['String']['output'];
};

export type BoundingBoxInput = {
  /** Bottom-left corner latitude */
  bottomLeftLat: Scalars['Float']['input'];
  /** Bottom-left corner longitude */
  bottomLeftLon: Scalars['Float']['input'];
  /** Top-right corner latitude */
  topRightLat: Scalars['Float']['input'];
  /** Top-right corner longitude */
  topRightLon: Scalars['Float']['input'];
};

export type BrandKeywordResult = {
  __typename?: 'BrandKeywordResult';
  developer?: Maybe<Developer>;
  entityId: Scalars['String']['output'];
  keywords: Scalars['String']['output'];
  platform?: Maybe<Scalars['String']['output']>;
  property?: Maybe<Property>;
  type: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
  value: Scalars['Int']['output'];
};

export type BucketAggregationRequest = {
  average?: InputMaybe<Array<InputMaybe<AverageAggregationRequest>>>;
  percentiles?: InputMaybe<Array<InputMaybe<PercentileAggregationRequest>>>;
  ranges?: InputMaybe<Array<InputMaybe<RangeAggregationRequest>>>;
  sum?: InputMaybe<Array<InputMaybe<SumAggregationRequest>>>;
  terms?: InputMaybe<Array<InputMaybe<TermAggregationRequest>>>;
};

export type BucketAggregationResponse = {
  __typename?: 'BucketAggregationResponse';
  average?: Maybe<Array<Maybe<AverageAggregationResponse>>>;
  percentiles?: Maybe<Array<Maybe<PercentileAggregationResponse>>>;
  ranges?: Maybe<Array<Maybe<RangeAggregationResponse>>>;
  sum?: Maybe<Array<Maybe<SumAggregationResponse>>>;
  terms?: Maybe<Array<Maybe<TermAggregationResponse>>>;
};

export type BuildingSizeType = {
  from: Scalars['Int']['input'];
  key: Scalars['String']['input'];
  to: Scalars['Int']['input'];
};

export type BuildingSizeTypeInLocationWithPropertyRequest = {
  buildingSizeType: Array<BuildingSizeType>;
  locationType: EnumLocationType;
  locationUuid: Scalars['String']['input'];
  maxPrice?: InputMaybe<Scalars['Float']['input']>;
  minPrice?: InputMaybe<Scalars['Float']['input']>;
  portalID: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
};

export type BuildingSizeTypeInLocationWithPropertyResponse = {
  __typename?: 'BuildingSizeTypeInLocationWithPropertyResponse';
  buildingSizeList?: Maybe<Array<Maybe<BuildingSizeTypeResponse>>>;
  location?: Maybe<Location>;
  maxPrice?: Maybe<Scalars['Float']['output']>;
  minPrice?: Maybe<Scalars['Float']['output']>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
};

export type BuildingSizeTypeResponse = {
  __typename?: 'BuildingSizeTypeResponse';
  count: Scalars['Int']['output'];
  from: Scalars['Int']['output'];
  key: Scalars['String']['output'];
  text: Scalars['String']['output'];
  to: Scalars['Int']['output'];
  url: Scalars['String']['output'];
};

export type BulkEnquireRequest = {
  agentUuid?: InputMaybe<Scalars['String']['input']>;
  buttonLabel?: InputMaybe<InquiryButtonSource>;
  email?: InputMaybe<Scalars['String']['input']>;
  landingUrl?: InputMaybe<Scalars['String']['input']>;
  mailLeadTrackerData?: InputMaybe<Scalars['Map']['input']>;
  messages?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  pageLabel?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  postInquiryInfo?: InputMaybe<PostInquiryInfo>;
  propertyUuids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  senderUrl?: InputMaybe<Scalars['String']['input']>;
  subscribe?: InputMaybe<Scalars['Int']['input']>;
  userUuid?: InputMaybe<Scalars['String']['input']>;
};

export type BulkEnquireResponse = {
  __typename?: 'BulkEnquireResponse';
  isSucceeded: Scalars['Boolean']['output'];
};

export type CalculateLandAreaRequest = {
  triangles: Array<TriangleInput>;
  unitType: EnumPriceUnitType;
};

/** Response untuk perhitungan luas */
export type CalculateLandAreaResponse = {
  __typename?: 'CalculateLandAreaResponse';
  data?: Maybe<LandAreaCalculationResult>;
  /** Validation errors jika ada */
  errors?: Maybe<Array<TriangleValidationError>>;
  success: Scalars['Boolean']['output'];
};

export type CancelCollectionInvitationInput = {
  collectionUuid: Scalars['String']['input'];
  invitationUuid: Scalars['String']['input'];
};

export type CancelOtpRequest = {
  requestId: Scalars['String']['input'];
};

export type CancelOtpResponse = {
  __typename?: 'CancelOtpResponse';
  isSuccess: Scalars['Boolean']['output'];
  requestId: Scalars['String']['output'];
};

export enum CashOnCashStatus {
  Healthy = 'HEALTHY',
  LessHealthy = 'LESS_HEALTHY',
  Neutral = 'NEUTRAL',
  VeryUnhealthy = 'VERY_UNHEALTHY'
}

export type CashflowDetail = {
  __typename?: 'CashflowDetail';
  /** Total effective rental income after vacancy deduction within the period */
  grossRentalIncome: Scalars['Float']['output'];
  /**
   * Total mortgage payment within the period
   * 0 / null if purchaseMethod = CASH
   */
  mortgagePayment?: Maybe<Scalars['Float']['output']>;
  /** net cashflow before tax within the period */
  netCashflow: Scalars['Float']['output'];
  /** Net operating income (NOI) */
  netOperatingIncome: Scalars['Float']['output'];
  /** Operating expenses (OPEX) within the period */
  operatingExpenses: Scalars['Float']['output'];
};

export type CheckAgentLikeStatusRequest = {
  agentUuid: Scalars['String']['input'];
};

export type CheckAgentLikeStatusResponse = {
  __typename?: 'CheckAgentLikeStatusResponse';
  isLiked: Scalars['Boolean']['output'];
};

export type CheckEnquiryValidationByPhonenumbersRequest = {
  phoneNumbers?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type CheckEnquiryValidationByPhonenumbersResponse = {
  __typename?: 'CheckEnquiryValidationByPhonenumbersResponse';
  phoneNumbersStatus?: Maybe<Array<PhoneNumberStatus>>;
};

export type CheckMortgageByPhonenumberRequest = {
  phoneNumber: Scalars['String']['input'];
};

export type CheckMortgageByPhonenumberResponse = {
  __typename?: 'CheckMortgageByPhonenumberResponse';
  isExist: Scalars['Boolean']['output'];
};

export type ChildLocationWithAgentResult = {
  __typename?: 'ChildLocationWithAgentResult';
  count: Scalars['Int']['output'];
  location: Location;
  url: Scalars['String']['output'];
};

export type ChildLocationWithPropertyInPriceRangeRequest = {
  childLocationType: EnumLocationType;
  parentLocationType: EnumLocationType;
  parentLocationUuid: Scalars['String']['input'];
  portalId: Scalars['Int']['input'];
  priceRange: Array<PriceRangeRequest>;
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
  size: Scalars['Int']['input'];
};

export type ChildLocationWithPropertyInPriceRangeResponse = {
  __typename?: 'ChildLocationWithPropertyInPriceRangeResponse';
  locations: Array<PriceRecommendationResponse>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
};

export type ChildLocationWithPropertyRequest = {
  childLocationType: EnumLocationType;
  pageType: PageType;
  parentLocationType: EnumLocationType;
  parentLocationUuid: Scalars['String']['input'];
  poiSubType?: InputMaybe<PoiSubType>;
  poiType?: InputMaybe<PoiType>;
  portalId: Scalars['Int']['input'];
  priceType: EnumPriceType;
  priceTypes?: InputMaybe<Array<EnumPriceType>>;
  propertyType: Scalars['Int']['input'];
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  rentType?: InputMaybe<EnumRentType>;
  size: Scalars['Int']['input'];
  smartWebClientIds?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ChildLocationWithPropertyResponse = {
  __typename?: 'ChildLocationWithPropertyResponse';
  locations: Array<Maybe<ChildLocationWithPropertyResult>>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
};

export type ChildLocationWithPropertyResult = {
  __typename?: 'ChildLocationWithPropertyResult';
  count?: Maybe<Scalars['Int']['output']>;
  location: Location;
  poiSubType?: Maybe<PoiSubType>;
  poiType?: Maybe<PoiType>;
  priceInsight?: Maybe<GetPriceInsightResponse>;
  propertyCounts?: Maybe<Array<PropertyCount>>;
  text?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type ChildLocationWithPropertyV2Result = {
  __typename?: 'ChildLocationWithPropertyV2Result';
  count?: Maybe<Scalars['Int']['output']>;
  location: Location;
  poiType?: Maybe<PoiType>;
  propertyCounts?: Maybe<Array<PropertyCount>>;
  text?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type ChildLocationWithVariantResult = {
  __typename?: 'ChildLocationWithVariantResult';
  count: Scalars['Int']['output'];
  location: Location;
  text: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type ChildSuggestionResult = {
  __typename?: 'ChildSuggestionResult';
  originId?: Maybe<Scalars['String']['output']>;
  suggestion?: Maybe<SuggestionResult>;
  uuid: Scalars['String']['output'];
};

export type CoBrokeAttributes = {
  __typename?: 'CoBrokeAttributes';
  asParentFor?: Maybe<Array<Maybe<CoBrokeInfo>>>;
  asSubsidiaryFrom?: Maybe<CoBrokeInfo>;
  badge?: Maybe<EnumCoBrokeBadge>;
  createdDateTime?: Maybe<Scalars['String']['output']>;
  cta?: Maybe<EnumCoBrokeCta>;
  status?: Maybe<EnumCoBrokeStatus>;
  subsidiaryCreatedDateTime?: Maybe<Scalars['String']['output']>;
  subsidiaryStatus?: Maybe<EnumSubsidiaryStatus>;
  totalSubsidiary?: Maybe<Scalars['Int']['output']>;
};

export type CoBrokeInfo = {
  __typename?: 'CoBrokeInfo';
  agentOriginId: Scalars['String']['output'];
  agentUuid: Scalars['String']['output'];
  listingOriginId: Scalars['String']['output'];
};

export enum CollateralType {
  Apartment = 'APARTMENT',
  Car = 'CAR',
  EmploymentDocument = 'EMPLOYMENT_DOCUMENT',
  FixedDeposit = 'FIXED_DEPOSIT',
  Motorcycle = 'MOTORCYCLE'
}

export enum CollectionAccessLevel {
  Member = 'MEMBER',
  None = 'NONE',
  Owner = 'OWNER',
  ViewOnly = 'VIEW_ONLY'
}

export type CollectionComment = {
  __typename?: 'CollectionComment';
  censoredContent: Scalars['String']['output'];
  collectionUuid: Scalars['String']['output'];
  content: Scalars['String']['output'];
  createdAt: Scalars['Int']['output'];
  isCurrentUser: Scalars['Boolean']['output'];
  listingUuid: Scalars['String']['output'];
  updatedAt?: Maybe<Scalars['Int']['output']>;
  userName?: Maybe<Scalars['String']['output']>;
  userPhoto?: Maybe<Scalars['String']['output']>;
  userUuid: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type CollectionInvitation = {
  __typename?: 'CollectionInvitation';
  collectionTitle?: Maybe<Scalars['String']['output']>;
  collectionUuid: Scalars['String']['output'];
  createdAt: Scalars['Int']['output'];
  expiresAt: Scalars['Int']['output'];
  recipientCountryCode?: Maybe<Scalars['String']['output']>;
  recipientEmail?: Maybe<Scalars['String']['output']>;
  recipientPhone?: Maybe<Scalars['String']['output']>;
  recipientUuid?: Maybe<Scalars['String']['output']>;
  respondedAt?: Maybe<Scalars['Int']['output']>;
  senderName?: Maybe<Scalars['String']['output']>;
  senderUuid: Scalars['String']['output'];
  status: CollectionInvitationStatus;
  token?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export enum CollectionInvitationStatus {
  Accepted = 'ACCEPTED',
  Cancelled = 'CANCELLED',
  Declined = 'DECLINED',
  Expired = 'EXPIRED',
  Pending = 'PENDING'
}

export type CollectionInvitationsResponse = {
  __typename?: 'CollectionInvitationsResponse';
  invitations: Array<CollectionInvitation>;
  paginationResponse: PaginationResponse;
};

export type CollectionItemFilter = {
  locations?: InputMaybe<Array<Scalars['String']['input']>>;
  maxPrice: Scalars['Float']['input'];
  minPrice: Scalars['Float']['input'];
  priceTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  search?: InputMaybe<Scalars['String']['input']>;
};

export type CollectionMember = {
  __typename?: 'CollectionMember';
  collectionUuid: Scalars['String']['output'];
  createdAt: Scalars['Int']['output'];
  hasUnreadComments: Scalars['Boolean']['output'];
  role: CollectionMemberRole;
  updatedAt?: Maybe<Scalars['Int']['output']>;
  userEmail?: Maybe<Scalars['String']['output']>;
  userName?: Maybe<Scalars['String']['output']>;
  userPhoto?: Maybe<Scalars['String']['output']>;
  userUuid: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export enum CollectionMemberRole {
  Member = 'MEMBER',
  Owner = 'OWNER'
}

export type CollectionMemberSummary = {
  __typename?: 'CollectionMemberSummary';
  name?: Maybe<Scalars['String']['output']>;
  photoUrl?: Maybe<Scalars['String']['output']>;
  userUuid: Scalars['String']['output'];
};

export type CollectionMembersResponse = {
  __typename?: 'CollectionMembersResponse';
  members: Array<CollectionMember>;
  paginationResponse: PaginationResponse;
};

export type CollectionNotesResponse = {
  __typename?: 'CollectionNotesResponse';
  notes: Array<CollectionComment>;
  paginationResponse: PaginationResponse;
};

export type CollectionWithAccess = {
  __typename?: 'CollectionWithAccess';
  accessLevel: CollectionAccessLevel;
  collection: ListingCollection;
  latestNote?: Maybe<CollectionComment>;
  memberPreview: MemberPreview;
};

export type CommercialAttributes = {
  __typename?: 'CommercialAttributes';
  buildingCapacity?: Maybe<Scalars['Int']['output']>;
  buildingSize?: Maybe<Scalars['Float']['output']>;
  buildingSizeUnit?: Maybe<SizeUnitType>;
  /** Always populated (provided or system-generated) */
  floorArea?: Maybe<Scalars['Float']['output']>;
  /** Always populated (provided or system defaulted) */
  floorAreaUnit?: Maybe<SizeUnitType>;
  fullAddress?: Maybe<Scalars['String']['output']>;
  images?: Maybe<Array<Scalars['String']['output']>>;
  latitude?: Maybe<Scalars['Float']['output']>;
  liftDescription?: Maybe<Scalars['String']['output']>;
  link3DView?: Maybe<Scalars['String']['output']>;
  locationUUID: Scalars['String']['output'];
  longitude?: Maybe<Scalars['Float']['output']>;
  numberOfFloors?: Maybe<Scalars['Int']['output']>;
  numberOfLifts?: Maybe<Scalars['Int']['output']>;
  officeHours?: Maybe<Array<OfficeHour>>;
  parkingAvailable?: Maybe<Scalars['Boolean']['output']>;
  parkingDescription?: Maybe<Scalars['String']['output']>;
  poiNearby?: Maybe<Array<Maybe<PoiNearby>>>;
  query?: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
  usageType?: Maybe<Scalars['String']['output']>;
  yearBuilt?: Maybe<Scalars['Int']['output']>;
};

export type CommercialAttributesInput = {
  /** Capacity of the building (number of people) */
  buildingCapacity?: InputMaybe<Scalars['Int']['input']>;
  /** Total building size */
  buildingSize?: InputMaybe<Scalars['Float']['input']>;
  /** Unit of measurement for building size (e.g., sqm, are, hectare) */
  buildingSizeUnit?: InputMaybe<SizeUnitType>;
  /**
   * Floor area of the building
   * If not provided, the system will automatically calculate as:
   * floorArea = buildingSize / numberOfFloors
   */
  floorArea?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Unit for floor (e.g., sqm, are, hectare)
   * If not provided, the system will default to the same unit as buildingSizeUnit
   * floorAreaUnit = buildingSizeUnit
   */
  floorAreaUnit?: InputMaybe<SizeUnitType>;
  fullAddress?: InputMaybe<Scalars['String']['input']>;
  /**
   * List of image URLs representing the office
   * Images must be provided in the desired display order
   * The order will follow the array index (first = first displayed)
   */
  images?: InputMaybe<Array<Scalars['String']['input']>>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  /** Additional description about the lifts/elevators */
  liftDescription?: InputMaybe<Scalars['String']['input']>;
  link3DView?: InputMaybe<Scalars['String']['input']>;
  locationUUID: Scalars['String']['input'];
  longitude?: InputMaybe<Scalars['Float']['input']>;
  /** Number of floors in the building */
  numberOfFloors?: InputMaybe<Scalars['Int']['input']>;
  /** Total number of lifts/elevators in the building. */
  numberOfLifts?: InputMaybe<Scalars['Int']['input']>;
  /**
   * Operational hours for the office,
   * MUST provide 7 entries (one for each day: Monday to Sunday).
   * Each entry should specify if the office is open on that day (`isOpen`).
   * If the office is closed on a day, set `isOpen: false` and leave `openTime` and `closeTime` as null.
   * Example:
   * [
   * { day: "Monday", isOpen: true, openTime: "09:00", closeTime: "17:00" },
   * { day: "Sunday", isOpen: false, openTime: null, closeTime: null }
   * ]
   */
  officeHours?: InputMaybe<Array<OfficeHourInput>>;
  /** Indicates if a parking space is available */
  parkingAvailable?: InputMaybe<Scalars['Boolean']['input']>;
  /** Description of the parking facilities */
  parkingDescription?: InputMaybe<Scalars['String']['input']>;
  /** Points of interest near the office */
  poiNearby?: InputMaybe<Array<InputMaybe<PoiNearbyInput>>>;
  /**
   * For multiple aliases, separate values with a comma
   * e.g. "Kantor Kokas, Kantor Kota Kasablanka"
   */
  query?: InputMaybe<Scalars['String']['input']>;
  slug: Scalars['String']['input'];
  usageType?: InputMaybe<Scalars['String']['input']>;
  /** The year the office was built */
  yearBuilt?: InputMaybe<Scalars['Int']['input']>;
};

export type CommercialLocation = {
  __typename?: 'CommercialLocation';
  detail?: Maybe<SuggestionResult>;
  /**
   * If `name` is filled but `uuid` is empty, it means the location was entered manually
   * by the user and is not clickable in LDP/SRP
   */
  name?: Maybe<Scalars['String']['output']>;
  originId?: Maybe<Scalars['String']['output']>;
  /**
   * If `uuid` is present, it means the location was selected from suggestion data
   * and is considered clickable in LDP/SRP
   */
  uuid?: Maybe<Scalars['String']['output']>;
};

export type ComplexReferenceLocationType = {
  __typename?: 'ComplexReferenceLocationType';
  code?: Maybe<Scalars['String']['output']>;
  info?: Maybe<Basic>;
  locationType?: Maybe<Scalars['Int']['output']>;
};

export enum ConciergeEnquireStatus {
  Interested = 'INTERESTED',
  NeedFollowUp = 'NEED_FOLLOW_UP',
  NotInterested = 'NOT_INTERESTED'
}

export type ConciergeLeadsRequest = {
  isMortgageLeads?: InputMaybe<Scalars['Boolean']['input']>;
  listingOriginIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  locationUuid?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  price?: InputMaybe<PriceInput>;
  priceTypes?: InputMaybe<Array<EnumPriceType>>;
  /** DEPRECATED: Single property type will be appended to multi property types */
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export type ConciergeLeadsResponse = {
  __typename?: 'ConciergeLeadsResponse';
  conciergeUuid?: Maybe<Scalars['String']['output']>;
};

export type Config = {
  __typename?: 'Config';
  key: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type Connected3rdPartyAccounts = {
  __typename?: 'Connected3rdPartyAccounts';
  /** Facebook account data mapping. Contains account details like access tokens, user IDs, etc. */
  facebook?: Maybe<Scalars['Map']['output']>;
  /** Instagram account data mapping. Contains account details like access tokens, user IDs, etc. */
  instagram?: Maybe<Scalars['Map']['output']>;
  /** LinkedIn account data mapping. Contains account details like access tokens, user IDs, etc. */
  linkedin?: Maybe<Scalars['Map']['output']>;
  /** TikTok account data mapping. Contains account details like access tokens, user IDs, etc. */
  tiktok?: Maybe<Scalars['Map']['output']>;
};

export type ConnectedSocialMediaPost = {
  __typename?: 'ConnectedSocialMediaPost';
  caption: Scalars['String']['output'];
  connectedAdsOriginId?: Maybe<Array<Scalars['String']['output']>>;
  contentProperties?: Maybe<Scalars['Map']['output']>;
  createdAt: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  mediaSource: Scalars['String']['output'];
  mediaType: SocialMediaPostType;
  platform: SocialMediaType;
  platformContentId: Scalars['String']['output'];
  platformContentLink: Scalars['String']['output'];
  platformCreatedTime: Scalars['String']['output'];
  platformUpdatedTime: Scalars['String']['output'];
  status: SocialMediaPostStatus;
  updatedAt: Scalars['String']['output'];
};

export type ContactInfo = {
  __typename?: 'ContactInfo';
  contactType: Scalars['Int']['output'];
  type: ContactType;
  value: Scalars['String']['output'];
};

export enum ContactType {
  Address = 'ADDRESS',
  ApplePushNotificationToken = 'APPLE_PUSH_NOTIFICATION_TOKEN',
  Email = 'EMAIL',
  FacebookUid = 'FACEBOOK_UID',
  FirebaseCloudMessagingToken = 'FIREBASE_CLOUD_MESSAGING_TOKEN',
  GoogleUid = 'GOOGLE_UID',
  PhoneNumber = 'PHONE_NUMBER',
  Website = 'WEBSITE',
  Whatsapp = 'WHATSAPP'
}

export type ContentSource = {
  __typename?: 'ContentSource';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type CreateEnquirySessionRequest = {
  agentIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  agentUuid?: InputMaybe<Scalars['String']['input']>;
  buttonLabel?: InputMaybe<InquiryButtonSource>;
  email?: InputMaybe<Scalars['String']['input']>;
  featuredId?: InputMaybe<Scalars['String']['input']>;
  landingUrl: Scalars['String']['input'];
  mailLeadTrackerData?: InputMaybe<Scalars['Map']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originId?: InputMaybe<Scalars['String']['input']>;
  pageLabel?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  portalId: Scalars['Int']['input'];
  postInquiryInfo?: InputMaybe<PostInquiryInfo>;
  propertyUuid?: InputMaybe<Scalars['String']['input']>;
  senderUrl?: InputMaybe<Scalars['String']['input']>;
  siteVisitScheduleDateFrom?: InputMaybe<Scalars['String']['input']>;
  siteVisitScheduleDateTo?: InputMaybe<Scalars['String']['input']>;
  /**
   * Filled only if the enquiry is for a sub-unit (UDP).
   * This field should contain the origin_id of the sub-unit.
   */
  subUnitOriginId?: InputMaybe<Scalars['String']['input']>;
  /**
   * Filled only if the enquiry is for a sub-unit (UDP).
   * This field should contain the UUID of the sub-unit.
   */
  subUnitUuid?: InputMaybe<Scalars['String']['input']>;
  subscribe?: InputMaybe<Scalars['Int']['input']>;
  targetUrl: Scalars['String']['input'];
  trackerData?: InputMaybe<Scalars['Map']['input']>;
  userUuid?: InputMaybe<Scalars['String']['input']>;
};

export type CreateEnquirySessionResponse = {
  __typename?: 'CreateEnquirySessionResponse';
  data?: Maybe<EnquirySessionData>;
  status: ExchangeEnquirySessionStatus;
};

/**
 * DateFilter
 * ----
 * Input for filtering by date using epoch time
 * ----
 * gt: greater than
 * gte: greater than or equal
 * lt: less than
 * lte: less than or equal
 * eq: equal	
 */
export type DateFilter = {
  eq?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
};

export type DateFilterParsed = {
  __typename?: 'DateFilterParsed';
  eq?: Maybe<Scalars['Int']['output']>;
  gt?: Maybe<Scalars['Int']['output']>;
  gte?: Maybe<Scalars['Int']['output']>;
  lt?: Maybe<Scalars['Int']['output']>;
  lte?: Maybe<Scalars['Int']['output']>;
};

/** Day of week label for display purposes */
export enum DayOfWeek {
  Friday = 'FRIDAY',
  Monday = 'MONDAY',
  Saturday = 'SATURDAY',
  Sunday = 'SUNDAY',
  Thursday = 'THURSDAY',
  Tuesday = 'TUESDAY',
  Wednesday = 'WEDNESDAY'
}

export type DeclineCollectionInvitationInput = {
  token: Scalars['String']['input'];
};

export type DeleteAwardRequest = {
  removedBy: Scalars['String']['input'];
  uuid: Scalars['String']['input'];
};

export type DeleteAwardResponse = {
  __typename?: 'DeleteAwardResponse';
  data?: Maybe<AwardResponse>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type DeleteBankLoanProgramRequest = {
  removedBy: Scalars['String']['input'];
  uuid: Scalars['String']['input'];
};

export type DeleteBankLoanProgramResponse = {
  __typename?: 'DeleteBankLoanProgramResponse';
  data?: Maybe<BankLoanProgram>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type DeleteBankRequest = {
  removedBy: Scalars['String']['input'];
  uuid: Scalars['String']['input'];
};

export type DeleteBankResponse = {
  __typename?: 'DeleteBankResponse';
  data?: Maybe<Bank>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type DeleteBrandKeywordRequest = {
  uuid: Scalars['String']['input'];
};

export type DeleteBrandKeywordResponse = {
  __typename?: 'DeleteBrandKeywordResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteCollectionNoteInput = {
  collectionUuid: Scalars['String']['input'];
  noteUuid: Scalars['String']['input'];
};

export type DeleteConfigRequest = {
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type DeleteConfigResponse = {
  __typename?: 'DeleteConfigResponse';
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type DeleteFavoriteRequest = {
  originId: Scalars['String']['input'];
  portalId?: InputMaybe<Scalars['Int']['input']>;
  priceTypeId?: InputMaybe<Scalars['Int']['input']>;
};

export type DeleteFavoriteResponse = {
  __typename?: 'DeleteFavoriteResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
  statusCode?: Maybe<Scalars['Int']['output']>;
  statusMessage?: Maybe<Scalars['String']['output']>;
};

/** Input for deleting a keyword flag. */
export type DeleteKeywordFlagRequest = {
  uuid: Scalars['String']['input'];
};

/** Response for the deleteKeywordFlag mutation. */
export type DeleteKeywordFlagResponse = {
  __typename?: 'DeleteKeywordFlagResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteListingCollectionRequest = {
  collectionUuid: Scalars['String']['input'];
  /**
   * Optional list of property UUIDs to delete from the collection.
   * If this field is filled (i.e., contains one or more property UUIDs), only the specified properties will be removed from the collection, and the collection itself will remain intact.
   * If this field is not filled (i.e., left empty or null), the entire collection along with all its associated properties will be deleted.
   */
  propertyUuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type DeleteListingCollectionResponse = ListingCollectionMutationResponse & {
  __typename?: 'DeleteListingCollectionResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteMortgageByAgentRequest = {
  uuid: Scalars['String']['input'];
};

export type DeleteMortgageByAgentResponse = {
  __typename?: 'DeleteMortgageByAgentResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeletePropertyPreferenceRequest = {
  uuid: Scalars['String']['input'];
};

export type DeletePropertyPreferenceResponse = {
  __typename?: 'DeletePropertyPreferenceResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteSavedArticlesRequest = {
  uuids: Array<Scalars['String']['input']>;
};

export type DeleteSavedArticlesResponse = {
  __typename?: 'DeleteSavedArticlesResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteSavedMortgageSimulationsRequest = {
  uuids: Array<Scalars['String']['input']>;
};

export type DeleteSavedMortgageSimulationsResponse = {
  __typename?: 'DeleteSavedMortgageSimulationsResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteSavedSearchRequest = {
  uuid: Scalars['String']['input'];
};

export type DeleteSavedSearchResponse = {
  __typename?: 'DeleteSavedSearchResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
};

export type DeleteShortlistRequest = {
  /**
   * Optional list of collection UUIDs
   * If provided, properties will only be deleted from these specific collections
   * else will remove from all collections
   */
  collectionUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  portalId: Scalars['Int']['input'];
  /**
   * List of property UUIDs to be deleted from shortlist/collections
   * Required field containing one or more property identifiers
   * Cannot be empty array
   */
  propertyUuids: Array<Scalars['String']['input']>;
};

export type DeleteShortlistResponse = {
  __typename?: 'DeleteShortlistResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
};

export type DeleteSpamNumbersRequest = {
  phoneNumbers?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type DeleteSpamNumbersResponse = {
  __typename?: 'DeleteSpamNumbersResponse';
  failedNumbers?: Maybe<Array<Scalars['String']['output']>>;
  isSuccess: Scalars['Boolean']['output'];
  stacktrace?: Maybe<Array<Scalars['String']['output']>>;
  successNumbers?: Maybe<Array<Scalars['String']['output']>>;
};

export type DeleteSuggestionAliasRequest = {
  uuid?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type DeleteSuggestionAliasResponse = {
  __typename?: 'DeleteSuggestionAliasResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteSuggestionRequest = {
  uuid: Scalars['String']['input'];
};

export type DeleteSuggestionResponse = {
  __typename?: 'DeleteSuggestionResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteUserAgentLikeRequest = {
  agentUuid: Scalars['String']['input'];
};

export type DeleteUserAgentLikeResponse = {
  __typename?: 'DeleteUserAgentLikeResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteUserBankAccountRequest = {
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type DeleteUserBankAccountResponse = {
  __typename?: 'DeleteUserBankAccountResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DeleteUserDreamhomeRequest = {
  uuid: Scalars['String']['input'];
};

export type DeleteUserDreamhomeResponse = {
  __typename?: 'DeleteUserDreamhomeResponse';
  isSuccess: Scalars['Boolean']['output'];
  userDreamhome?: Maybe<UserDreamhome>;
};

export type DeleteVenueRequest = {
  originId: Scalars['String']['input'];
};

export type DeleteVenueResponse = {
  __typename?: 'DeleteVenueResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type DetailQuota = {
  __typename?: 'DetailQuota';
  isNearlyExpired?: Maybe<Scalars['Boolean']['output']>;
  purchasedQuota: Scalars['Int']['output'];
  quota: Scalars['Int']['output'];
  timestamps: Time;
};

export type Developer = {
  __typename?: 'Developer';
  address?: Maybe<Scalars['String']['output']>;
  alias: Scalars['String']['output'];
  contacts?: Maybe<Array<Maybe<ContactInfo>>>;
  description?: Maybe<Scalars['String']['output']>;
  instanceInfo?: Maybe<InstanceInfo>;
  medias?: Maybe<Array<Maybe<Media>>>;
  name: Scalars['String']['output'];
  originId: Scalars['String']['output'];
  portalId: Scalars['Int']['output'];
  priceRange: Price;
  projects?: Maybe<Array<Maybe<Property>>>;
  propertyTypes?: Maybe<Array<Maybe<FormattedValue>>>;
  time?: Maybe<Time>;
  totalProject?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  username: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};


export type DeveloperMediasArgs = {
  filter?: InputMaybe<MediaFilter>;
};

export enum DistanceUnit {
  Kilometer = 'KILOMETER',
  Meter = 'METER'
}

export type EnquireResponse = {
  __typename?: 'EnquireResponse';
  enquiry?: Maybe<Enquiry>;
  isSubUnit?: Maybe<Scalars['Boolean']['output']>;
  isSucceeded?: Maybe<Scalars['Boolean']['output']>;
  statusCode?: Maybe<Scalars['Int']['output']>;
  statusMessage?: Maybe<Scalars['String']['output']>;
};

export type Enquiry = {
  __typename?: 'Enquiry';
  agentUuid: Scalars['String']['output'];
  buttonLabel?: Maybe<InquiryButtonSource>;
  /** This field optional as a new addition to expose for clients */
  enquiryUuid?: Maybe<Scalars['String']['output']>;
  landingUrl?: Maybe<Scalars['String']['output']>;
  mailLeadTrackerData?: Maybe<Scalars['Map']['output']>;
  messages: Scalars['String']['output'];
  name: Scalars['String']['output'];
  pageLabel?: Maybe<Scalars['String']['output']>;
  phoneNumber: Scalars['String']['output'];
  portalId?: Maybe<Scalars['Int']['output']>;
  propertyUuid: Scalars['String']['output'];
  senderUrl?: Maybe<Scalars['String']['output']>;
  subscribe?: Maybe<Scalars['Int']['output']>;
  userUuid: Scalars['String']['output'];
};

export type EnquiryRequest = {
  agentIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  agentUuid?: InputMaybe<Scalars['String']['input']>;
  buttonLabel?: InputMaybe<InquiryButtonSource>;
  email?: InputMaybe<Scalars['String']['input']>;
  featuredId?: InputMaybe<Scalars['String']['input']>;
  landingUrl?: InputMaybe<Scalars['String']['input']>;
  mailLeadTrackerData?: InputMaybe<Scalars['Map']['input']>;
  messages?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originId?: InputMaybe<Scalars['String']['input']>;
  pageLabel?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  postInquiryInfo?: InputMaybe<PostInquiryInfo>;
  propertyUuid?: InputMaybe<Scalars['String']['input']>;
  senderUrl?: InputMaybe<Scalars['String']['input']>;
  siteVisitScheduleDateFrom?: InputMaybe<Scalars['String']['input']>;
  siteVisitScheduleDateTo?: InputMaybe<Scalars['String']['input']>;
  /**
   * Filled only if the enquiry is for a sub-unit (UDP).
   * This field should contain the origin_id of the sub-unit.
   */
  subUnitOriginId?: InputMaybe<Scalars['String']['input']>;
  /**
   * Filled only if the enquiry is for a sub-unit (UDP).
   * This field should contain the UUID of the sub-unit.
   */
  subUnitUuid?: InputMaybe<Scalars['String']['input']>;
  subscribe?: InputMaybe<Scalars['Int']['input']>;
  userUuid?: InputMaybe<Scalars['String']['input']>;
};

export type EnquiryResponse = {
  __typename?: 'EnquiryResponse';
  originId?: Maybe<Scalars['String']['output']>;
  property?: Maybe<Property>;
  time: Time;
};

export type EnquirySessionData = {
  __typename?: 'EnquirySessionData';
  message: Scalars['String']['output'];
  recipient: Scalars['String']['output'];
  sessionToken: Scalars['String']['output'];
  shortenedURL: Scalars['String']['output'];
};

export enum EnumActivitySort {
  Newest = 'NEWEST',
  Oldest = 'OLDEST'
}

export enum EnumActivityType {
  Enquiry = 'ENQUIRY',
  Favorite = 'FAVORITE',
  Visited = 'VISITED'
}

export enum EnumAggregationField {
  Bedroom = 'BEDROOM',
  BuildingSize = 'BUILDING_SIZE',
  Certificate = 'CERTIFICATE',
  Facility = 'FACILITY',
  Floor = 'FLOOR',
  Furnishing = 'FURNISHING',
  Keyword = 'KEYWORD',
  /** Listing Score */
  ListingScore = 'LISTING_SCORE',
  LocationCity = 'LOCATION_CITY',
  LocationDistrict = 'LOCATION_DISTRICT',
  LocationProvince = 'LOCATION_PROVINCE',
  /** Same as NPL_CITIES */
  NplBanks = 'NPL_BANKS',
  /**
   * Used for NPL related listings
   * for NPL upper footer, this is not necessart to bet set
   * just a placeholder for now
   */
  NplCities = 'NPL_CITIES',
  Price = 'PRICE',
  PropertyConceptAndStyle = 'PROPERTY_CONCEPT_AND_STYLE',
  PropertyType = 'PROPERTY_TYPE',
  /** Used for get quick label aggregations on SRP */
  QuickLabel = 'QUICK_LABEL',
  RoadWidth = 'ROAD_WIDTH',
  Undefined = 'UNDEFINED'
}

export enum EnumAttributesListing {
  Furnish = 'FURNISH',
  PropertyLocation = 'PROPERTY_LOCATION',
  PropertyStyleConcept = 'PROPERTY_STYLE_CONCEPT',
  ResidentialFacilities = 'RESIDENTIAL_FACILITIES',
  RoadWith = 'ROAD_WITH',
  SpecialOffer = 'SPECIAL_OFFER'
}

/**
 * List of Award Type Enums
 * This is used to determine the priority/rank in searches, where the highest priority order is as follows:
 * National (1), City (2), District (3), Agency (4).
 */
export enum EnumAwardType {
  Agency = 'AGENCY',
  City = 'CITY',
  District = 'DISTRICT',
  National = 'NATIONAL'
}

export enum EnumBathroomType {
  BathroomInside = 'BATHROOM_INSIDE',
  BathroomOutside = 'BATHROOM_OUTSIDE'
}

export enum EnumBedType {
  DoubleBed = 'DOUBLE_BED',
  KingBed = 'KING_BED',
  QueenBed = 'QUEEN_BED',
  SingleBed = 'SINGLE_BED',
  TwinBed = 'TWIN_BED'
}

export enum EnumCardType {
  Pdp = 'PDP',
  Udp = 'UDP'
}

export enum EnumCertificate {
  Adat = 'ADAT',
  AktaJualBeli = 'AKTA_JUAL_BELI',
  Girik = 'GIRIK',
  HakGunaBangunan = 'HAK_GUNA_BANGUNAN',
  HakGunaUsaha = 'HAK_GUNA_USAHA',
  HakPakai = 'HAK_PAKAI',
  HakPengelolaan = 'HAK_PENGELOLAAN',
  HakSewa = 'HAK_SEWA',
  Others = 'OTHERS',
  Ppjb = 'PPJB',
  SertifikatHakMilik = 'SERTIFIKAT_HAK_MILIK',
  StartaTitle = 'STARTA_TITLE'
}

export enum EnumCoBrokeBadge {
  AbleToCobroke = 'ABLE_TO_COBROKE',
  AlreadyCobrokedByYou = 'ALREADY_COBROKED_BY_YOU',
  CobrokedListing = 'COBROKED_LISTING',
  CobrokePartner = 'COBROKE_PARTNER',
  OwnCobrokeListing = 'OWN_COBROKE_LISTING'
}

export enum EnumCoBrokeCta {
  Inquiry = 'INQUIRY',
  RequestToCobroke = 'REQUEST_TO_COBROKE'
}

export enum EnumCoBrokeStatus {
  AlreadyCoBroke = 'ALREADY_CO_BROKE',
  Close = 'CLOSE',
  Full = 'FULL',
  Open = 'OPEN',
  Undefined = 'UNDEFINED'
}

export enum EnumDesiredProperty {
  AlreadyInR123 = 'ALREADY_IN_R123',
  AlreadyNotInR123 = 'ALREADY_NOT_IN_R123',
  NotYet = 'NOT_YET'
}

export enum EnumFacilities {
  Ac = 'AC',
  Carport = 'CARPORT',
  Cctv = 'CCTV',
  Garage = 'GARAGE',
  JoggingTrack = 'JOGGING_TRACK',
  LaundryPlace = 'LAUNDRY_PLACE',
  Mosque = 'MOSQUE',
  OneGateSystem = 'ONE_GATE_SYSTEM',
  Park = 'PARK',
  ParkingAccess = 'PARKING_ACCESS',
  PhoneLine = 'PHONE_LINE',
  Playground = 'PLAYGROUND',
  Security = 'SECURITY',
  SwimmingPool = 'SWIMMING_POOL',
  Wifi = 'WIFI'
}

export enum EnumFacilityV3 {
  FacilityV3Ac = 'FACILITY_V3_AC',
  FacilityV3Airport = 'FACILITY_V3_AIRPORT',
  FacilityV3AirportTransport = 'FACILITY_V3_AIRPORT_TRANSPORT',
  FacilityV3AllTimeCheckin = 'FACILITY_V3_ALL_TIME_CHECKIN',
  FacilityV3Bar = 'FACILITY_V3_BAR',
  FacilityV3BarAccess = 'FACILITY_V3_BAR_ACCESS',
  FacilityV3BbqArea = 'FACILITY_V3_BBQ_AREA',
  FacilityV3Breakfast = 'FACILITY_V3_BREAKFAST',
  FacilityV3CableTv = 'FACILITY_V3_CABLE_TV',
  FacilityV3Cafe = 'FACILITY_V3_CAFE',
  FacilityV3CafeResto = 'FACILITY_V3_CAFE_RESTO',
  FacilityV3CarRent = 'FACILITY_V3_CAR_RENT',
  FacilityV3Cctv = 'FACILITY_V3_CCTV',
  FacilityV3Chair = 'FACILITY_V3_CHAIR',
  FacilityV3ChildDaycare = 'FACILITY_V3_CHILD_DAYCARE',
  FacilityV3CleaningStaff = 'FACILITY_V3_CLEANING_STAFF',
  FacilityV3CleanWater = 'FACILITY_V3_CLEAN_WATER',
  FacilityV3ClothesLine = 'FACILITY_V3_CLOTHES_LINE',
  FacilityV3DisabilityCare = 'FACILITY_V3_DISABILITY_CARE',
  FacilityV3DressingTable = 'FACILITY_V3_DRESSING_TABLE',
  FacilityV3EarlyCheckin = 'FACILITY_V3_EARLY_CHECKIN',
  FacilityV3Elevator = 'FACILITY_V3_ELEVATOR',
  FacilityV3ExtraBed = 'FACILITY_V3_EXTRA_BED',
  FacilityV3Gymnastics = 'FACILITY_V3_GYMNASTICS',
  FacilityV3HairDryer = 'FACILITY_V3_HAIR_DRYER',
  FacilityV3Hospital = 'FACILITY_V3_HOSPITAL',
  FacilityV3HotTubOutdoorPool = 'FACILITY_V3_HOT_TUB_OUTDOOR_POOL',
  FacilityV3Jacuzzi = 'FACILITY_V3_JACUZZI',
  FacilityV3JoggingTrack = 'FACILITY_V3_JOGGING_TRACK',
  FacilityV3KidsArea = 'FACILITY_V3_KIDS_AREA',
  FacilityV3KidsPool = 'FACILITY_V3_KIDS_POOL',
  FacilityV3Kitchen = 'FACILITY_V3_KITCHEN',
  FacilityV3KitchenSet = 'FACILITY_V3_KITCHEN_SET',
  FacilityV3LateCheckout = 'FACILITY_V3_LATE_CHECKOUT',
  FacilityV3Laundromat = 'FACILITY_V3_LAUNDROMAT',
  FacilityV3LaundryShop = 'FACILITY_V3_LAUNDRY_SHOP',
  FacilityV3LivingRoom = 'FACILITY_V3_LIVING_ROOM',
  FacilityV3Mattress = 'FACILITY_V3_MATTRESS',
  FacilityV3Microwave = 'FACILITY_V3_MICROWAVE',
  FacilityV3Minibar = 'FACILITY_V3_MINIBAR',
  FacilityV3Mirror = 'FACILITY_V3_MIRROR',
  FacilityV3Park = 'FACILITY_V3_PARK',
  FacilityV3ParkingAccess = 'FACILITY_V3_PARKING_ACCESS',
  FacilityV3ParkingArea = 'FACILITY_V3_PARKING_AREA',
  FacilityV3Phoneline = 'FACILITY_V3_PHONELINE',
  FacilityV3Pillow = 'FACILITY_V3_PILLOW',
  FacilityV3PlaceOfWorship = 'FACILITY_V3_PLACE_OF_WORSHIP',
  FacilityV3Pool = 'FACILITY_V3_POOL',
  FacilityV3PoolAccess = 'FACILITY_V3_POOL_ACCESS',
  FacilityV3Porter = 'FACILITY_V3_PORTER',
  FacilityV3PublicTransport = 'FACILITY_V3_PUBLIC_TRANSPORT',
  FacilityV3Receptionist = 'FACILITY_V3_RECEPTIONIST',
  FacilityV3Refrigerator = 'FACILITY_V3_REFRIGERATOR',
  FacilityV3RollPillow = 'FACILITY_V3_ROLL_PILLOW',
  FacilityV3School = 'FACILITY_V3_SCHOOL',
  FacilityV3SecurityPatrol = 'FACILITY_V3_SECURITY_PATROL',
  FacilityV3SecurityStaff = 'FACILITY_V3_SECURITY_STAFF',
  FacilityV3SharedBathroom = 'FACILITY_V3_SHARED_BATHROOM',
  FacilityV3ShoppingCentre = 'FACILITY_V3_SHOPPING_CENTRE',
  FacilityV3Shower = 'FACILITY_V3_SHOWER',
  FacilityV3SittingToilet = 'FACILITY_V3_SITTING_TOILET',
  FacilityV3SmartTv = 'FACILITY_V3_SMART_TV',
  FacilityV3SquattingToilet = 'FACILITY_V3_SQUATTING_TOILET',
  FacilityV3Stove = 'FACILITY_V3_STOVE',
  FacilityV3Table = 'FACILITY_V3_TABLE',
  FacilityV3Telephone = 'FACILITY_V3_TELEPHONE',
  FacilityV3Television = 'FACILITY_V3_TELEVISION',
  FacilityV3Toiletries = 'FACILITY_V3_TOILETRIES',
  FacilityV3TraditionalMarket = 'FACILITY_V3_TRADITIONAL_MARKET',
  FacilityV3ValetParking = 'FACILITY_V3_VALET_PARKING',
  FacilityV3Wardrobe = 'FACILITY_V3_WARDROBE',
  FacilityV3WashingMachine = 'FACILITY_V3_WASHING_MACHINE',
  FacilityV3Wastafel = 'FACILITY_V3_WASTAFEL',
  FacilityV3WaterDispensers = 'FACILITY_V3_WATER_DISPENSERS',
  FacilityV3WaterHeater = 'FACILITY_V3_WATER_HEATER',
  FacilityV3Wifi = 'FACILITY_V3_WIFI',
  FacilityV3Window = 'FACILITY_V3_WINDOW',
  FacilityV3Workspace = 'FACILITY_V3_WORKSPACE'
}

export enum EnumFacing {
  East = 'EAST',
  North = 'NORTH',
  Northeast = 'NORTHEAST',
  Northwest = 'NORTHWEST',
  South = 'SOUTH',
  Southeast = 'SOUTHEAST',
  Southwest = 'SOUTHWEST',
  West = 'WEST'
}

export enum EnumFeeIncludes {
  Electricity = 'ELECTRICITY',
  Water = 'WATER',
  Wifi = 'WIFI'
}

export enum EnumFindRecommendationSort {
  Newest = 'NEWEST',
  PriceAsc = 'PRICE_ASC',
  PriceDesc = 'PRICE_DESC',
  Recommendation = 'RECOMMENDATION'
}

export enum EnumFooterPage {
  Homepage = 'HOMEPAGE',
  /**
   * This field used for HOMEPAGE RENT page
   * will be generated internal link instead of upper footer
   */
  HomepageRent = 'HOMEPAGE_RENT',
  Newlaunch = 'NEWLAUNCH',
  /** This field used for inside NPL pages */
  Npl = 'NPL',
  /**
   * This field used for inside NPL homepage,
   * will be generated internal link instead of upper footer
   */
  NplHomepage = 'NPL_HOMEPAGE',
  /**
   * This field used for inside ROOM (Kost) page
   * will be generated internal link instead of upper footer
   */
  RoomHomepage = 'ROOM_HOMEPAGE',
  Srp = 'SRP',
  SrpQuery = 'SRP_QUERY'
}

export enum EnumFormMortgage {
  BankAndMortgageInfo = 'BANK_AND_MORTGAGE_INFO',
  MortgageConsultation = 'MORTGAGE_CONSULTATION',
  MortgageInfo = 'MORTGAGE_INFO',
  MortgageTakeOver = 'MORTGAGE_TAKE_OVER',
  MultiProposeCredit = 'MULTI_PROPOSE_CREDIT'
}

export enum EnumHomeAppliance {
  HomeApplianceAc = 'HOME_APPLIANCE_AC',
  HomeApplianceCctv = 'HOME_APPLIANCE_CCTV',
  HomeApplianceKitchen = 'HOME_APPLIANCE_KITCHEN',
  HomeApplianceRefrigerator = 'HOME_APPLIANCE_REFRIGERATOR',
  HomeApplianceSink = 'HOME_APPLIANCE_SINK',
  HomeApplianceStove = 'HOME_APPLIANCE_STOVE',
  HomeApplianceWashingMachine = 'HOME_APPLIANCE_WASHING_MACHINE',
  HomeApplianceWaterHeater = 'HOME_APPLIANCE_WATER_HEATER'
}

export enum EnumHotelFacilitiesGeneral {
  Ac = 'AC',
  Access_24HrCheckIn = 'ACCESS_24HR_CHECK_IN',
  AirportShuttle = 'AIRPORT_SHUTTLE',
  Bar = 'BAR',
  Cafe = 'CAFE',
  Cctv = 'CCTV',
  Childcare = 'CHILDCARE',
  DisabledFriendly = 'DISABLED_FRIENDLY',
  EarlyCheckIn = 'EARLY_CHECK_IN',
  Gymnastics = 'GYMNASTICS',
  HotPool = 'HOT_POOL',
  JoggingTrack = 'JOGGING_TRACK',
  KidsPlayground = 'KIDS_PLAYGROUND',
  KidsPool = 'KIDS_POOL',
  LateCheckOut = 'LATE_CHECK_OUT',
  Laundromat = 'LAUNDROMAT',
  Lift = 'LIFT',
  Park = 'PARK',
  Pool = 'POOL',
  Porter = 'PORTER',
  Receptionist = 'RECEPTIONIST',
  RentCar = 'RENT_CAR',
  SecurityStaff = 'SECURITY_STAFF',
  ValetParking = 'VALET_PARKING',
  Wifi = 'WIFI'
}

export enum EnumHotelFacilitiesNearby {
  Airport = 'AIRPORT',
  Hospital = 'HOSPITAL',
  HouseOfWorship = 'HOUSE_OF_WORSHIP',
  PublicTransportation = 'PUBLIC_TRANSPORTATION',
  Restaurant = 'RESTAURANT',
  School = 'SCHOOL',
  ShoppingCenter = 'SHOPPING_CENTER',
  TraditionalMarket = 'TRADITIONAL_MARKET'
}

export enum EnumHotelFacilitiesRoom {
  Ac = 'AC',
  BarAccess = 'BAR_ACCESS',
  CableTv = 'CABLE_TV',
  ExtraBed = 'EXTRA_BED',
  HairDryer = 'HAIR_DRYER',
  Jacuzzi = 'JACUZZI',
  MiniBar = 'MINI_BAR',
  PhoneLine = 'PHONE_LINE',
  PoolAccess = 'POOL_ACCESS',
  Refrigerator = 'REFRIGERATOR',
  Toiletries = 'TOILETRIES',
  Wastafel = 'WASTAFEL',
  WaterHeater = 'WATER_HEATER',
  Wifi = 'WIFI'
}

export enum EnumKostFacilitiesGeneral {
  Cctv = 'CCTV',
  CleaningStaff = 'CLEANING_STAFF',
  ClothesLine = 'CLOTHES_LINE',
  Dispensers = 'DISPENSERS',
  Gymnastics = 'GYMNASTICS',
  KitchenSet = 'KITCHEN_SET',
  Laundromat = 'LAUNDROMAT',
  Microwave = 'MICROWAVE',
  Park = 'PARK',
  Pool = 'POOL',
  Refrigerator = 'REFRIGERATOR',
  SecurityStaff = 'SECURITY_STAFF',
  Stove = 'STOVE',
  WashingMachine = 'WASHING_MACHINE',
  Wastafel = 'WASTAFEL',
  Wifi = 'WIFI'
}

export enum EnumKostFacilitiesRoom {
  Ac = 'AC',
  CableTv = 'CABLE_TV',
  CleanWater = 'CLEAN_WATER',
  Mattress = 'MATTRESS',
  Mirror = 'MIRROR',
  Shower = 'SHOWER',
  SitToilet = 'SIT_TOILET',
  SquatToilet = 'SQUAT_TOILET',
  Table = 'TABLE',
  Television = 'TELEVISION',
  Wardrobe = 'WARDROBE',
  WaterHeater = 'WATER_HEATER',
  Wifi = 'WIFI'
}

/** Defines the recipient type for an award link. */
export enum EnumLinkAwardRecipientType {
  LinkAwardRecipientTypeAgency = 'LINK_AWARD_RECIPIENT_TYPE_AGENCY',
  LinkAwardRecipientTypeAgent = 'LINK_AWARD_RECIPIENT_TYPE_AGENT'
}

export enum EnumListingEnquirySort {
  Newest = 'NEWEST',
  Oldest = 'OLDEST',
  PriceAsc = 'PRICE_ASC',
  PriceDesc = 'PRICE_DESC'
}

export enum EnumListingType {
  PrimaryListingType = 'PRIMARY_LISTING_TYPE',
  SecondaryListingType = 'SECONDARY_LISTING_TYPE',
  UndefinedListingType = 'UNDEFINED_LISTING_TYPE'
}

export enum EnumLocationType {
  ApartmentVenue = 'APARTMENT_VENUE',
  Building = 'BUILDING',
  City = 'CITY',
  Country = 'COUNTRY',
  District = 'DISTRICT',
  Estate = 'ESTATE',
  Poi = 'POI',
  PostalCode = 'POSTAL_CODE',
  Province = 'PROVINCE',
  Street = 'STREET',
  Venue = 'VENUE',
  Village = 'VILLAGE'
}

export enum EnumMarketerType {
  MarketertypeOfficialDeveloper = 'MARKETERTYPE_OFFICIAL_DEVELOPER',
  MarketertypeOfficialManagement = 'MARKETERTYPE_OFFICIAL_MANAGEMENT',
  MarketertypeOfficialPartner = 'MARKETERTYPE_OFFICIAL_PARTNER',
  MarketertypeOfficialProjectMarketer = 'MARKETERTYPE_OFFICIAL_PROJECT_MARKETER',
  MarketertypeOthers = 'MARKETERTYPE_OTHERS'
}

export enum EnumMortgageMarketType {
  Primary = 'PRIMARY',
  Secondary = 'SECONDARY'
}

export enum EnumNearbyTo {
  City = 'CITY',
  District = 'DISTRICT',
  Property = 'PROPERTY'
}

export enum EnumNearestLocationSort {
  ListingCount = 'LISTING_COUNT',
  Radius = 'RADIUS'
}

export enum EnumOccupancyType {
  PrivateRoom = 'PRIVATE_ROOM',
  SharedRoom = 'SHARED_ROOM',
  WholeVilla = 'WHOLE_VILLA'
}

export enum EnumPriceType {
  Rent = 'RENT',
  Sale = 'SALE'
}

export enum EnumPriceUnitType {
  Are = 'ARE',
  Hectare = 'HECTARE',
  Squaremeter = 'SQUAREMETER'
}

export enum EnumPriceVenue {
  RentAnnual_12M_24M = 'RENT_ANNUAL_12M_24M',
  RentAnnual_24M_36M = 'RENT_ANNUAL_24M_36M',
  RentAnnual_36M_48M = 'RENT_ANNUAL_36M_48M',
  RentAnnual_48M_60M = 'RENT_ANNUAL_48M_60M',
  RentAnnual_60M_72M = 'RENT_ANNUAL_60M_72M',
  RentAnnualLessThan_12M = 'RENT_ANNUAL_LESS_THAN_12M',
  RentAnnualMoreThan_72M = 'RENT_ANNUAL_MORE_THAN_72M',
  Sale_1B_1_5B = 'SALE_1B_1_5B',
  Sale_100M_400M = 'SALE_100M_400M',
  Sale_400M_600M = 'SALE_400M_600M',
  Sale_600M_800M = 'SALE_600M_800M',
  Sale_800M_1B = 'SALE_800M_1B',
  SaleLessThan_100M = 'SALE_LESS_THAN_100M',
  SaleMoreThan_1_5B = 'SALE_MORE_THAN_1_5B'
}

export enum EnumProjectType {
  Lgp = 'LGP',
  LgpPlus = 'LGP_PLUS',
  Pasti = 'PASTI'
}

export enum EnumPropertyLocation {
  Alleyway = 'ALLEYWAY',
  HousingComplex = 'HOUSING_COMPLEX',
  Roadside = 'ROADSIDE',
  Rustic = 'RUSTIC'
}

export enum EnumPropertyStyleConcept {
  AmericanClassic = 'AMERICAN_CLASSIC',
  Contemporary = 'CONTEMPORARY',
  GlassHouseModern = 'GLASS_HOUSE_MODERN',
  Industrial = 'INDUSTRIAL',
  Minimalist = 'MINIMALIST',
  MinimalistModern = 'MINIMALIST_MODERN',
  Modern = 'MODERN',
  Pavilion = 'PAVILION',
  Scandinavian = 'SCANDINAVIAN',
  Townhouse = 'TOWNHOUSE'
}

export enum EnumRegulations {
  Access_24Hours = 'ACCESS_24_HOURS',
  FreeStayGuest = 'FREE_STAY_GUEST',
  NoSmoking = 'NO_SMOKING',
  OppositeSexNotAllowed = 'OPPOSITE_SEX_NOT_ALLOWED',
  PetFriendly = 'PET_FRIENDLY'
}

export enum EnumRenovationTime {
  RenovationTime_1To3Month = 'RENOVATION_TIME_1TO3_MONTH',
  RenovationTime_3To6Month = 'RENOVATION_TIME_3TO6_MONTH',
  RenovationTimeMoreThan_6Month = 'RENOVATION_TIME_MORE_THAN_6_MONTH',
  RenovationTimeSoon = 'RENOVATION_TIME_SOON'
}

export enum EnumRentType {
  Annual = 'ANNUAL',
  Daily = 'DAILY',
  Monthly = 'MONTHLY',
  Weekly = 'WEEKLY'
}

export enum EnumResidentialFacility {
  ResidentialFacilityBbqSpot = 'RESIDENTIAL_FACILITY_BBQ_SPOT',
  ResidentialFacilityCctv = 'RESIDENTIAL_FACILITY_CCTV',
  ResidentialFacilityJoggingTrack = 'RESIDENTIAL_FACILITY_JOGGING_TRACK',
  ResidentialFacilityKidsPlayground = 'RESIDENTIAL_FACILITY_KIDS_PLAYGROUND',
  ResidentialFacilityLaundry = 'RESIDENTIAL_FACILITY_LAUNDRY',
  ResidentialFacilityMiniMarket = 'RESIDENTIAL_FACILITY_MINI_MARKET',
  ResidentialFacilityMosque = 'RESIDENTIAL_FACILITY_MOSQUE',
  ResidentialFacilityOneGateSystem = 'RESIDENTIAL_FACILITY_ONE_GATE_SYSTEM',
  ResidentialFacilityPark = 'RESIDENTIAL_FACILITY_PARK',
  ResidentialFacilityParkingAccess = 'RESIDENTIAL_FACILITY_PARKING_ACCESS',
  ResidentialFacilityParkingArea = 'RESIDENTIAL_FACILITY_PARKING_AREA',
  ResidentialFacilityPlayground = 'RESIDENTIAL_FACILITY_PLAYGROUND',
  ResidentialFacilityPool = 'RESIDENTIAL_FACILITY_POOL',
  ResidentialFacilityRestaurant = 'RESIDENTIAL_FACILITY_RESTAURANT',
  ResidentialFacilityRooftop = 'RESIDENTIAL_FACILITY_ROOFTOP',
  ResidentialFacilitySecurity = 'RESIDENTIAL_FACILITY_SECURITY',
  ResidentialFacilitySecurity_24Hours = 'RESIDENTIAL_FACILITY_SECURITY_24_HOURS',
  ResidentialFacilitySportClub = 'RESIDENTIAL_FACILITY_SPORT_CLUB'
}

export enum EnumRoadWith {
  FourCars = 'FOUR_CARS',
  OneCar = 'ONE_CAR',
  ThreeCars = 'THREE_CARS',
  TwoCars = 'TWO_CARS'
}

export enum EnumRoomAllocation {
  FemaleBoardingHouse = 'FEMALE_BOARDING_HOUSE',
  MaleBoardingHouse = 'MALE_BOARDING_HOUSE',
  MarriedCouplesBoardingHouse = 'MARRIED_COUPLES_BOARDING_HOUSE',
  MixedBoardingHouse = 'MIXED_BOARDING_HOUSE'
}

export enum EnumRoomFacility {
  RoomFacilityAc = 'ROOM_FACILITY_AC',
  RoomFacilityBackyard = 'ROOM_FACILITY_BACKYARD',
  RoomFacilityBoxTruckAccess = 'ROOM_FACILITY_BOX_TRUCK_ACCESS',
  RoomFacilityCctv = 'ROOM_FACILITY_CCTV',
  RoomFacilityClothesLine = 'ROOM_FACILITY_CLOTHES_LINE',
  RoomFacilityContainerAccess = 'ROOM_FACILITY_CONTAINER_ACCESS',
  RoomFacilityElevator = 'ROOM_FACILITY_ELEVATOR',
  RoomFacilityEmployeesMess = 'ROOM_FACILITY_EMPLOYEES_MESS',
  RoomFacilityEmployeeCanteen = 'ROOM_FACILITY_EMPLOYEE_CANTEEN',
  RoomFacilityFishPond = 'ROOM_FACILITY_FISH_POND',
  RoomFacilityFussoAccess = 'ROOM_FACILITY_FUSSO_ACCESS',
  RoomFacilityGenset = 'ROOM_FACILITY_GENSET',
  RoomFacilityLaundromat = 'ROOM_FACILITY_LAUNDROMAT',
  RoomFacilityLoadingDock = 'ROOM_FACILITY_LOADING_DOCK',
  RoomFacilityMeetingRoom = 'ROOM_FACILITY_MEETING_ROOM',
  RoomFacilityMiniMarket = 'ROOM_FACILITY_MINI_MARKET',
  RoomFacilityOfficeRoom = 'ROOM_FACILITY_OFFICE_ROOM',
  RoomFacilityPark = 'ROOM_FACILITY_PARK',
  RoomFacilityParkingArea = 'ROOM_FACILITY_PARKING_AREA',
  RoomFacilityPhoneLine = 'ROOM_FACILITY_PHONE_LINE',
  RoomFacilityPool = 'ROOM_FACILITY_POOL',
  RoomFacilityRoofTop = 'ROOM_FACILITY_ROOF_TOP',
  RoomFacilitySecurity = 'ROOM_FACILITY_SECURITY',
  RoomFacilitySmallMosque = 'ROOM_FACILITY_SMALL_MOSQUE',
  RoomFacilityTerrace = 'ROOM_FACILITY_TERRACE',
  RoomFacilityWasteDisposal = 'ROOM_FACILITY_WASTE_DISPOSAL',
  RoomFacilityWifi = 'ROOM_FACILITY_WIFI'
}

export enum EnumRoomType {
  ConnectingRoom = 'CONNECTING_ROOM',
  DeluxeRoom = 'DELUXE_ROOM',
  DisabledRoom = 'DISABLED_ROOM',
  DoubleRoom = 'DOUBLE_ROOM',
  FamilyRoom = 'FAMILY_ROOM',
  JuniorSuiteRoom = 'JUNIOR_SUITE_ROOM',
  PresidentialSuite = 'PRESIDENTIAL_SUITE',
  SingleRoom = 'SINGLE_ROOM',
  SmokingRoom = 'SMOKING_ROOM',
  StandardRoom = 'STANDARD_ROOM',
  SuiteRoom = 'SUITE_ROOM',
  SuperiorRoom = 'SUPERIOR_ROOM',
  TwinRoom = 'TWIN_ROOM'
}

export enum EnumSavedSearchSort {
  LastVisited = 'LAST_VISITED',
  RecentAdded = 'RECENT_ADDED'
}

export enum EnumSceneries {
  Beach = 'BEACH',
  CityPark = 'CITY_PARK',
  Mountains = 'MOUNTAINS',
  ResidentialArea = 'RESIDENTIAL_AREA',
  Rural = 'RURAL',
  Urban = 'URBAN'
}

export enum EnumSearchSeenType {
  All = 'ALL',
  SavedSearch = 'SAVED_SEARCH',
  Search = 'SEARCH',
  Visited = 'VISITED'
}

export enum EnumSearchSortSeenType {
  Highprice = 'HIGHPRICE',
  Latest = 'LATEST',
  Lowprice = 'LOWPRICE',
  Oldest = 'OLDEST'
}

export enum EnumSocialMedia {
  Facebook = 'FACEBOOK',
  Instagram = 'INSTAGRAM',
  Linkedin = 'LINKEDIN',
  Tiktok = 'TIKTOK'
}

/** Sorting options for awards */
export enum EnumSortAward {
  SortAwardCreatedAtAsc = 'SORT_AWARD_CREATED_AT_ASC',
  SortAwardCreatedAtDesc = 'SORT_AWARD_CREATED_AT_DESC',
  SortAwardNameAsc = 'SORT_AWARD_NAME_ASC',
  SortAwardNameDesc = 'SORT_AWARD_NAME_DESC',
  SortAwardPeriodAsc = 'SORT_AWARD_PERIOD_ASC',
  SortAwardPeriodDesc = 'SORT_AWARD_PERIOD_DESC',
  SortAwardUpdatedAtAsc = 'SORT_AWARD_UPDATED_AT_ASC',
  SortAwardUpdatedAtDesc = 'SORT_AWARD_UPDATED_AT_DESC'
}

export enum EnumSortFindDeveloper {
  MostProjectDesc = 'MOST_PROJECT_DESC',
  PriceProjectAsc = 'PRICE_PROJECT_ASC'
}

export enum EnumSortGetSpamNumbers {
  CreatedTimeAsc = 'CREATED_TIME_ASC',
  CreatedTimeDesc = 'CREATED_TIME_DESC',
  PhoneNumberAsc = 'PHONE_NUMBER_ASC',
  PhoneNumberDesc = 'PHONE_NUMBER_DESC',
  SourceAsc = 'SOURCE_ASC',
  SourceDesc = 'SOURCE_DESC'
}

export enum EnumSourceSeenType {
  SavedSearch = 'SAVED_SEARCH',
  Search = 'SEARCH',
  Visited = 'VISITED'
}

export enum EnumSourceSpamNumbers {
  Nnid = 'NNID',
  R123 = 'R123'
}

export enum EnumSpecialOffer {
  FastSelling = 'FAST_SELLING',
  Negotiable = 'NEGOTIABLE',
  PriceDrop = 'PRICE_DROP'
}

export enum EnumSportFacility {
  SportFacilityBadmintonCourt = 'SPORT_FACILITY_BADMINTON_COURT',
  SportFacilityBasketballCourt = 'SPORT_FACILITY_BASKETBALL_COURT',
  SportFacilityGymnastics = 'SPORT_FACILITY_GYMNASTICS',
  SportFacilityJoggingTrack = 'SPORT_FACILITY_JOGGING_TRACK',
  SportFacilitySoccerField = 'SPORT_FACILITY_SOCCER_FIELD',
  SportFacilityTennisCourt = 'SPORT_FACILITY_TENNIS_COURT',
  SportFacilityVolleyballCourt = 'SPORT_FACILITY_VOLLEYBALL_COURT'
}

/** Status options for an award */
export enum EnumStatusAward {
  AwardActived = 'AWARD_ACTIVED',
  AwardInactive = 'AWARD_INACTIVE',
  AwardRemoved = 'AWARD_REMOVED'
}

export enum EnumStatusConsumerMortgage {
  BelumDiajukan = 'BELUM_DIAJUKAN',
  Diajukan = 'DIAJUKAN'
}

export enum EnumStatusProperty {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
  Incomplete = 'INCOMPLETE',
  Pending = 'PENDING',
  Review = 'REVIEW',
  SoldRented = 'SOLD_RENTED'
}

export enum EnumSubChannel {
  All = 'ALL',
  AllSecondary = 'ALL_SECONDARY',
  NewLaunch = 'NEW_LAUNCH',
  SubInternational = 'SUB_INTERNATIONAL',
  SubRent = 'SUB_RENT',
  SubSale = 'SUB_SALE'
}

export enum EnumSubsidiaryStatus {
  Accepted = 'ACCEPTED',
  CancelledBySubs = 'CANCELLED_BY_SUBS',
  New = 'NEW',
  Rejected = 'REJECTED',
  Unlinked = 'UNLINKED',
  Withdrawn = 'WITHDRAWN'
}

export enum EnumSuggestionStatus {
  SuggeestionStatusActive = 'SUGGEESTION_STATUS_ACTIVE',
  SuggeestionStatusInactive = 'SUGGEESTION_STATUS_INACTIVE'
}

export enum EnumTypeOtp {
  Sms = 'SMS',
  Whatsapp = 'WHATSAPP'
}

export enum EnumUnitType {
  UnitTypeAtticRoom = 'UNIT_TYPE_ATTIC_ROOM',
  UnitTypeMezanin = 'UNIT_TYPE_MEZANIN',
  UnitTypeStudio = 'UNIT_TYPE_STUDIO'
}

export enum EnumUserType {
  Agent = 'AGENT',
  Developer = 'DEVELOPER'
}

export enum EnumVenueSearchSort {
  ListingCount = 'LISTING_COUNT',
  Nearest = 'NEAREST',
  PriceRentHighest = 'PRICE_RENT_HIGHEST',
  PriceRentLowest = 'PRICE_RENT_LOWEST',
  PriceSaleHighest = 'PRICE_SALE_HIGHEST',
  PriceSaleLowest = 'PRICE_SALE_LOWEST'
}

export enum EnumVenueStatus {
  Publish = 'PUBLISH',
  Unpublish = 'UNPUBLISH'
}

export enum EnumVenueType {
  Apartment = 'APARTMENT',
  Housing = 'HOUSING'
}

export enum EnumVillaFacilitiesGeneral {
  Ac = 'AC',
  BbqArea = 'BBQ_AREA',
  Breakfast = 'BREAKFAST',
  CableTv = 'CABLE_TV',
  Cctv = 'CCTV',
  Gymnastics = 'GYMNASTICS',
  KitchenSet = 'KITCHEN_SET',
  Microwave = 'MICROWAVE',
  Pool = 'POOL',
  Refrigerator = 'REFRIGERATOR',
  SmartTv = 'SMART_TV',
  Stove = 'STOVE',
  WashingMachine = 'WASHING_MACHINE',
  Wifi = 'WIFI'
}

export enum EnumVillaFacilitiesRoom {
  Ac = 'AC',
  CableTv = 'CABLE_TV',
  ExtraBed = 'EXTRA_BED',
  HairDryer = 'HAIR_DRYER',
  PhoneLine = 'PHONE_LINE',
  Refrigerator = 'REFRIGERATOR',
  Toiletries = 'TOILETRIES',
  Wastafel = 'WASTAFEL',
  WaterHeater = 'WATER_HEATER',
  Wifi = 'WIFI'
}

export type EventEnquirySessionRequest = {
  eventName: Scalars['String']['input'];
};

export enum ExchangeEnquirySessionStatus {
  /** A status indicating user has already logged in and their enquiry has been counted */
  AlreadyLoggedIn = 'ALREADY_LOGGED_IN',
  /** A status indicating client has successfully completed the login exchange process */
  ClientExchangedLogin = 'CLIENT_EXCHANGED_LOGIN',
  /** A status indicating client has returned to the application */
  ClientVisitedBackApp = 'CLIENT_VISITED_BACK_APP',
  /** A status indicating WhatsApp Business Account (WABA) flow has been initiated from client side */
  ClientWabaInitiated = 'CLIENT_WABA_INITIATED',
  /** A status indicating client has replied via WABA but identity verification failed */
  ClientWabaRepliedNotVerified = 'CLIENT_WABA_REPLIED_NOT_VERIFIED',
  /** A status indicating client has replied via WABA and their identity was successfully verified */
  ClientWabaRepliedVerified = 'CLIENT_WABA_REPLIED_VERIFIED',
  /** A status indicating client (agent) has replied via WABA and their identity was successfully verified */
  ClientWabaRepliedVerifiedAgent = 'CLIENT_WABA_REPLIED_VERIFIED_AGENT',
  /**
   * A status indicating client has replied via WABA but their identity as property seeker as well as agent
   *   This mean the phone number registered as agent's contact and registered as property seeker's phone that used to login
   */
  ClientWabaRepliedVerifiedBoth = 'CLIENT_WABA_REPLIED_VERIFIED_BOTH',
  /** A status indicating the session token has expired */
  Expired = 'EXPIRED',
  /** A status indicating failure in client's WABA reply process */
  FailedReplyClientWaba = 'FAILED_REPLY_CLIENT_WABA',
  /** A request that is pending further action, typically waiting for webhook response */
  Pending = 'PENDING',
  /** A status indicating the request was blocked due to spam detection */
  SpamBlocked = 'SPAM_BLOCKED'
}

export type ExchangeEnquirySessionTokenDataResponse = {
  __typename?: 'ExchangeEnquirySessionTokenDataResponse';
  claimedToken: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  phoneNumber?: Maybe<Scalars['String']['output']>;
};

export type FacilitiesInLocationWithPropertyRequest = {
  facilities: Array<EnumFacilities>;
  locationType: EnumLocationType;
  locationUuid: Scalars['String']['input'];
  portalID: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
};

export type FacilitiesInLocationWithPropertyResponse = {
  __typename?: 'FacilitiesInLocationWithPropertyResponse';
  facilities?: Maybe<Array<Maybe<FacilitiesResponse>>>;
  location?: Maybe<Location>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
};

export type FacilitiesResponse = {
  __typename?: 'FacilitiesResponse';
  count: Scalars['Int']['output'];
  key?: Maybe<FormattedValue>;
  text: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type FacingTypeInLocationWithPropertyRequest = {
  facingType: Array<EnumFacing>;
  locationType: EnumLocationType;
  locationUuid: Scalars['String']['input'];
  portalID: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
};

export type FacingTypeInLocationWithPropertyResponse = {
  __typename?: 'FacingTypeInLocationWithPropertyResponse';
  facingType?: Maybe<Array<Maybe<FacingTypeResponse>>>;
  location?: Maybe<Location>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
};

export type FacingTypeResponse = {
  __typename?: 'FacingTypeResponse';
  count: Scalars['Int']['output'];
  furnishType: FormattedValue;
  text: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type FilterByPropertyType = {
  bathroomTypes?: InputMaybe<Array<InputMaybe<EnumBathroomType>>>;
  /**
   * bedroomCount is used to filter listings by how many bedrooms are available
   * Right now, only for apartment
   */
  bedroomCount?: InputMaybe<Array<Scalars['Int']['input']>>;
  feeIncludesQuery?: InputMaybe<Array<InputMaybe<EnumFeeIncludes>>>;
  /** General facilities for new property types like Kost, Villa, and Hotel */
  generalFacilities?: InputMaybe<Array<InputMaybe<EnumFacilityV3>>>;
  /** Home appliances filter (Currently only applicable for House) */
  homeAppliances?: InputMaybe<Array<InputMaybe<EnumHomeAppliance>>>;
  maxMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  minMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  minMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  /** Nearby facilities for Hotel */
  nearbyFacilities?: InputMaybe<Array<InputMaybe<EnumFacilityV3>>>;
  /**
   * Specifies the property type.
   * Supported property types: House, Apartment, ShopHouse, Factory, OfficeSpace, CommercialSpace, Warehouse, Kost, Villa, Hotel.
   * Property Type Grouping such as Residential and Accommodation (Penginapan) do not apply for this request.
   * Property Type for New Launch is also excluded from this request.
   */
  propertyType: Scalars['Int']['input'];
  /** Residential facilities filter for properties like House and Apartment */
  residentialFacilities?: InputMaybe<Array<InputMaybe<EnumResidentialFacility>>>;
  /** Room Allocation only for Kost */
  roomAllocations?: InputMaybe<Array<InputMaybe<EnumRoomAllocation>>>;
  /** Room facilities filter for properties such as House, Apartment, ShopHouse, Factory, OfficeSpace, CommercialSpace, Warehouse */
  roomFacilities?: InputMaybe<Array<InputMaybe<EnumRoomFacility>>>;
  /** Room V3 facilities for new property types such as Kost, Villa, and Hotel */
  roomV3Facilities?: InputMaybe<Array<InputMaybe<EnumFacilityV3>>>;
  /** Sports facilities filter (Currently only applicable for House) */
  sportsFacilities?: InputMaybe<Array<InputMaybe<EnumSportFacility>>>;
  /**
   * List of unit types to filter properties by.
   * This field allows you to filter properties based on the type of unit (e.g., Mezzanine, Attic, Studio).
   * The filter will use OR logic, meaning a property will match if it has any of the specified unit types.
   */
  unitTypes?: InputMaybe<Array<InputMaybe<EnumUnitType>>>;
};

export type FilterByPropertyTypeInput = {
  bedroomsCount?: InputMaybe<Array<Scalars['Int']['input']>>;
  maxBuildingSize?: InputMaybe<Scalars['Int']['input']>;
  minBuildingSize?: InputMaybe<Scalars['Int']['input']>;
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  unitTypes?: InputMaybe<Array<InputMaybe<EnumUnitType>>>;
};

export type FilterByPropertyTypeParsed = {
  __typename?: 'FilterByPropertyTypeParsed';
  bathroomTypes?: Maybe<Array<Maybe<EnumBathroomType>>>;
  /** bedroomCount is used to filter listings by how many bedrooms are available  */
  bedroomCount?: Maybe<Array<Scalars['Int']['output']>>;
  feeIncludesQuery?: Maybe<Array<Maybe<EnumFeeIncludes>>>;
  generalFacilities?: Maybe<Array<Maybe<EnumFacilityV3>>>;
  homeAppliances?: Maybe<Array<Maybe<EnumHomeAppliance>>>;
  maxMaidBathrooms?: Maybe<Scalars['Int']['output']>;
  maxMaidBedrooms?: Maybe<Scalars['Int']['output']>;
  minMaidBathrooms?: Maybe<Scalars['Int']['output']>;
  minMaidBedrooms?: Maybe<Scalars['Int']['output']>;
  nearbyFacilities?: Maybe<Array<Maybe<EnumFacilityV3>>>;
  propertyType: Scalars['Int']['output'];
  residentialFacilities?: Maybe<Array<Maybe<EnumResidentialFacility>>>;
  roomAllocations?: Maybe<Array<Maybe<EnumRoomAllocation>>>;
  roomFacilities?: Maybe<Array<Maybe<EnumRoomFacility>>>;
  roomV3Facilities?: Maybe<Array<Maybe<EnumFacilityV3>>>;
  sportsFacilities?: Maybe<Array<Maybe<EnumSportFacility>>>;
  unitTypes?: Maybe<Array<Maybe<EnumUnitType>>>;
};

export type FindDeveloperByFiltersRequest = {
  developerOriginId?: InputMaybe<Scalars['String']['input']>;
  locations?: InputMaybe<Array<Scalars['String']['input']>>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  portalId: Scalars['Int']['input'];
  projectOriginId?: InputMaybe<Scalars['String']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  sortBy?: InputMaybe<EnumSortFindDeveloper>;
};

export type FindDeveloperByFiltersResponse = {
  __typename?: 'FindDeveloperByFiltersResponse';
  developers?: Maybe<Array<Developer>>;
  paginationResponse?: Maybe<PaginationResponse>;
  title: Scalars['String']['output'];
};

export type FindOrganizationByFiltersRequest = {
  name?: InputMaybe<Scalars['String']['input']>;
  paginationRequest: PaginationRequest;
  parentUuid?: InputMaybe<Scalars['String']['input']>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type FindOrganizationByFiltersResponse = {
  __typename?: 'FindOrganizationByFiltersResponse';
  organizations?: Maybe<Array<Organization>>;
  paginationResponse?: Maybe<PaginationResponse>;
};

export type FindPropertiesByFiltersRequest = {
  /**
   * agentUUIDs is used to filter listings by agents
   * Note: don't be confused with agents field in FindPropertiesByFiltersRequest
   */
  agentUUIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  agents?: InputMaybe<Scalars['String']['input']>;
  /** auctionDate is used to filter listings by auction date and status. */
  auctionDate?: InputMaybe<Array<DateFilter>>;
  auctionStatus?: InputMaybe<Array<AuctionStatus>>;
  bathroomTypes?: InputMaybe<Array<InputMaybe<EnumBathroomType>>>;
  bedTypes?: InputMaybe<Array<InputMaybe<EnumBedType>>>;
  /** bedroomCount is used to filter listings by how many bedrooms are available  */
  bedroomCount?: InputMaybe<Array<Scalars['Int']['input']>>;
  buildingNames?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  /**
   * List of certificate types to filter properties by.
   * This field allows you to filter properties based on the certification type
   * The filter will use OR logic, meaning a property will match if it has any of the specified certification types.
   */
  certificate?: InputMaybe<Array<InputMaybe<EnumCertificate>>>;
  /**
   * Represents the unique identifier for a collection. This field is used to query
   * or filter data related to a specific collection within the system.
   *
   * - **Usage**: Provide the UUID of the collection to retrieve or manipulate its data.
   */
  collectionUuid?: InputMaybe<Scalars['String']['input']>;
  excludeCobroke?: InputMaybe<Scalars['Boolean']['input']>;
  excludedOriginIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  /**
   * The 'facilities' filter is used to apply common facilities across all property types.
   * It will apply the selected facilities to all property types without considering their specific categories.
   */
  facilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  facing?: InputMaybe<Array<EnumFacing>>;
  feeIncludesQuery?: InputMaybe<Array<InputMaybe<EnumFeeIncludes>>>;
  /**
   * Filter by the listing's activation date (Epoch Time),
   * excluding any booster activation
   */
  filterByActivateDate?: InputMaybe<DateFilter>;
  /**
   * The 'filterByPropertyTypes' filter allows for specifying filters that are applied to specific property types.
   * Each property type is considered independently (OR logic between property types).
   * Use this to apply filters such as room facilities, residential facilities, etc., based on the specific property type.
   * The filters inside 'FilterByPropertyType' will only apply to the given property type, and multiple property types can be provided with OR logic.
   */
  filterByPropertyTypes?: InputMaybe<Array<InputMaybe<FilterByPropertyType>>>;
  /**
   * flags is used to filter listings by flags that are set on the listing
   *
   * example: flags: ["AYDA", "Subsidi", "e-auction"]
   * will only return listings that have the "AYDA", "Subsidi" and "e-auction" flags set
   */
  flags?: InputMaybe<Array<Scalars['String']['input']>>;
  furnish?: InputMaybe<Array<FurnishType>>;
  hasBreakfast?: InputMaybe<Scalars['Boolean']['input']>;
  hasNoFee?: InputMaybe<Scalars['Boolean']['input']>;
  /** Filtering properties that already set hidden by the selected users. */
  hiddenByUserUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  inHouseFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  installmentFilter?: InputMaybe<InstallmentFilter>;
  isCobroke?: InputMaybe<Scalars['Boolean']['input']>;
  isCombineSearch?: InputMaybe<Scalars['Boolean']['input']>;
  isFastSelling?: InputMaybe<Scalars['Boolean']['input']>;
  isHave360?: InputMaybe<Scalars['Boolean']['input']>;
  isHaveBrochure?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isHaveVideo?: InputMaybe<Scalars['Boolean']['input']>;
  isHighlighted?: InputMaybe<Scalars['Boolean']['input']>;
  isLgp?: InputMaybe<Scalars['Boolean']['input']>;
  isNegotiable?: InputMaybe<Scalars['Boolean']['input']>;
  isNoDownPayment?: InputMaybe<Scalars['Boolean']['input']>;
  isOfficialPartner?: InputMaybe<Scalars['Boolean']['input']>;
  isPasti?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isPricePerMeter?: InputMaybe<Scalars['Boolean']['input']>;
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  locations?: InputMaybe<Array<Scalars['String']['input']>>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  maxBathrooms: Scalars['Int']['input'];
  maxBedrooms: Scalars['Int']['input'];
  maxBuildingSize: Scalars['Int']['input'];
  maxFloors?: InputMaybe<Scalars['Int']['input']>;
  maxLandSize: Scalars['Int']['input'];
  maxListingScore?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  maxPrice: Scalars['Float']['input'];
  maxPriceDropPercentage?: InputMaybe<Scalars['Float']['input']>;
  maxPriceDropUpdated?: InputMaybe<Scalars['Int']['input']>;
  maxRoomSize?: InputMaybe<Scalars['Int']['input']>;
  minBathrooms: Scalars['Int']['input'];
  minBedrooms: Scalars['Int']['input'];
  minBuildingSize: Scalars['Int']['input'];
  minFloors?: InputMaybe<Scalars['Int']['input']>;
  minLandSize: Scalars['Int']['input'];
  minListingScore?: InputMaybe<Scalars['Int']['input']>;
  minMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  minMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  minPrice: Scalars['Float']['input'];
  minPriceDropPercentage?: InputMaybe<Scalars['Float']['input']>;
  minPriceDropUpdated?: InputMaybe<Scalars['Int']['input']>;
  minRoomSize?: InputMaybe<Scalars['Int']['input']>;
  nearbyTo?: InputMaybe<EnumNearbyTo>;
  occupancyTypes?: InputMaybe<Array<InputMaybe<EnumOccupancyType>>>;
  organizationsUUIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  pageReferrerId?: InputMaybe<Scalars['Int']['input']>;
  /**
   * pageType is used to determine which page should be displayed
   * by default it is SRP
   *
   * This field is used for to help determine will flags be displayed grouped by category or not
   * grouped by category will be displayed in the page non-NPL
   */
  pageType?: InputMaybe<PageType>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  portalIds?: InputMaybe<Array<Scalars['Int']['input']>>;
  prefixQuery?: InputMaybe<Array<Scalars['String']['input']>>;
  priceRecommendation?: InputMaybe<Array<InputMaybe<PriceRecommendationRequest>>>;
  /**
   * priceReference is inputted price
   * that will be used for check smallest price difference from property's price
   */
  priceReference?: InputMaybe<Scalars['Float']['input']>;
  priceTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  priceUnitType?: InputMaybe<EnumPriceUnitType>;
  /**
   * primaryAbsoluteSlots is used to set the absolute slots for the primary listing.
   * This field used for better flexibility in managing listing slots.
   */
  primaryAbsoluteSlots?: InputMaybe<Array<Scalars['Int']['input']>>;
  projectType?: InputMaybe<Array<InputMaybe<EnumProjectType>>>;
  propertyLocations?: InputMaybe<Array<InputMaybe<EnumPropertyLocation>>>;
  propertySort: PropertySearchSort;
  propertyStyleConcepts?: InputMaybe<Array<InputMaybe<EnumPropertyStyleConcept>>>;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  queries?: InputMaybe<Array<Scalars['String']['input']>>;
  query: Scalars['String']['input'];
  regulationsQuery?: InputMaybe<Array<InputMaybe<EnumRegulations>>>;
  /** Right now, only works for property_type apartment */
  rentAvailabilityStatus?: InputMaybe<RentAvailabilityStatus>;
  rentTypes?: InputMaybe<Array<InputMaybe<EnumRentType>>>;
  residentialFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  roadWiths?: InputMaybe<Array<InputMaybe<EnumRoadWith>>>;
  /**
   * List of room allocation types to filter properties by.
   * This field allows you to filter properties based on the room allocation type
   * The filter will use OR logic, meaning a property will match if it has any of the specified room allocation types.
   */
  roomAllocations?: InputMaybe<Array<InputMaybe<EnumRoomAllocation>>>;
  roomTypes?: InputMaybe<Array<InputMaybe<EnumRoomType>>>;
  sceneries?: InputMaybe<Array<InputMaybe<EnumSceneries>>>;
  showUDP?: InputMaybe<ShowUdpVariant>;
  sourceUniqueId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Array<EnumStatusProperty>>;
  streetUUIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  subChannel: EnumSubChannel;
  title?: InputMaybe<Scalars['String']['input']>;
  /** tokens is collection of venues' uuid or poi's uuid */
  tokens?: InputMaybe<Array<Scalars['String']['input']>>;
  transactedIncluded: Scalars['Boolean']['input'];
  typeSeenListing?: InputMaybe<EnumSearchSeenType>;
  uniqueId?: InputMaybe<Scalars['String']['input']>;
};

export type FindPropertiesByFiltersRequestParsed = {
  __typename?: 'FindPropertiesByFiltersRequestParsed';
  /**
   * agentUUIDs is used to filter listings by agents
   * Note: don't be confused with agents field in FindPropertiesByFiltersRequest
   */
  agentUUIDs?: Maybe<Array<Scalars['String']['output']>>;
  agents?: Maybe<Scalars['String']['output']>;
  bathroomTypes?: Maybe<Array<Maybe<EnumBathroomType>>>;
  bedTypes?: Maybe<Array<Maybe<EnumBedType>>>;
  buildingNames?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  certificate?: Maybe<Array<Maybe<EnumCertificate>>>;
  excludedOriginIds?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  facilities?: Maybe<Array<Maybe<EnumFacilities>>>;
  facing?: Maybe<Array<EnumFacing>>;
  feeIncludesQuery?: Maybe<Array<Maybe<EnumFeeIncludes>>>;
  /**
   * Filter by the listing's activation date (Epoch Time),
   * excluding any booster activation
   */
  filterByActivateDate?: Maybe<DateFilterParsed>;
  /**
   * The 'filterByPropertyTypes' filter allows for specifying filters that are applied to specific property types.
   * Each property type is considered independently (OR logic between property types).
   * Use this to apply filters such as room facilities, residential facilities, etc., based on the specific property type.
   * The filters inside 'FilterByPropertyType' will only apply to the given property type, and multiple property types can be provided with OR logic.
   */
  filterByPropertyTypes?: Maybe<Array<Maybe<FilterByPropertyTypeParsed>>>;
  filterEncoded?: Maybe<Scalars['String']['output']>;
  /**
   * flags is used to filter listings by flags that are set on the listing
   *
   * example: flags: ["AYDA", "Subsidi", "e-auction"]
   * will only return listings that have the "AYDA", "Subsidi" and "e-auction" flags set
   */
  flags?: Maybe<Array<Scalars['String']['output']>>;
  furnish?: Maybe<Array<FurnishType>>;
  hasBreakfast?: Maybe<Scalars['Boolean']['output']>;
  hasNoFee?: Maybe<Scalars['Boolean']['output']>;
  inHouseFacilities?: Maybe<Array<Maybe<EnumFacilities>>>;
  installmentFilter?: Maybe<InstallmentFilterParsed>;
  isCombineSearch?: Maybe<Scalars['Boolean']['output']>;
  isFastSelling?: Maybe<Scalars['Boolean']['output']>;
  isHave360?: Maybe<Scalars['Boolean']['output']>;
  isHaveBrochure?: Maybe<Scalars['Boolean']['output']>;
  isHavePromo?: Maybe<Scalars['Boolean']['output']>;
  isHaveVideo?: Maybe<Scalars['Boolean']['output']>;
  isHighlighted?: Maybe<Scalars['Boolean']['output']>;
  isNegotiable?: Maybe<Scalars['Boolean']['output']>;
  isNoDownPayment?: Maybe<Scalars['Boolean']['output']>;
  isOfficialPartner?: Maybe<Scalars['Boolean']['output']>;
  isPriceDrop?: Maybe<Scalars['Boolean']['output']>;
  isPricePerMeter?: Maybe<Scalars['Boolean']['output']>;
  isUnderNjop?: Maybe<Scalars['Boolean']['output']>;
  isVerified?: Maybe<Scalars['Boolean']['output']>;
  latitude?: Maybe<Scalars['Float']['output']>;
  locations?: Maybe<Array<Scalars['String']['output']>>;
  longitude?: Maybe<Scalars['Float']['output']>;
  maxBathrooms: Scalars['Int']['output'];
  maxBedrooms: Scalars['Int']['output'];
  maxBuildingSize: Scalars['Int']['output'];
  maxFloors?: Maybe<Scalars['Int']['output']>;
  maxLandSize: Scalars['Int']['output'];
  maxListingScore?: Maybe<Scalars['Int']['output']>;
  maxMaidBathrooms?: Maybe<Scalars['Int']['output']>;
  maxMaidBedrooms?: Maybe<Scalars['Int']['output']>;
  maxPrice: Scalars['Float']['output'];
  maxPriceDropPercentage?: Maybe<Scalars['Float']['output']>;
  maxPriceDropUpdated?: Maybe<Scalars['Int']['output']>;
  maxRoomSize?: Maybe<Scalars['Int']['output']>;
  minBathrooms: Scalars['Int']['output'];
  minBedrooms: Scalars['Int']['output'];
  minBuildingSize: Scalars['Int']['output'];
  minFloors?: Maybe<Scalars['Int']['output']>;
  minLandSize: Scalars['Int']['output'];
  minListingScore?: Maybe<Scalars['Int']['output']>;
  minMaidBathrooms?: Maybe<Scalars['Int']['output']>;
  minMaidBedrooms?: Maybe<Scalars['Int']['output']>;
  minPrice: Scalars['Float']['output'];
  minPriceDropPercentage?: Maybe<Scalars['Float']['output']>;
  minPriceDropUpdated?: Maybe<Scalars['Int']['output']>;
  minRoomSize?: Maybe<Scalars['Int']['output']>;
  modifiedMinPrice: Scalars['Float']['output'];
  nearbyTo?: Maybe<EnumNearbyTo>;
  occupancyTypes?: Maybe<Array<Maybe<EnumOccupancyType>>>;
  offTargetQueries?: Maybe<Array<Scalars['String']['output']>>;
  organizationsUUIDs?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  pageType?: Maybe<PageType>;
  paginationRequestParsed?: Maybe<PaginationRequestParsed>;
  portalIds?: Maybe<Array<Scalars['Int']['output']>>;
  prefixQuery?: Maybe<Array<Scalars['String']['output']>>;
  priceReference?: Maybe<Scalars['Float']['output']>;
  priceTypes?: Maybe<Array<Scalars['Int']['output']>>;
  priceUnitType?: Maybe<EnumPriceUnitType>;
  propertyLocations?: Maybe<Array<Maybe<EnumPropertyLocation>>>;
  propertySort: PropertySearchSort;
  propertyStyleConcepts?: Maybe<Array<Maybe<EnumPropertyStyleConcept>>>;
  propertyTypes?: Maybe<Array<Scalars['Int']['output']>>;
  queries?: Maybe<Array<Scalars['String']['output']>>;
  query: Scalars['String']['output'];
  regulationsQuery?: Maybe<Array<Maybe<EnumRegulations>>>;
  rentTypes?: Maybe<Array<Maybe<EnumRentType>>>;
  residentialFacilities?: Maybe<Array<Maybe<EnumFacilities>>>;
  roadWiths?: Maybe<Array<Maybe<EnumRoadWith>>>;
  roomAllocations?: Maybe<Array<Maybe<EnumRoomAllocation>>>;
  roomTypes?: Maybe<Array<Maybe<EnumRoomType>>>;
  sceneries?: Maybe<Array<Maybe<EnumSceneries>>>;
  showUDP?: Maybe<ShowUdpVariant>;
  sourceUniqueId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Array<EnumStatusProperty>>;
  subChannel: EnumSubChannel;
  title?: Maybe<Scalars['String']['output']>;
  tokens?: Maybe<Array<Scalars['String']['output']>>;
  transactedIncluded: Scalars['Boolean']['output'];
  typeSeenListing?: Maybe<EnumSearchSeenType>;
  uniqueId?: Maybe<Scalars['String']['output']>;
};

export type FindPropertiesByFiltersResponse = {
  __typename?: 'FindPropertiesByFiltersResponse';
  areaSpecialists?: Maybe<Array<Maybe<AreaSpecialist>>>;
  brandKeywordResults?: Maybe<Array<BrandKeywordResult>>;
  commercialNames?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  paginationResponse?: Maybe<PaginationResponse>;
  parsedRequest?: Maybe<FindPropertiesByFiltersRequestParsed>;
  poiNames?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  previewImages?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  priceRecommendation?: Maybe<Array<Maybe<PriceRecommendationResponse>>>;
  properties?: Maybe<Array<Maybe<Property>>>;
  relatedLocation?: Maybe<Array<Maybe<SuggestionResult>>>;
  streetNames?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  venueNames?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type FindRecommendationCountRequest = {
  cityUuids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  priceTypes?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  rentTypes?: InputMaybe<Array<InputMaybe<EnumRentType>>>;
  userUuid?: InputMaybe<Scalars['String']['input']>;
};

export type FindRecommendationCountResponse = {
  __typename?: 'FindRecommendationCountResponse';
  count?: Maybe<FormattedValue>;
};

export type FindRecommendationRequest = {
  cityUuids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  includedOriginIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  priceTypes?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  rentTypes?: InputMaybe<Array<InputMaybe<EnumRentType>>>;
  searchAfter?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<EnumFindRecommendationSort>;
  userUuid?: InputMaybe<Scalars['String']['input']>;
};

export type FindRecommendationResponse = {
  __typename?: 'FindRecommendationResponse';
  count?: Maybe<RecommendationCount>;
  properties?: Maybe<Array<Maybe<Property>>>;
  searchAfter?: Maybe<Scalars['String']['output']>;
};

export type FindUserByFiltersRequest = {
  organizationParentUuid?: InputMaybe<Scalars['String']['input']>;
  organizationUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  portalId: Scalars['Int']['input'];
  query?: InputMaybe<Scalars['String']['input']>;
  userTypes?: InputMaybe<Array<EnumUserType>>;
};

export type FindUserByFiltersResponse = {
  __typename?: 'FindUserByFiltersResponse';
  paginationResponse?: Maybe<PaginationResponse>;
  users?: Maybe<Array<User>>;
};

/** Represents a flag with specific attributes used for categorization or marking. */
export type Flag = {
  __typename?: 'Flag';
  /** Indicates whether the flag is currently active or inactive. */
  active: Scalars['Boolean']['output'];
  /** Category of the flag, used for grouping or classification. */
  category?: Maybe<Scalars['String']['output']>;
  /** The color attributes of the flag, defining its visual representation. */
  colorized: FlagColorAttribute;
  /** Icon associated with the flag, represented as a string. */
  icon?: Maybe<Scalars['String']['output']>;
  /**
   * The label of the flag, used for identification.
   *
   * The displayed label will depend on the `language` header in the request.
   * - If the `language` header is set to "EN", the `label` will return the English version (`labelEN`) as input in Strapi.
   * - If the `language` header is not "EN" or is not provided, the `label` will return the default (original) value.
   */
  label: Scalars['String']['output'];
  /** The sequence number of the flag, used for ordering. */
  sequence: Scalars['Int']['output'];
};

/** Defines the color attributes for a flag, including background and text colors. */
export type FlagColorAttribute = {
  __typename?: 'FlagColorAttribute';
  /** The background color of the flag. */
  background: Scalars['String']['output'];
  /** The text color of the flag, designed to contrast with the background for readability. */
  text: Scalars['String']['output'];
};

/**
 * General profile information of a football club.
 *
 * This section contains editorial and identity information.
 * All fields are represented as strings and rendered as-is by frontend.
 */
export type FootballClubOverview = {
  __typename?: 'FootballClubOverview';
  /**
   * Current club captain.
   *
   * Example:
   * - "Marc Klok"
   */
  captain?: Maybe<Scalars['String']['output']>;
  /**
   * Current head coach (alternative to manager).
   *
   * Example:
   * - "Bojan Hodak"
   */
  coach?: Maybe<Scalars['String']['output']>;
  /**
   * Club description or overview text.
   *
   * May contain multiple sentences or paragraphs.
   */
  description?: Maybe<Scalars['String']['output']>;
  /**
   * Club founding information.
   *
   * Example:
   * - "5 January 1919"
   */
  founded?: Maybe<Scalars['String']['output']>;
  /**
   * Full official club name.
   *
   * Example:
   * - "Persatuan Sepak Bola Indonesia Bandung"
   */
  fullName?: Maybe<Scalars['String']['output']>;
  /**
   * City or region where the club is based.
   *
   * Example:
   * - "Bandung"
   */
  location?: Maybe<Scalars['String']['output']>;
  /**
   * Club logo URL.
   *
   * Can be rendered directly by frontend.
   */
  logoUrl?: Maybe<Scalars['String']['output']>;
  /**
   * Current manager or head coach.
   *
   * Example:
   * - "Bojan Hodak"
   */
  manager?: Maybe<Scalars['String']['output']>;
  /**
   * Commonly used club name.
   *
   * Example:
   * - "Persib Bandung"
   */
  name: Scalars['String']['output'];
  /**
   * Club nicknames.
   *
   * Example:
   * - "Maung Bandung, Pangeran Biru"
   */
  nicknames?: Maybe<Scalars['String']['output']>;
  /**
   * Home stadium name.
   *
   * Example:
   * - "Gelora Bandung Lautan Api"
   */
  stadium?: Maybe<Scalars['String']['output']>;
  /**
   * Main supporter group.
   *
   * Example:
   * - "Bobotoh"
   */
  supporterGroup?: Maybe<Scalars['String']['output']>;
};

/**
 * Football club information section for a specific location.
 *
 * This section aggregates multiple football-related sub-sections
 * such as overview, matches, standings, and players.
 */
export type FootballClubSection = {
  __typename?: 'FootballClubSection';
  /** Upcoming match schedule for the club. */
  matches?: Maybe<FootballMatchesSection>;
  /** General club profile and identity information. */
  overview?: Maybe<FootballClubOverview>;
  /** Player roster for the current season. */
  players?: Maybe<FootballPlayersSection>;
  /**
   * Information about the main data source.
   *
   * Example:
   * - Wikipedia
   * - Official League API
   */
  source: ContentSource;
  /** League standings information for the current season. */
  standings?: Maybe<LeagueStandingsSection>;
};

/** Single upcoming football match. */
export type FootballMatch = {
  __typename?: 'FootballMatch';
  /** Away team information. */
  awayTeam: FootballTeam;
  /** Competition / league of the match. */
  competition: Scalars['String']['output'];
  /**
   * Match date in RFC 3339 full-date format.
   *
   * Format: YYYY-MM-DD
   * Example: "2025-03-12"
   */
  date: Scalars['String']['output'];
  /**
   * Day of week derived by backend.
   * Frontend should use this value directly.
   */
  day: DayOfWeek;
  /** Home team information. */
  homeTeam: FootballTeam;
  /**
   * Kick-off time in 24-hour format (local match time).
   *
   * Format: HH:mm
   * Example: "19:30"
   */
  time: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
  /**
   * Stadium or city where the match is played.
   *
   * Example:
   * - "Gelora Bandung Lautan Api"
   */
  venueName: Scalars['String']['output'];
  /** Indicates whether the match is played at home or away. */
  venueType: MatchVenueType;
};

/**
 * Upcoming football matches for the club.
 *
 * IMPORTANT NOTES:
 * - Only upcoming matches are included.
 * - Past matches are excluded.
 * - Ordering is chronological (nearest match first).
 */
export type FootballMatchesSection = {
  __typename?: 'FootballMatchesSection';
  /**
   * List of upcoming matches.
   *
   * Frontend should render this list as-is.
   */
  items: Array<FootballMatch>;
};

/** Single football player information. */
export type FootballPlayer = {
  __typename?: 'FootballPlayer';
  /**
   * Player full name.
   *
   * Example:
   * - "Marc Klok"
   */
  name: Scalars['String']['output'];
  /**
   * Player photo URL.
   *
   * Can be rendered directly in UI.
   */
  photoUrl?: Maybe<Scalars['String']['output']>;
  /** Player position. */
  position: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

/**
 * Football players roster section.
 *
 * Represents the active squad for a specific season.
 */
export type FootballPlayersSection = {
  __typename?: 'FootballPlayersSection';
  /**
   * List of players in the squad.
   *
   * Ordering is provided by backend.
   * Frontend may re-group players by position if needed.
   */
  players: Array<FootballPlayer>;
  /**
   * Season label.
   *
   * Example:
   * - "2024/2025"
   */
  season: Scalars['String']['output'];
};

/** Basic football team information. */
export type FootballTeam = {
  __typename?: 'FootballTeam';
  /**
   * Team logo URL.
   *
   * Can be rendered directly by frontend.
   */
  logoUrl: Scalars['String']['output'];
  /**
   * Team name.
   *
   * Example:
   * - "Persib Bandung"
   * - "Arema FC"
   */
  name: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type Footer = {
  __typename?: 'Footer';
  footerItems?: Maybe<Array<Maybe<FooterItems>>>;
  title: Scalars['String']['output'];
};

export type FooterAttribute = {
  __typename?: 'FooterAttribute';
  location?: Maybe<FooterLocation>;
  priceType?: Maybe<EnumPriceType>;
  propertyTypeDesc: Scalars['String']['output'];
};

export type FooterItems = {
  __typename?: 'FooterItems';
  attribute?: Maybe<FooterAttribute>;
  locationUuid?: Maybe<Scalars['String']['output']>;
  priceInsight?: Maybe<GetPriceInsightResponse>;
  propertyType?: Maybe<Scalars['Int']['output']>;
  subtitle: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type FooterLocation = {
  __typename?: 'FooterLocation';
  firstLevel: Scalars['String']['output'];
  secondLevel: Scalars['String']['output'];
  thirdLevel: Scalars['String']['output'];
};

export type FormattedPrice = {
  __typename?: 'FormattedPrice';
  formattedValue: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type FormattedPromotion = {
  __typename?: 'FormattedPromotion';
  bgColor?: Maybe<Scalars['String']['output']>;
  iconType?: Maybe<IconType>;
  text: Scalars['String']['output'];
  textColor?: Maybe<Scalars['String']['output']>;
};

export type FormattedValue = {
  __typename?: 'FormattedValue';
  formattedValue: Scalars['String']['output'];
  label: Scalars['String']['output'];
  name: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export enum FurnishType {
  Furnished = 'FURNISHED',
  SemiFurnished = 'SEMI_FURNISHED',
  Unfurnished = 'UNFURNISHED'
}

export type FurnishTypeInLocationWithPropertyRequest = {
  furnishType: Array<FurnishType>;
  locationType: EnumLocationType;
  locationUuid: Scalars['String']['input'];
  portalID: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
};

export type FurnishTypeInLocationWithPropertyResponse = {
  __typename?: 'FurnishTypeInLocationWithPropertyResponse';
  furnishType?: Maybe<Array<Maybe<FurnishTypeResponse>>>;
  location?: Maybe<Location>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
};

export type FurnishTypeResponse = {
  __typename?: 'FurnishTypeResponse';
  count: Scalars['Int']['output'];
  key?: Maybe<FormattedValue>;
  text: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type GenericMutationResponse = MutationResponse & {
  __typename?: 'GenericMutationResponse';
  errorMessage?: Maybe<Scalars['String']['output']>;
  isSuccess: Scalars['Boolean']['output'];
};

export type GetAggregateListingByAttributesRequest = {
  agents?: InputMaybe<Scalars['String']['input']>;
  attributeTypes: Array<EnumAttributesListing>;
  certificate?: InputMaybe<Array<InputMaybe<EnumCertificate>>>;
  facilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  facing?: InputMaybe<Array<EnumFacing>>;
  furnish?: InputMaybe<Array<FurnishType>>;
  inHouseFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  isCombineSearch?: InputMaybe<Scalars['Boolean']['input']>;
  isFastSelling?: InputMaybe<Scalars['Boolean']['input']>;
  isHaveBrochure?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isHighlighted?: InputMaybe<Scalars['Boolean']['input']>;
  isLgp?: InputMaybe<Scalars['Boolean']['input']>;
  isNegotiable?: InputMaybe<Scalars['Boolean']['input']>;
  isPasti?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  locations?: InputMaybe<Array<Scalars['String']['input']>>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  maxBathrooms: Scalars['Int']['input'];
  maxBedrooms: Scalars['Int']['input'];
  maxBuildingSize: Scalars['Int']['input'];
  maxLandSize: Scalars['Int']['input'];
  maxMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  maxPrice: Scalars['Float']['input'];
  maxPriceDropPercentage?: InputMaybe<Scalars['Float']['input']>;
  minBathrooms: Scalars['Int']['input'];
  minBedrooms: Scalars['Int']['input'];
  minBuildingSize: Scalars['Int']['input'];
  minLandSize: Scalars['Int']['input'];
  minMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  minMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  minPrice: Scalars['Float']['input'];
  minPriceDropPercentage?: InputMaybe<Scalars['Float']['input']>;
  portalId: Scalars['Int']['input'];
  priceTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  propertyLocations?: InputMaybe<Array<InputMaybe<EnumPropertyLocation>>>;
  propertyStyleConcepts?: InputMaybe<Array<InputMaybe<EnumPropertyStyleConcept>>>;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  query: Scalars['String']['input'];
  rentTypes?: InputMaybe<Array<InputMaybe<EnumRentType>>>;
  residentialFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  roadWiths?: InputMaybe<Array<InputMaybe<EnumRoadWith>>>;
  sourceUniqueId?: InputMaybe<Scalars['String']['input']>;
  subChannel: EnumSubChannel;
  transactedIncluded: Scalars['Boolean']['input'];
  typeSeenListing?: InputMaybe<EnumSearchSeenType>;
  uniqueId?: InputMaybe<Scalars['String']['input']>;
};

export type GetAggregateListingByAttributesResponse = {
  __typename?: 'GetAggregateListingByAttributesResponse';
  aggregateListings?: Maybe<Array<AttributeResponse>>;
};

export type GetAllActivityRequest = {
  paginationRequest?: InputMaybe<PaginationRequest>;
  sortBy?: InputMaybe<EnumActivitySort>;
  userUuid: Scalars['String']['input'];
};

export type GetAllActivityResponse = {
  __typename?: 'GetAllActivityResponse';
  activites?: Maybe<Array<Maybe<Activity>>>;
  activityLocations?: Maybe<Array<Maybe<ActivityLocation>>>;
  paginationResponse?: Maybe<PaginationResponse>;
};

/** Request for detailed amortization schedule. */
export type GetAmortizationScheduleRequest = {
  /**
   * Bank Program Mode: UUID of the bank loan program.
   * Mutually exclusive with manual rates.
   */
  bankProgramUuid?: InputMaybe<Scalars['String']['input']>;
  /**
   * Down payment as fixed amount or percentage.
   * At least one must be provided.
   */
  downPaymentAmount?: InputMaybe<Scalars['Float']['input']>;
  /** Down payment as percentage (0-100) */
  downPaymentPercentage?: InputMaybe<Scalars['Float']['input']>;
  /** Manual Mode: Fixed interest rate configuration. */
  fixedRate?: InputMaybe<MortgageFixedRateInput>;
  /** Floating rate (in percent) applied after fixed/tiered period. */
  floatingRate?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Property price in IDR.
   * Example: 1500000000
   */
  propertyPrice: Scalars['Float']['input'];
  /**
   * Loan tenor in years.
   * Example: 15
   */
  tenorYears: Scalars['Int']['input'];
  /** Manual Mode: Tiered interest rate configurations. */
  tieredRates?: InputMaybe<Array<MortgageTieredRateInput>>;
};

/** Response containing detailed month-by-month amortization schedule. */
export type GetAmortizationScheduleResponse = {
  __typename?: 'GetAmortizationScheduleResponse';
  /** Month-by-month payment breakdown */
  schedule: Array<AmortizationScheduleEntry>;
  /** Summary information */
  summary: AmortizationSummary;
};

export type GetAwardByUuidRequest = {
  uuid: Scalars['String']['input'];
};

export type GetAwardByUuidResponse = {
  __typename?: 'GetAwardByUUIDResponse';
  award?: Maybe<AwardResponse>;
};

export type GetAwardsRequest = {
  awardTypes?: InputMaybe<Array<InputMaybe<EnumAwardType>>>;
  /** Search by name using a LIKE query. */
  name?: InputMaybe<Scalars['String']['input']>;
  paginationRequest: PaginationRequest;
  periodGte?: InputMaybe<Scalars['String']['input']>;
  /**
   * Filter by award period using LTE or GTE conditions
   * Format: YYYY-MM-DD, example: 2025-01-31
   */
  periodLte?: InputMaybe<Scalars['String']['input']>;
  sort?: InputMaybe<EnumSortAward>;
  status?: InputMaybe<Array<InputMaybe<EnumStatusAward>>>;
  uuids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type GetAwardsResponse = {
  __typename?: 'GetAwardsResponse';
  awards?: Maybe<Array<AwardResponse>>;
  paginationResponse?: Maybe<PaginationResponse>;
};

export type GetBankByUuidRequest = {
  uuid: Scalars['String']['input'];
};

export type GetBankByUuidResponse = {
  __typename?: 'GetBankByUUIDResponse';
  bank?: Maybe<Bank>;
};

export type GetBankLoanProgramByUuidRequest = {
  uuid: Scalars['String']['input'];
};

export type GetBankLoanProgramByUuidResponse = {
  __typename?: 'GetBankLoanProgramByUUIDResponse';
  bankLoanProgram?: Maybe<BankLoanProgram>;
};

export type GetBankLoanProgramsRequest = {
  filter?: InputMaybe<BankLoanProgramFilterRequest>;
  pagination: PaginationRequest;
  sort: BankLoanProgramSort;
};

export type GetBankLoanProgramsResponse = {
  __typename?: 'GetBankLoanProgramsResponse';
  bankLoanPrograms?: Maybe<Array<BankLoanProgram>>;
  paginationResponse?: Maybe<PaginationResponse>;
};

/** Request for fetching banks with their loan programs and pre-calculated simulations. */
export type GetBankProgramsWithSimulationRequest = {
  /**
   * Filter: Only include banks with these UUIDs.
   * If not provided, returns all banks.
   */
  bankUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  /**
   * Down payment as fixed amount in IDR.
   * Mutually exclusive with downPaymentPercentage.
   */
  downPaymentAmount?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Down payment as percentage of property price (0-100).
   * Mutually exclusive with downPaymentAmount.
   * Example: 20
   */
  downPaymentPercentage?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Filter: Only include non-bank financial institutions (true) or traditional banks (false).
   * If not provided, returns all.
   */
  isNonBank?: InputMaybe<Scalars['Boolean']['input']>;
  /**
   * Filter: Only include Syariah banks (true) or non-Syariah (false).
   * If not provided, returns all banks.
   */
  isSyariah?: InputMaybe<Scalars['Boolean']['input']>;
  /** User's monthly income for affordability calculation (optional). */
  monthlyIncome?: InputMaybe<Scalars['Float']['input']>;
  /** Pagination request. */
  pagination?: InputMaybe<PaginationRequest>;
  /**
   * Filter: Only include specific program types (e.g., KPR_FIXED, KPR_TIERED).
   * If not provided, returns all program types.
   */
  programTypes?: InputMaybe<Array<ProgramType>>;
  /**
   * Property price in IDR (required for calculation).
   * Example: 1500000000
   */
  propertyPrice: Scalars['Float']['input'];
  /**
   * Sort order for results.
   * Default: RECOMMENDATION
   */
  sort?: InputMaybe<BankProgramSimulationSort>;
  /**
   * Loan tenor in years for simulation.
   * Example: 15
   */
  tenor: Scalars['Int']['input'];
};

/** Response containing banks with their programs and simulations. */
export type GetBankProgramsWithSimulationResponse = {
  __typename?: 'GetBankProgramsWithSimulationResponse';
  /** List of banks with their programs and simulation results */
  banks: Array<BankWithSimulation>;
  /** Pagination response */
  paginationResponse?: Maybe<PaginationResponse>;
  /** Total count of banks (before pagination) */
  totalBanks: Scalars['Int']['output'];
  /** Total count of programs (before pagination) */
  totalPrograms: Scalars['Int']['output'];
};

export type GetBanksRequest = {
  filter?: InputMaybe<BankFilterRequest>;
  pagination?: InputMaybe<PaginationRequest>;
  sort?: InputMaybe<BankSortField>;
};

export type GetBanksResponse = {
  __typename?: 'GetBanksResponse';
  banks?: Maybe<Array<Bank>>;
  paginationResponse?: Maybe<PaginationResponse>;
};

export type GetBrandKeywordsRequest = {
  portalId: Scalars['Int']['input'];
};

export type GetBrandKeywordsResponse = {
  __typename?: 'GetBrandKeywordsResponse';
  data: Array<BrandKeywordResult>;
};

export type GetChildLocationWithAgentRequest = {
  childLocationType: EnumLocationType;
  parentLocationType: EnumLocationType;
  parentLocationUuid: Scalars['String']['input'];
  size: Scalars['Int']['input'];
};

export type GetChildLocationWithAgentResponse = {
  __typename?: 'GetChildLocationWithAgentResponse';
  locations?: Maybe<Array<ChildLocationWithAgentResult>>;
};

export type GetChildLocationWithPropertyV2Request = {
  childLocationType: EnumLocationType;
  hasNoFee?: InputMaybe<Scalars['Boolean']['input']>;
  isAssetBank?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isNoDownPayment?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  pageType: PageType;
  parentLocationType: EnumLocationType;
  parentLocationUuid: Scalars['String']['input'];
  poiType?: InputMaybe<PoiType>;
  portalId: Scalars['Int']['input'];
  priceType: EnumPriceType;
  priceTypes?: InputMaybe<Array<EnumPriceType>>;
  propertyType: Scalars['Int']['input'];
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  rentType?: InputMaybe<EnumRentType>;
  size: Scalars['Int']['input'];
};

export type GetChildLocationWithPropertyV2Response = {
  __typename?: 'GetChildLocationWithPropertyV2Response';
  locations: Array<Maybe<ChildLocationWithPropertyV2Result>>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
};

export type GetChildLocationWithVariantsRequest = {
  childLocationType: EnumLocationType;
  parentLocationType: EnumLocationType;
  parentLocationUuid: Scalars['String']['input'];
  portalId: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
  variants: VariantsRequest;
};

export type GetChildLocationWithVariantsResponse = {
  __typename?: 'GetChildLocationWithVariantsResponse';
  priceType: FormattedValue;
  propertyType: FormattedValue;
  variants: VariantsResponse;
};

export type GetCollectionByShortCodeRequest = {
  itemFilter?: InputMaybe<CollectionItemFilter>;
  itemPaginationRequest: PaginationRequest;
  shortCode: Scalars['String']['input'];
  sort?: InputMaybe<SortShortList>;
};

export type GetCollectionByShortCodeResponse = GetCollectionResponse & {
  __typename?: 'GetCollectionByShortCodeResponse';
  adjacentCollection?: Maybe<AdjacentCollection>;
  collection?: Maybe<ListingCollection>;
  itemPaginationResponse: PaginationResponse;
};

export type GetCollectionByUuidRequest = {
  itemFilter?: InputMaybe<CollectionItemFilter>;
  itemPaginationRequest: PaginationRequest;
  sort?: InputMaybe<SortShortList>;
  uuid: Scalars['String']['input'];
};

export type GetCollectionByUuidResponse = GetCollectionResponse & {
  __typename?: 'GetCollectionByUuidResponse';
  adjacentCollection?: Maybe<AdjacentCollection>;
  collection?: Maybe<ListingCollection>;
  itemPaginationResponse: PaginationResponse;
};

export type GetCollectionInvitationsInput = {
  collectionUuid: Scalars['String']['input'];
  paginationRequest: PaginationRequest;
  statusFilter?: InputMaybe<CollectionInvitationStatus>;
};

export type GetCollectionMembersInput = {
  collectionUuid: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  paginationRequest?: InputMaybe<PaginationRequest>;
};

export type GetCollectionNotesInput = {
  collectionUuid: Scalars['String']['input'];
  listingUuid: Scalars['String']['input'];
  paginationRequest: PaginationRequest;
};

export type GetCollectionResponse = {
  collection?: Maybe<ListingCollection>;
  itemPaginationResponse: PaginationResponse;
};

export type GetCollectionWithAccessInput = {
  collectionUuid: Scalars['String']['input'];
};

export type GetConfigRequest = {
  key: Scalars['String']['input'];
  portalId: Scalars['Int']['input'];
};

export type GetConfigResponse = {
  __typename?: 'GetConfigResponse';
  data: Array<Maybe<Config>>;
};

export type GetDealsSelectionRequest = {
  size: Scalars['Int']['input'];
};

export type GetDealsSelectionResponse = {
  __typename?: 'GetDealsSelectionResponse';
  fastSellingProperties?: Maybe<Array<Maybe<Property>>>;
  priceDropProperties?: Maybe<Array<Maybe<Property>>>;
};

export type GetFavoritePropertiesRequest = {
  portalId?: InputMaybe<Scalars['Int']['input']>;
};

export type GetFavoritePropertiesResponse = {
  __typename?: 'GetFavoritePropertiesResponse';
  properties?: Maybe<Array<Maybe<Property>>>;
};

export type GetFooterRequest = {
  page?: InputMaybe<EnumFooterPage>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  priceType?: InputMaybe<EnumPriceType>;
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  rentType?: InputMaybe<EnumRentType>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
  variant?: InputMaybe<GetListingAggregationsRequest>;
  variantType?: InputMaybe<EnumAggregationField>;
};

export type GetFooterResponse = {
  __typename?: 'GetFooterResponse';
  footer: Array<Maybe<Footer>>;
};

export type GetLinkAwardsByParentUuidRequest = {
  parentUUID: Scalars['String']['input'];
};

export type GetLinkAwardsByParentUuidResponse = {
  __typename?: 'GetLinkAwardsByParentUUIDResponse';
  linkAwards?: Maybe<Array<LinkAwardResponse>>;
};

export type GetListAlphabetByVenueRequest = {
  cityUuid?: InputMaybe<Scalars['String']['input']>;
  venueTypes?: InputMaybe<Array<EnumVenueType>>;
};

export type GetListAlphabetByVenueResponse = {
  __typename?: 'GetListAlphabetByVenueResponse';
  result?: Maybe<Array<FormattedValue>>;
};

export type GetListPriceByVenueRequest = {
  cityUuid?: InputMaybe<Scalars['String']['input']>;
  priceType: EnumPriceType;
  venueTypes?: InputMaybe<Array<EnumVenueType>>;
};

export type GetListPriceByVenueResponse = {
  __typename?: 'GetListPriceByVenueResponse';
  result?: Maybe<Array<FormattedValue>>;
};

export type GetListingAggregationsRequest = {
  bucket?: InputMaybe<BucketAggregationRequest>;
  filter?: InputMaybe<FindPropertiesByFiltersRequest>;
  maxBucket?: InputMaybe<Array<InputMaybe<EnumAggregationField>>>;
  minBucket?: InputMaybe<Array<InputMaybe<EnumAggregationField>>>;
};

export type GetListingAggregationsResponse = {
  __typename?: 'GetListingAggregationsResponse';
  bucket?: Maybe<BucketAggregationResponse>;
  maxes?: Maybe<Array<Maybe<MinMaxAggregationResponse>>>;
  mins?: Maybe<Array<Maybe<MinMaxAggregationResponse>>>;
};

export type GetListingLocationByUserRequest = {
  locationType: Scalars['Int']['input'];
  paginationRequest?: InputMaybe<PaginationRequest>;
  portalId: Scalars['Int']['input'];
  userUuid: Scalars['String']['input'];
};

export type GetListingLocationByUserResponse = {
  __typename?: 'GetListingLocationByUserResponse';
  locations?: Maybe<Array<Maybe<ListingLocation>>>;
  paginationResponse?: Maybe<PaginationResponse>;
};

export type GetListingsEnquiryRequest = {
  paginationRequest?: InputMaybe<PaginationRequest>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<EnumListingEnquirySort>;
};

export type GetListingsEnquiryResponse = {
  __typename?: 'GetListingsEnquiryResponse';
  enquiries?: Maybe<Array<EnquiryResponse>>;
  paginationResponse?: Maybe<PaginationResponse>;
};

export type GetLocationAboutRequest = {
  locationUuid: Scalars['String']['input'];
};

export type GetLocationAboutResponse = {
  __typename?: 'GetLocationAboutResponse';
  footballClub?: Maybe<FootballClubSection>;
  locationUuid: Scalars['String']['output'];
  prayerSchedule?: Maybe<PrayerScheduleSection>;
  videoHighlights?: Maybe<VideoHighlightsSection>;
  weatherForecast?: Maybe<WeatherForecastSection>;
};

export type GetMapPriceInsightFilterRequest = {
  /** Viewport bounding box coordinates */
  boundingBox: BoundingBoxInput;
  /** Budget used for price category calculation */
  budget?: InputMaybe<Scalars['Float']['input']>;
  /**
   * POI filters to include in response.
   * If null/empty, no POIs returned.
   * Example: [{ poiType: "TRANSPORTATION", poiSubTypes: ["MRT", "LRT"] }]
   */
  poiFilters?: InputMaybe<Array<PoiFilterInput>>;
  /**
   * Property type-specific filters (building size, bedrooms, etc.).
   * Only applied if the corresponding propertyType is included in the propertyTypes array.
   */
  propertyTypeFilters?: InputMaybe<Array<InputMaybe<FilterByPropertyTypeInput>>>;
  /**
   * Property type IDs to include (e.g., [0, 1] for House & Apartment).
   * If null/empty, returns all supported property types.
   */
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  /**
   * Province UUIDs to filter districts and POIs.
   * Currently supported: DKI Jakarta UUID.
   * If null/not provided, defaults to DKI Jakarta.
   */
  provinceUUIDs?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type GetMapPriceInsightFilterResponse = {
  __typename?: 'GetMapPriceInsightFilterResponse';
  locations?: Maybe<Array<LocationPriceAggregation>>;
  pois?: Maybe<Array<PoiPriceAggregation>>;
};

export type GetMarketSnapshotLocationsRequest = {
  locationType: EnumLocationType;
  pagination: PaginationRequest;
};

export type GetMarketSnapshotRequest = {
  lastMonthPeriodCount: Scalars['Int']['input'];
  locationUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  propertyType: Scalars['Int']['input'];
};

export type GetMarketSnapshotResponse = {
  __typename?: 'GetMarketSnapshotResponse';
  data?: Maybe<Array<GetMarketSnapshotResponseData>>;
};

export type GetMarketSnapshotResponseData = {
  __typename?: 'GetMarketSnapshotResponseData';
  locationDetail: SuggestionResult;
  locationUuid: Scalars['String']['output'];
  propertyType: Scalars['Int']['output'];
  snapshots?: Maybe<Array<MarketSnapshot>>;
};

export type GetMortgageEnquireByUuidRequest = {
  uuid: Scalars['String']['input'];
};

export type GetMortgageEnquireByUuidResponse = {
  __typename?: 'GetMortgageEnquireByUUIDResponse';
  data?: Maybe<MortgageEnquireData>;
};

export type GetMortgageProfileResponse = {
  __typename?: 'GetMortgageProfileResponse';
  banks?: Maybe<Array<Scalars['String']['output']>>;
  createdTime: Scalars['Int']['output'];
  downPayment: Scalars['Float']['output'];
  incomePerMonth?: Maybe<Price>;
  jobType?: Maybe<Scalars['String']['output']>;
  metaData?: Maybe<Scalars['String']['output']>;
  propertyPrice: Price;
  tenor: Scalars['Int']['output'];
  updatedTime?: Maybe<Scalars['Int']['output']>;
  userUuid: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type GetMyHomeValueRequest = {
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type GetMyHomeValueResponse = {
  __typename?: 'GetMyHomeValueResponse';
  homeValues?: Maybe<Array<MyHomeValue>>;
  userUuid: Scalars['String']['output'];
};

export type GetMyPendingInvitationsInput = {
  paginationRequest: PaginationRequest;
};

export type GetNearestLocationRequest = {
  nearestLocationType: EnumLocationType;
  paginationRequest: PaginationRequestV2;
  poiSubType?: InputMaybe<PoiSubType>;
  poiType?: InputMaybe<PoiType>;
  portalId: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
  radiusInKM: Scalars['Float']['input'];
  referenceLocationUUID: Scalars['String']['input'];
  rentType?: InputMaybe<EnumRentType>;
  /**
   * Used only when `nearestLocationType` is `STREET`.
   *
   * A single street may exist under multiple parent locations (province/city/district),
   * each with different coordinates. This field lets the client specify which parent
   * should be used for distance calculation.
   *
   * Ignored for non-STREET types.
   */
  selectedParent?: InputMaybe<SelectedParentInput>;
  sortBy: EnumNearestLocationSort;
};

export type GetNearestLocationRequestParsed = {
  __typename?: 'GetNearestLocationRequestParsed';
  nearestLocationType: EnumLocationType;
  paginationRequest: PaginationRequestV2Parsed;
  poiType?: Maybe<PoiType>;
  portalId: Scalars['Int']['output'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['output'];
  radiusInKM: Scalars['Float']['output'];
  referenceLocationUUID: Scalars['String']['output'];
  rentType?: Maybe<EnumRentType>;
  /**
   * The selected parent used for STREET queries,
   * after being fully validated and normalized by the backend.
   *
   * - Present when `nearestLocationType = STREET`.
   * - Null for other location types.
   *
   * Example:
   * A street exists under multiple districts. The backend returns the exact
   * district/city/province parent chosen (or defaulted) to compute distance.
   */
  selectedParent?: Maybe<SelectedParentParsed>;
  sortBy: EnumNearestLocationSort;
};

export type GetNearestLocationsDataResponse = {
  __typename?: 'GetNearestLocationsDataResponse';
  location: Location;
  poiSubType?: Maybe<PoiSubType>;
  poiType?: Maybe<PoiType>;
  priceInsight?: Maybe<GetPriceInsightResponse>;
  propertyCount: Scalars['Int']['output'];
  radiusInKM: Scalars['Float']['output'];
  text: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type GetNearestLocationsResponse = {
  __typename?: 'GetNearestLocationsResponse';
  data: Array<GetNearestLocationsDataResponse>;
  paginationResponse: PaginationResponseV2;
  parsedRequest: GetNearestLocationRequestParsed;
};

export type GetPoiPriceHistogramRequest = {
  endDate: Scalars['Int']['input'];
  propertyType: Scalars['Int']['input'];
  startDate: Scalars['Int']['input'];
  uuid: Scalars['String']['input'];
};

export type GetPoiPriceHistogramResponse = {
  __typename?: 'GetPOIPriceHistogramResponse';
  priceHistogram?: Maybe<Array<PoiPriceHistogramBucket>>;
};

export type GetPopularLocationsByVenueRequest = {
  excludeLocationUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  locationType: EnumLocationType;
  size: Scalars['Int']['input'];
  venueTypes?: InputMaybe<Array<EnumVenueType>>;
};

export type GetPopularLocationsByVenueResponse = {
  __typename?: 'GetPopularLocationsByVenueResponse';
  locations?: Maybe<Array<LocationVenueResult>>;
};

export type GetPopularVenuesRequest = {
  cityUuid?: InputMaybe<Array<Scalars['String']['input']>>;
  size: Scalars['Int']['input'];
  venueTypes?: InputMaybe<Array<EnumVenueType>>;
};

export type GetPopularVenuesResponse = {
  __typename?: 'GetPopularVenuesResponse';
  venues?: Maybe<Array<PopularVenueResult>>;
};

export type GetPopupPreferenceRequest = {
  originId: Scalars['String']['input'];
  pageType: Scalars['String']['input'];
};

export type GetPopupPreferenceResponse = {
  __typename?: 'GetPopupPreferenceResponse';
  data?: Maybe<PopupPreference>;
};

export type GetPortalHomepageAdvertisementsRequest = {
  advertisementSectionIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  isPayments?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  originIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  page?: InputMaybe<PaginationRequestV3>;
  statuses?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type GetPreferredCurrencyRequest = {
  baseCurrency: Scalars['String']['input'];
  targetCurrency: Scalars['String']['input'];
};

export type GetPreferredCurrencyResponse = {
  __typename?: 'GetPreferredCurrencyResponse';
  data?: Maybe<PreferredCurrency>;
};

export type GetPrefixListPropertyRequest = {
  portalId: Scalars['Int']['input'];
  priceType?: InputMaybe<EnumPriceType>;
  propertyType: Scalars['Int']['input'];
};

export type GetPrefixListPropertyResponse = {
  __typename?: 'GetPrefixListPropertyResponse';
  prefixes?: Maybe<Array<Maybe<PrefixProperty>>>;
};

export type GetPriceAggregationRequest = {
  priceTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  propertyStatus?: InputMaybe<Array<Scalars['Int']['input']>>;
  userUuid: Scalars['String']['input'];
};

export type GetPriceAggregationResponse = {
  __typename?: 'GetPriceAggregationResponse';
  maxPrice: Scalars['Float']['output'];
  minPrice: Scalars['Float']['output'];
  userUuid: Scalars['String']['output'];
};

export type GetPriceHistogramRequest = {
  /**
   * agentUUIDs is used to filter listings by agents
   * Note: don't be confused with agents field in FindPropertiesByFiltersRequest
   */
  agentUUIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  agents?: InputMaybe<Scalars['String']['input']>;
  bathroomTypes?: InputMaybe<Array<InputMaybe<EnumBathroomType>>>;
  bedTypes?: InputMaybe<Array<InputMaybe<EnumBedType>>>;
  /** bedroomCount is used to filter listings by how many bedrooms are available  */
  bedroomCount?: InputMaybe<Array<Scalars['Int']['input']>>;
  buildingNames?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  certificate?: InputMaybe<Array<InputMaybe<EnumCertificate>>>;
  excludeCobroke?: InputMaybe<Scalars['Boolean']['input']>;
  facilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  facing?: InputMaybe<Array<EnumFacing>>;
  feeIncludesQuery?: InputMaybe<Array<InputMaybe<EnumFeeIncludes>>>;
  /**
   * The 'filterByPropertyTypes' filter allows for specifying filters that are applied to specific property types.
   * Each property type is considered independently (OR logic between property types).
   * Use this to apply filters such as room facilities, residential facilities, etc., based on the specific property type.
   * The filters inside 'FilterByPropertyType' will only apply to the given property type, and multiple property types can be provided with OR logic.
   */
  filterByPropertyTypes?: InputMaybe<Array<InputMaybe<FilterByPropertyType>>>;
  /**
   * flags is used to filter listings by flags that are set on the listing
   *
   * example: flags: ["AYDA", "Subsidi", "e-auction"]
   * will only return listings that have the "AYDA", "Subsidi" and "e-auction" flags set
   */
  flags?: InputMaybe<Array<Scalars['String']['input']>>;
  furnish?: InputMaybe<Array<FurnishType>>;
  hasBreakfast?: InputMaybe<Scalars['Boolean']['input']>;
  hasNoFee?: InputMaybe<Scalars['Boolean']['input']>;
  inHouseFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  installmentFilter?: InputMaybe<InstallmentFilter>;
  isCobroke?: InputMaybe<Scalars['Boolean']['input']>;
  isCombineSearch?: InputMaybe<Scalars['Boolean']['input']>;
  isFastSelling?: InputMaybe<Scalars['Boolean']['input']>;
  isHave360?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isHaveVideo?: InputMaybe<Scalars['Boolean']['input']>;
  isHighlighted?: InputMaybe<Scalars['Boolean']['input']>;
  isLgp?: InputMaybe<Scalars['Boolean']['input']>;
  isNegotiable?: InputMaybe<Scalars['Boolean']['input']>;
  isNoDownPayment?: InputMaybe<Scalars['Boolean']['input']>;
  isOfficialPartner?: InputMaybe<Scalars['Boolean']['input']>;
  isPasti?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isPricePerMeter?: InputMaybe<Scalars['Boolean']['input']>;
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  locations?: InputMaybe<Array<Scalars['String']['input']>>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  maxBathrooms: Scalars['Int']['input'];
  maxBedrooms: Scalars['Int']['input'];
  maxBuildingSize: Scalars['Int']['input'];
  maxFloors?: InputMaybe<Scalars['Int']['input']>;
  maxLandSize: Scalars['Int']['input'];
  maxListingScore?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  maxPrice: Scalars['Float']['input'];
  maxPriceDropPercentage?: InputMaybe<Scalars['Float']['input']>;
  maxPriceDropUpdated?: InputMaybe<Scalars['Int']['input']>;
  maxRoomSize?: InputMaybe<Scalars['Int']['input']>;
  minBathrooms: Scalars['Int']['input'];
  minBedrooms: Scalars['Int']['input'];
  minBuildingSize: Scalars['Int']['input'];
  minFloors?: InputMaybe<Scalars['Int']['input']>;
  minLandSize: Scalars['Int']['input'];
  minListingScore?: InputMaybe<Scalars['Int']['input']>;
  minMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  minMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  minPrice: Scalars['Float']['input'];
  minPriceDropPercentage?: InputMaybe<Scalars['Float']['input']>;
  minPriceDropUpdated?: InputMaybe<Scalars['Int']['input']>;
  minRoomSize?: InputMaybe<Scalars['Int']['input']>;
  occupancyTypes?: InputMaybe<Array<InputMaybe<EnumOccupancyType>>>;
  organizationsUUIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  /**
   * pageType is used to determine which page should be displayed
   * by default it is SRP
   *
   * This field is used for to help determine will flags be displayed grouped by category or not
   * grouped by category will be displayed in the page non-NPL
   */
  pageType?: InputMaybe<PageType>;
  portalId: Scalars['Int']['input'];
  priceBuckets: Array<PriceHistogramBucketRequest>;
  priceType: Scalars['Int']['input'];
  priceTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  priceUnitType?: InputMaybe<EnumPriceUnitType>;
  propertyLocations?: InputMaybe<Array<InputMaybe<EnumPropertyLocation>>>;
  propertyStyleConcepts?: InputMaybe<Array<InputMaybe<EnumPropertyStyleConcept>>>;
  propertyType: Scalars['Int']['input'];
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  queries?: InputMaybe<Array<Scalars['String']['input']>>;
  query: Scalars['String']['input'];
  regulationsQuery?: InputMaybe<Array<InputMaybe<EnumRegulations>>>;
  /** Right now, only works for property_type apartment */
  rentAvailabilityStatus?: InputMaybe<RentAvailabilityStatus>;
  rentTypes?: InputMaybe<Array<InputMaybe<EnumRentType>>>;
  residentialFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  roadWiths?: InputMaybe<Array<InputMaybe<EnumRoadWith>>>;
  roomAllocations?: InputMaybe<Array<InputMaybe<EnumRoomAllocation>>>;
  roomTypes?: InputMaybe<Array<InputMaybe<EnumRoomType>>>;
  sceneries?: InputMaybe<Array<InputMaybe<EnumSceneries>>>;
  sourceUniqueId?: InputMaybe<Scalars['String']['input']>;
  streetUUIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  subChannel: EnumSubChannel;
  title?: InputMaybe<Scalars['String']['input']>;
  tokens?: InputMaybe<Array<Scalars['String']['input']>>;
  transactedIncluded: Scalars['Boolean']['input'];
  typeSeenListing?: InputMaybe<EnumSearchSeenType>;
  uniqueId?: InputMaybe<Scalars['String']['input']>;
  /**
   * List of unit types to filter properties by.
   * This field allows you to filter properties based on the type of unit (e.g., Mezzanine, Attic, Studio).
   * The filter will use OR logic, meaning a property will match if it has any of the specified unit types.
   */
  unitTypes?: InputMaybe<Array<InputMaybe<EnumUnitType>>>;
};

export type GetPriceHistogramResponse = {
  __typename?: 'GetPriceHistogramResponse';
  priceHistogram: Array<PriceHistogramBucketResponse>;
};

export type GetPriceInsightRequest = {
  lastMonthPeriodCount: Scalars['Int']['input'];
  locationUUIDs: Array<InputMaybe<Scalars['String']['input']>>;
  poiSlugs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  priceTypes: Array<InputMaybe<Scalars['Int']['input']>>;
  priceUnitTypes?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  propertyTypes: Array<InputMaybe<Scalars['Int']['input']>>;
  rentTypes?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
};

export type GetPriceInsightResponse = {
  __typename?: 'GetPriceInsightResponse';
  insights?: Maybe<Array<Maybe<InsightValue>>>;
  title?: Maybe<FormattedValue>;
};

export type GetPricePercentileByFilterRequest = {
  locationType: EnumLocationType;
  locationUuid: Scalars['String']['input'];
  maxBuildingSize?: InputMaybe<Scalars['Int']['input']>;
  minBuildingSize?: InputMaybe<Scalars['Int']['input']>;
  percentiles: Array<Scalars['Float']['input']>;
  portalId: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
  status?: InputMaybe<Array<InputMaybe<EnumStatusProperty>>>;
  title?: InputMaybe<Scalars['String']['input']>;
};

export type GetPricePercentileByFilterResponse = {
  __typename?: 'GetPricePercentileByFilterResponse';
  calculatedAt?: Maybe<Scalars['Int']['output']>;
  location: Location;
  maxBuildingSize?: Maybe<Scalars['Int']['output']>;
  minBuildingSize?: Maybe<Scalars['Int']['output']>;
  percentiles: Array<FormattedValue>;
  priceType: FormattedValue;
  propertyCount?: Maybe<Scalars['Int']['output']>;
  propertyType: FormattedValue;
};

export type GetPrimaryAbsoluteSlotConfigRequest = {
  /**
   * The type of page for which the configuration is requested.
   * If not provided, the default is SRP (Search Results Page).
   * Possible values are:
   * - SRP: Search Results Page
   * - POI: Point of Interest Page
   *
   * Others will be ignored and treated as SRP.
   */
  pageType?: InputMaybe<PageType>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
};

export type GetPrimaryAbsoluteSlotConfigResponse = {
  __typename?: 'GetPrimaryAbsoluteSlotConfigResponse';
  slots?: Maybe<Array<Scalars['Int']['output']>>;
};

export type GetPropertiesByOriginIdRequest = {
  originIds: Array<Scalars['String']['input']>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
};

export type GetPropertiesRequest = {
  portalId?: InputMaybe<Scalars['Int']['input']>;
  uuids: Array<InputMaybe<Scalars['String']['input']>>;
};

export type GetPropertiesResponse = {
  __typename?: 'GetPropertiesResponse';
  properties: Array<Property>;
};

export type GetPropertyByOriginIdRequest = {
  id: Scalars['String']['input'];
  isSubunit?: InputMaybe<Scalars['Boolean']['input']>;
  portalId: Scalars['Int']['input'];
  priceRentType?: InputMaybe<EnumRentType>;
  priceUnitType?: InputMaybe<EnumPriceUnitType>;
};

export type GetPropertyByOriginIdResponse = {
  __typename?: 'GetPropertyByOriginIDResponse';
  nearbyPois?: Maybe<Array<NearbyPoi>>;
  property: Property;
};

export type GetPropertyCountByFilterEncodedRequest = {
  createdTimeGt?: InputMaybe<Scalars['Int']['input']>;
  filterEncoded?: InputMaybe<Scalars['String']['input']>;
};

export type GetPropertyCountByFilterEncodedResponse = {
  __typename?: 'GetPropertyCountByFilterEncodedResponse';
  count?: Maybe<FormattedValue>;
};

export type GetPropertyCountLocationPinRequest = {
  childLocation: EnumLocationType;
  filter?: InputMaybe<FindPropertiesByFiltersRequest>;
  pageType: PageType;
};

export type GetPropertyCountLocationPinResponse = {
  __typename?: 'GetPropertyCountLocationPinResponse';
  locations?: Maybe<Array<Maybe<PropertyCountLocation>>>;
};

export type GetPropertyCountRequest = {
  /**
   * agentUUIDs is used to filter listings by agents
   * Note: don't be confused with agents field in FindPropertiesByFiltersRequest
   */
  agentUUIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  agents?: InputMaybe<Scalars['String']['input']>;
  /** auctionDate is used to filter listings by auction date and status. */
  auctionDate?: InputMaybe<Array<InputMaybe<DateFilter>>>;
  auctionStatus?: InputMaybe<Array<AuctionStatus>>;
  bathroomTypes?: InputMaybe<Array<InputMaybe<EnumBathroomType>>>;
  bedTypes?: InputMaybe<Array<InputMaybe<EnumBedType>>>;
  /** bedroomCount is used to filter listings by how many bedrooms are available  */
  bedroomCount?: InputMaybe<Array<Scalars['Int']['input']>>;
  buildingNames?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  certificate?: InputMaybe<Array<InputMaybe<EnumCertificate>>>;
  /**
   * Represents the unique identifier for a collection. This field is used to query
   * or filter data related to a specific collection within the system.
   *
   * - **Usage**: Provide the UUID of the collection to retrieve or manipulate its data.
   */
  collectionUuid?: InputMaybe<Scalars['String']['input']>;
  excludeCobroke?: InputMaybe<Scalars['Boolean']['input']>;
  facilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  facing?: InputMaybe<Array<EnumFacing>>;
  feeIncludesQuery?: InputMaybe<Array<InputMaybe<EnumFeeIncludes>>>;
  /**
   * Filter by the listing's activation date (Epoch Time),
   * excluding any booster activation
   */
  filterByActivateDate?: InputMaybe<DateFilter>;
  /** Filter by Date (Epoch Time) */
  filterByDate?: InputMaybe<DateFilter>;
  /**
   * The 'filterByPropertyTypes' filter allows for specifying filters that are applied to specific property types.
   * Each property type is considered independently (OR logic between property types).
   * Use this to apply filters such as room facilities, residential facilities, etc., based on the specific property type.
   * The filters inside 'FilterByPropertyType' will only apply to the given property type, and multiple property types can be provided with OR logic.
   */
  filterByPropertyTypes?: InputMaybe<Array<InputMaybe<FilterByPropertyType>>>;
  /**
   * flags is used to filter listings by flags that are set on the listing
   *
   * example: flags: ["AYDA", "Subsidi", "e-auction"]
   * will only return listings that have the "AYDA", "Subsidi" and "e-auction" flags set
   */
  flags?: InputMaybe<Array<Scalars['String']['input']>>;
  furnish?: InputMaybe<Array<FurnishType>>;
  hasBreakfast?: InputMaybe<Scalars['Boolean']['input']>;
  hasNoFee?: InputMaybe<Scalars['Boolean']['input']>;
  inHouseFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  installmentFilter?: InputMaybe<InstallmentFilter>;
  isCobroke?: InputMaybe<Scalars['Boolean']['input']>;
  isCombineSearch?: InputMaybe<Scalars['Boolean']['input']>;
  isFastSelling?: InputMaybe<Scalars['Boolean']['input']>;
  isHave360?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isHaveVideo?: InputMaybe<Scalars['Boolean']['input']>;
  isHighlighted?: InputMaybe<Scalars['Boolean']['input']>;
  isLgp?: InputMaybe<Scalars['Boolean']['input']>;
  isNegotiable?: InputMaybe<Scalars['Boolean']['input']>;
  isNoDownPayment?: InputMaybe<Scalars['Boolean']['input']>;
  isOfficialPartner?: InputMaybe<Scalars['Boolean']['input']>;
  isPasti?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isPricePerMeter?: InputMaybe<Scalars['Boolean']['input']>;
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  locations?: InputMaybe<Array<Scalars['String']['input']>>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  maxBathrooms: Scalars['Int']['input'];
  maxBedrooms: Scalars['Int']['input'];
  maxBuildingSize: Scalars['Int']['input'];
  maxFloors?: InputMaybe<Scalars['Int']['input']>;
  maxLandSize: Scalars['Int']['input'];
  maxListingScore?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  maxPrice: Scalars['Float']['input'];
  maxPriceDropPercentage?: InputMaybe<Scalars['Float']['input']>;
  maxPriceDropUpdated?: InputMaybe<Scalars['Int']['input']>;
  maxRoomSize?: InputMaybe<Scalars['Int']['input']>;
  minBathrooms: Scalars['Int']['input'];
  minBedrooms: Scalars['Int']['input'];
  minBuildingSize: Scalars['Int']['input'];
  minFloors?: InputMaybe<Scalars['Int']['input']>;
  minLandSize: Scalars['Int']['input'];
  minListingScore?: InputMaybe<Scalars['Int']['input']>;
  minMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  minMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  minPrice: Scalars['Float']['input'];
  minPriceDropPercentage?: InputMaybe<Scalars['Float']['input']>;
  minPriceDropUpdated?: InputMaybe<Scalars['Int']['input']>;
  minRoomSize?: InputMaybe<Scalars['Int']['input']>;
  occupancyTypes?: InputMaybe<Array<InputMaybe<EnumOccupancyType>>>;
  organizationsUUIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  /**
   * pageType is used to determine which page should be displayed
   * by default it is SRP
   *
   * This field is used for to help determine will flags be displayed grouped by category or not
   * grouped by category will be displayed in the page non-NPL
   */
  pageType?: InputMaybe<PageType>;
  portalId: Scalars['Int']['input'];
  priceType: Scalars['Int']['input'];
  priceTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  priceUnitType?: InputMaybe<EnumPriceUnitType>;
  propertyLocations?: InputMaybe<Array<InputMaybe<EnumPropertyLocation>>>;
  propertyStyleConcepts?: InputMaybe<Array<InputMaybe<EnumPropertyStyleConcept>>>;
  propertyType: Scalars['Int']['input'];
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  queries?: InputMaybe<Array<Scalars['String']['input']>>;
  query: Scalars['String']['input'];
  regulationsQuery?: InputMaybe<Array<InputMaybe<EnumRegulations>>>;
  /** Right now, only works for property_type apartment */
  rentAvailabilityStatus?: InputMaybe<RentAvailabilityStatus>;
  rentTypes?: InputMaybe<Array<InputMaybe<EnumRentType>>>;
  residentialFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  roadWiths?: InputMaybe<Array<InputMaybe<EnumRoadWith>>>;
  roomAllocations?: InputMaybe<Array<InputMaybe<EnumRoomAllocation>>>;
  roomTypes?: InputMaybe<Array<InputMaybe<EnumRoomType>>>;
  sceneries?: InputMaybe<Array<InputMaybe<EnumSceneries>>>;
  sourceUniqueId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Array<EnumStatusProperty>>;
  streetUUIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  subChannel: EnumSubChannel;
  title?: InputMaybe<Scalars['String']['input']>;
  tokens?: InputMaybe<Array<Scalars['String']['input']>>;
  transactedIncluded: Scalars['Boolean']['input'];
  typeSeenListing?: InputMaybe<EnumSearchSeenType>;
  uniqueId?: InputMaybe<Scalars['String']['input']>;
  /**
   * List of unit types to filter properties by.
   * This field allows you to filter properties based on the type of unit (e.g., Mezzanine, Attic, Studio).
   * The filter will use OR logic, meaning a property will match if it has any of the specified unit types.
   */
  unitTypes?: InputMaybe<Array<InputMaybe<EnumUnitType>>>;
};

export type GetPropertyCountResponse = {
  __typename?: 'GetPropertyCountResponse';
  count?: Maybe<FormattedValue>;
};

export type GetPropertyLocationPinRequest = {
  filter?: InputMaybe<FindPropertiesByFiltersRequest>;
};

export type GetPropertyLocationPinResponse = {
  __typename?: 'GetPropertyLocationPinResponse';
  properties?: Maybe<Array<Maybe<PropertyLocationPin>>>;
};

export type GetPropertyPreferencesRequest = {
  priceTypes?: InputMaybe<Array<EnumPriceType>>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type GetPropertyPreferencesResponse = {
  __typename?: 'GetPropertyPreferencesResponse';
  data: Array<PropertyPreference>;
};

export type GetPropertyRequest = {
  isSubunit?: InputMaybe<Scalars['Boolean']['input']>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  priceRentType?: InputMaybe<EnumRentType>;
  uuid: Scalars['String']['input'];
};

export type GetPropertyResponse = {
  __typename?: 'GetPropertyResponse';
  nearbyPois?: Maybe<Array<NearbyPoi>>;
  property: Property;
};

export type GetPropertyTypesInLocationWithPropertyRequest = {
  locationUuid: Scalars['String']['input'];
  pageType: PageType;
  portalId: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyTypes?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
};

export type GetPropertyTypesInLocationWithPropertyResponse = {
  __typename?: 'GetPropertyTypesInLocationWithPropertyResponse';
  location?: Maybe<Location>;
  priceType: FormattedValue;
  propertyTypes?: Maybe<Array<Maybe<PropertyTypesInLocation>>>;
};

export type GetRecommendationRequest = {
  buildingName?: InputMaybe<Scalars['String']['input']>;
  cityUuid?: InputMaybe<Scalars['String']['input']>;
  districtUuid?: InputMaybe<Scalars['String']['input']>;
  excludedOriginIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  filters?: InputMaybe<Array<InputMaybe<GetRecommendationRequestFilter>>>;
  hasNoFee?: InputMaybe<Scalars['Boolean']['input']>;
  isAsetBank?: InputMaybe<Scalars['Boolean']['input']>;
  isGTS?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isNoDownPayment?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isSubunit: Scalars['Boolean']['input'];
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  portalId: Scalars['Int']['input'];
  priceRange: PriceRangeRecommendationRequest;
  priceType?: InputMaybe<EnumPriceType>;
  propertyStatus?: InputMaybe<Array<Scalars['Int']['input']>>;
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  propertyTypes?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  /**
   * Province filter (provinceUuid) is a newly introduced field.
   * Currently, it is only implemented for sorting with HOT_DEALS.
   *
   * If there is a need to support other sorting types, please inform the BE team.
   */
  provinceUuid?: InputMaybe<Scalars['String']['input']>;
  rentTypes?: InputMaybe<EnumRentType>;
  size: Scalars['Int']['input'];
  sort?: InputMaybe<ProjectTypeSearchSort>;
};

export type GetRecommendationRequestFilter = {
  buildingName?: InputMaybe<Scalars['String']['input']>;
  cityUuid?: InputMaybe<Scalars['String']['input']>;
  districtUuid?: InputMaybe<Scalars['String']['input']>;
  excludedOriginIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  hasNoFee?: InputMaybe<Scalars['Boolean']['input']>;
  isAsetBank?: InputMaybe<Scalars['Boolean']['input']>;
  isGTS?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isNoDownPayment?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isSubunit: Scalars['Boolean']['input'];
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  portalId: Scalars['Int']['input'];
  priceRange: PriceRangeRecommendationRequest;
  priceType?: InputMaybe<EnumPriceType>;
  propertyStatus?: InputMaybe<Array<Scalars['Int']['input']>>;
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  /**
   * Province filter (provinceUuid) is a newly introduced field.
   * Currently, it is only implemented for sorting with HOT_DEALS.
   *
   * If there is a need to support other sorting types, please inform the BE team.
   */
  provinceUuid?: InputMaybe<Scalars['String']['input']>;
  rentType?: InputMaybe<EnumRentType>;
};

export type GetRecommendationRequestV2 = {
  buildingName?: InputMaybe<Scalars['String']['input']>;
  cityUuid: Scalars['String']['input'];
  districtUuid: Scalars['String']['input'];
  excludedOriginIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  filters?: InputMaybe<Array<InputMaybe<GetRecommendationRequestFilter>>>;
  hasNoFee?: InputMaybe<Scalars['Boolean']['input']>;
  isAsetBank?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isNoDownPayment?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isSubunit: Scalars['Boolean']['input'];
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  portalId: Scalars['Int']['input'];
  priceRange: PriceRangeRecommendationRequest;
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
  rentTypes?: InputMaybe<EnumRentType>;
  size: Scalars['Int']['input'];
};

export type GetRecommendationResponse = {
  __typename?: 'GetRecommendationResponse';
  properties?: Maybe<Array<Maybe<Property>>>;
};

export type GetSrpBucketListingCountsResponse = {
  __typename?: 'GetSRPBucketListingCountsResponse';
  basic: Scalars['Int']['output'];
  basicActiveRepost: Scalars['Int']['output'];
  basicDeprio: Scalars['Int']['output'];
  basicNonDeprio: Scalars['Int']['output'];
  basicPulledDownRepost: Scalars['Int']['output'];
  featured: Scalars['Int']['output'];
  featuredActiveRepost: Scalars['Int']['output'];
  featuredDeprio: Scalars['Int']['output'];
  featuredNonDeprio: Scalars['Int']['output'];
  featuredPulledDownRepost: Scalars['Int']['output'];
  gts: Scalars['Int']['output'];
  premiere: Scalars['Int']['output'];
  premiereActiveRepost: Scalars['Int']['output'];
  premiereDeprio: Scalars['Int']['output'];
  /** Deprio Buckets */
  premiereNonDeprio: Scalars['Int']['output'];
  premierePulledDownRepost: Scalars['Int']['output'];
};

export type GetSavedArticlesRequest = {
  filterByUrl?: InputMaybe<Scalars['String']['input']>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  sort?: InputMaybe<GetSavedArtitleSort>;
};

export type GetSavedArticlesResponse = {
  __typename?: 'GetSavedArticlesResponse';
  paginationResponse?: Maybe<PaginationResponse>;
  savedArticles?: Maybe<Array<Maybe<SavedArticle>>>;
};

export enum GetSavedArtitleSort {
  RecentAdded = 'RECENT_ADDED'
}

export type GetSavedHiddenListingsRequest = {
  paginationRequest: PaginationRequest;
  portalId: Scalars['Int']['input'];
};

export type GetSavedHiddenListingsResponse = {
  __typename?: 'GetSavedHiddenListingsResponse';
  data?: Maybe<Array<SavedHiddenListing>>;
  paginationResponse: PaginationResponse;
};

export enum GetSavedMortgageSimulationSort {
  RecentAdded = 'RECENT_ADDED'
}

export type GetSavedMortgageSimulationsRequest = {
  /** List of Bank Name */
  excludeBanks?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  filterByUrl?: InputMaybe<Scalars['String']['input']>;
  maxInstallmentPrice?: InputMaybe<Scalars['Float']['input']>;
  minInstallmentPrice?: InputMaybe<Scalars['Float']['input']>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  propertyPrice?: InputMaybe<Scalars['Float']['input']>;
  sort?: InputMaybe<GetSavedMortgageSimulationSort>;
};

export type GetSavedMortgageSimulationsResponse = {
  __typename?: 'GetSavedMortgageSimulationsResponse';
  MortgageSimulation?: Maybe<Array<Maybe<MortgageSimulation>>>;
  paginationResponse?: Maybe<PaginationResponse>;
};

export type GetSavedSearchByFiltersEncodedRequest = {
  filterEncoded: Array<Scalars['String']['input']>;
  portalId: Scalars['Int']['input'];
};

export type GetSavedSearchByFiltersEncodedResponse = {
  __typename?: 'GetSavedSearchByFiltersEncodedResponse';
  savedSearches?: Maybe<Array<Maybe<SavedSearch>>>;
};

export type GetSavedSearchRequest = {
  paginationRequest?: InputMaybe<PaginationRequest>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<EnumSavedSearchSort>;
};

export type GetSavedSearchResponse = {
  __typename?: 'GetSavedSearchResponse';
  paginationResponse?: Maybe<PaginationResponse>;
  savedSearches?: Maybe<Array<Maybe<SavedSearch>>>;
  unreadCount?: Maybe<Scalars['Int']['output']>;
};

export type GetSeenListingsRequest = {
  paginationRequest: PaginationRequest;
  savedSearchId?: InputMaybe<Scalars['String']['input']>;
  sortBy: EnumSearchSortSeenType;
  type: EnumSearchSeenType;
  uniqueId: Scalars['String']['input'];
};

export type GetSeenListingsResponse = {
  __typename?: 'GetSeenListingsResponse';
  paginationResponse?: Maybe<PaginationResponse>;
  properties?: Maybe<Array<Maybe<Property>>>;
};

export type GetShortlistResponse = {
  __typename?: 'GetShortlistResponse';
  paginationResponse?: Maybe<PaginationResponse>;
  shortlist?: Maybe<Array<Maybe<Shortlist>>>;
  unreadCount?: Maybe<Scalars['Int']['output']>;
};

export type GetShortlistsRequest = {
  excludedPropertyUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortShortList>;
};

export type GetSimilarPropertiesRequest = {
  cityUuid: Scalars['String']['input'];
  districtUuid: Scalars['String']['input'];
  excludedOriginIds?: InputMaybe<Array<Scalars['String']['input']>>;
  paginationRequest: PaginationRequest;
  portalId: Scalars['Int']['input'];
  priceRange: PriceRangeRequest;
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
};

export type GetSimilarPropertiesResponse = {
  __typename?: 'GetSimilarPropertiesResponse';
  properties?: Maybe<Array<Maybe<Property>>>;
};

export type GetSpamNumbersRequest = {
  createdAtGte?: InputMaybe<Scalars['String']['input']>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  phoneNumbers?: InputMaybe<Array<Scalars['String']['input']>>;
  sort: EnumSortGetSpamNumbers;
  source?: InputMaybe<Array<EnumSourceSpamNumbers>>;
  updatedAtGte?: InputMaybe<Scalars['String']['input']>;
  withDeletion?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GetSpamNumbersResponse = {
  __typename?: 'GetSpamNumbersResponse';
  paginationResponse?: Maybe<PaginationResponse>;
  spamNumbers: Array<SpamNumber>;
};

export type GetSpintaxWhitelistAgenciesResponse = {
  __typename?: 'GetSpintaxWhitelistAgenciesResponse';
  data?: Maybe<Array<Maybe<SpintaxWhitelistAgency>>>;
  pagination?: Maybe<PaginationResponse>;
};

export type GetSuggestionAliasByUuidRequest = {
  uuid: Scalars['String']['input'];
};

export type GetSuggestionAliasByUuidResponse = {
  __typename?: 'GetSuggestionAliasByUuidResponse';
  data: SuggestionAlias;
};

export type GetTestimonialsByFiltersRequest = {
  paginationRequest: PaginationRequest;
  /**
   * Filter for private testimonials.
   * Authorization token is required to access this filter.
   */
  privateFilter?: InputMaybe<PrivateTestimonialFilter>;
  /**
   * Filter for public testimonials.
   * Can be used without an Authorization token.
   */
  publicFilter?: InputMaybe<PublicTestimonialFilter>;
};

export type GetTestimonialsByFiltersResponse = {
  __typename?: 'GetTestimonialsByFiltersResponse';
  /**
   * Pagination response containing information about the total number of items and total pages.
   * Set as a resolver
   */
  paginationResponse?: Maybe<PaginationResponse>;
  /**
   * List of testimonials that match the filters.
   * Set as a resolver
   */
  testimonials?: Maybe<Array<Maybe<Testimonial>>>;
};

export type GetTestimonialsCountRequest = {
  agentUuid: Scalars['String']['input'];
};

export type GetTestimonialsCountResponse = {
  __typename?: 'GetTestimonialsCountResponse';
  count: Scalars['Int']['output'];
};

export type GetTopGrowthMarketLocationsData = {
  __typename?: 'GetTopGrowthMarketLocationsData';
  propertyType: Scalars['Int']['output'];
  values?: Maybe<Array<GetTopGrowthMarketLocationsValue>>;
};

export type GetTopGrowthMarketLocationsRequest = {
  locationType: EnumLocationType;
  parentLocationUuid: Scalars['String']['input'];
  portalId: Scalars['Int']['input'];
  priceTypes: EnumPriceType;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  size: Scalars['Int']['input'];
};

export type GetTopGrowthMarketLocationsResponse = {
  __typename?: 'GetTopGrowthMarketLocationsResponse';
  data?: Maybe<Array<GetTopGrowthMarketLocationsData>>;
};

export type GetTopGrowthMarketLocationsValue = {
  __typename?: 'GetTopGrowthMarketLocationsValue';
  growthPercentageValue: Scalars['Float']['output'];
  locationDetail: SuggestionResult;
  locationUuid: Scalars['String']['output'];
};

export type GetTopLocationsRequest = {
  /**
   * If set to `true`, both `propertyType` and `priceType` will be ignored in the filtering process.
   * This allows fetching top locations without these constraints while still considering other filters.
   */
  ignorePropertyAndPriceType?: InputMaybe<Scalars['Boolean']['input']>;
  locationType: EnumLocationType;
  parentLocationUuid?: InputMaybe<Scalars['String']['input']>;
  portalId: Scalars['Int']['input'];
  priceType?: InputMaybe<EnumPriceType>;
  propertyType: Scalars['Int']['input'];
  size: Scalars['Int']['input'];
};

export type GetTopLocationsResponse = {
  __typename?: 'GetTopLocationsResponse';
  locations?: Maybe<Array<Maybe<SuggestionResult>>>;
};

export type GetTravelEstimationHistoryRequest = {
  originId: Scalars['String']['input'];
};

export type GetTravelEstimationHistoryResponse = {
  __typename?: 'GetTravelEstimationHistoryResponse';
  data?: Maybe<Array<TravelEstimationResult>>;
};

export type GetTravelEstimationRequest = {
  fromLat: Scalars['Float']['input'];
  fromLon: Scalars['Float']['input'];
  originId: Scalars['String']['input'];
  /** collected data for historical */
  title: Scalars['String']['input'];
  toLat: Scalars['Float']['input'];
  toLon: Scalars['Float']['input'];
};

export type GetTravelEstimationResponse = {
  __typename?: 'GetTravelEstimationResponse';
  data?: Maybe<TravelEstimationResult>;
};

export type GetUserAgentLikesRequest = {
  agentUuid?: InputMaybe<Scalars['String']['input']>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  visitorUuid?: InputMaybe<Scalars['String']['input']>;
};

export type GetUserAgentLikesResponse = {
  __typename?: 'GetUserAgentLikesResponse';
  paginationResponse?: Maybe<PaginationResponse>;
  userAgentLikes?: Maybe<Array<Maybe<UserAgentLike>>>;
};

export type GetUserBankAccountRequest = {
  endDate?: InputMaybe<Scalars['Int']['input']>;
  originId?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['Int']['input']>;
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type GetUserBankAccountResponse = {
  __typename?: 'GetUserBankAccountResponse';
  userBankAccounts?: Maybe<Array<Maybe<UserBankAccountsResponse>>>;
};

export type GetUserByIdentifierRequest = {
  identifier: Scalars['String']['input'];
  portalId: Scalars['Int']['input'];
  userType: EnumUserType;
};

export type GetUserByIdentifierResponse = {
  __typename?: 'GetUserByIdentifierResponse';
  user?: Maybe<User>;
};

export type GetUserByOriginIdRequest = {
  originId: Scalars['String']['input'];
  userType: EnumUserType;
};

export type GetUserByOriginIdResponse = {
  __typename?: 'GetUserByOriginIDResponse';
  user?: Maybe<User>;
};

export type GetUserByUuidRequest = {
  portalId: Scalars['Int']['input'];
  uuid: Scalars['String']['input'];
};

export type GetUserByUuidResponse = {
  __typename?: 'GetUserByUUIDResponse';
  user?: Maybe<User>;
};

export type GetUserByUuiDsRequest = {
  portalId: Scalars['Int']['input'];
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type GetUserByUuiDsResponse = {
  __typename?: 'GetUserByUUIDsResponse';
  user?: Maybe<Array<User>>;
};

export type GetUserDreamhomeRequest = {
  consent?: InputMaybe<Scalars['Boolean']['input']>;
  paginationRequest?: InputMaybe<PaginationRequest>;
  sort?: InputMaybe<SortUserDreamhome>;
  userUuids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  uuids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type GetUserDreamhomeResponse = {
  __typename?: 'GetUserDreamhomeResponse';
  paginationResponse?: Maybe<PaginationResponse>;
  userDreamhomes?: Maybe<Array<Maybe<UserDreamhome>>>;
};

export type GetUsersByOriginIDsRequest = {
  originIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  userType: EnumUserType;
};

export type GetUsersByOriginIDsResponse = {
  __typename?: 'GetUsersByOriginIDsResponse';
  users?: Maybe<Array<User>>;
};

export type GetVenueProvincesRequest = {
  provinceUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  sizeCity: Scalars['Int']['input'];
  sort: SortVenueProvince;
  venueTypes?: InputMaybe<Array<EnumVenueType>>;
};

export type GetVenueProvincesResponse = {
  __typename?: 'GetVenueProvincesResponse';
  provinces?: Maybe<Array<ProvinceVenueResult>>;
};

export type GetVenuesByFilterRequest = {
  cityUuid?: InputMaybe<Scalars['String']['input']>;
  firstCharacter?: InputMaybe<Array<Scalars['String']['input']>>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  priceVenue?: InputMaybe<Array<EnumPriceVenue>>;
  radiusInKM?: InputMaybe<Scalars['Int']['input']>;
  size: Scalars['Int']['input'];
  sortBy: EnumVenueSearchSort;
  venueTypes?: InputMaybe<Array<EnumVenueType>>;
};

export type GetVenuesByFilterResponse = {
  __typename?: 'GetVenuesByFilterResponse';
  venues?: Maybe<Array<SuggestionResult>>;
};

export enum GrossYieldStatus {
  Fair = 'FAIR',
  Healthy = 'HEALTHY',
  Unhealthy = 'UNHEALTHY'
}

export type Handpicked3rdPartyAccountPost = {
  __typename?: 'Handpicked3rdPartyAccountPost';
  originId?: Maybe<Scalars['String']['output']>;
  postId?: Maybe<Scalars['String']['output']>;
  /** The property details, resolved based on originId */
  property?: Maybe<Property>;
  socmed?: Maybe<EnumSocialMedia>;
};

export type HandpickedListing = {
  __typename?: 'HandpickedListing';
  /** The unique identifier of the listing */
  originId?: Maybe<Scalars['String']['output']>;
  /** The property details, resolved based on originId */
  property?: Maybe<Property>;
};

export type HideListingMetadataRequest = {
  encodedSrpFilter?: InputMaybe<Scalars['String']['input']>;
  pageSource: HideListingPageSource;
  url: Scalars['String']['input'];
};

export enum HideListingPageSource {
  Ldp = 'LDP',
  Pdp = 'PDP',
  Srp = 'SRP'
}

export enum HideListingReason {
  /** Agent or seller is unresponsive to inquiries or communication attempts. */
  AgentNoResponse = 'AGENT_NO_RESPONSE',
  /** Agent has shown unprofessional or problematic behavior in past interactions. */
  AgentProblematic = 'AGENT_PROBLEMATIC',
  /** Listing appears multiple times (possibly reposted or duplicated). */
  DuplicateAds = 'DUPLICATE_ADS',
  /**
   * Listing is not relevant to the user's criteria (e.g., location, type, budget).
   * But user does not want share their thought, so generic reason.
   */
  IrrelevantAds = 'IRRELEVANT_ADS',
  /**
   * Custom reason not covered by standard enums.
   * Field `note` should be filled!
   */
  Other = 'OTHER',
  /** Property is no longer available — already sold or rented out. */
  PropertyAlreadySoldRented = 'PROPERTY_ALREADY_SOLD_RENTED',
  /** Location shown in the listing is incorrect or misleading. */
  PropertyLocationMismatch = 'PROPERTY_LOCATION_MISMATCH',
  /** Photos or videos do not match the actual condition or appearance of the property. */
  PropertyMediaMismatch = 'PROPERTY_MEDIA_MISMATCH',
  /** The price listed is inaccurate, inconsistent, or misleading. */
  PropertyPriceMismatch = 'PROPERTY_PRICE_MISMATCH',
  /** Sales or rental terms are unclear, misleading, or incorrect. */
  PropertySaleRentInfoMismatch = 'PROPERTY_SALE_RENT_INFO_MISMATCH',
  /** Property specifications (e.g., size, number of rooms) are incorrect or misleading. */
  PropertySpecMismatch = 'PROPERTY_SPEC_MISMATCH',
  /** User has already seen or interacted with this listing and doesn't want to see it again. */
  SeenAds = 'SEEN_ADS'
}

export type HideListingRequest = {
  metadata: HideListingMetadataRequest;
  /** An optional note that the user may provide to explain why they are hiding the listing. */
  note?: InputMaybe<Scalars['String']['input']>;
  /** The unique identifier of the property listing. */
  propertyOriginId: Scalars['String']['input'];
  /** The reason for hiding the listing, from predefined categories. */
  reason?: InputMaybe<Array<HideListingReason>>;
};

export type HideListingResponse = {
  __typename?: 'HideListingResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type HomepageAdvertisement = {
  __typename?: 'HomepageAdvertisement';
  activeDate: Scalars['Int']['output'];
  advertisementSectionId: Scalars['Int']['output'];
  createdDate: Scalars['Int']['output'];
  endedDate: Scalars['Int']['output'];
  expireDate: Scalars['Int']['output'];
  homepageAdvertisementID: Scalars['String']['output'];
  imageUrl?: Maybe<Scalars['String']['output']>;
  indexId: Scalars['Int']['output'];
  isPayment: Scalars['String']['output'];
  originId: Scalars['String']['output'];
  property?: Maybe<Property>;
  status: Scalars['String']['output'];
  updatedDate?: Maybe<Scalars['Int']['output']>;
};

export type HomepageAdvertisementResponse = {
  __typename?: 'HomepageAdvertisementResponse';
  homepageAdvertisements?: Maybe<Array<Maybe<HomepageAdvertisement>>>;
  page: PaginationResponseV3;
};

export enum IconType {
  Bonus = 'BONUS',
  Default = 'DEFAULT',
  Discount = 'DISCOUNT',
  Free = 'FREE',
  Payment = 'PAYMENT'
}

export enum InquiryButtonSource {
  AgentWhatsappHelpBoth = 'AGENT_WHATSAPP_HELP_BOTH',
  AgentWhatsappHelpRent = 'AGENT_WHATSAPP_HELP_RENT',
  AgentWhatsappHelpSale = 'AGENT_WHATSAPP_HELP_SALE',
  AreaSpecialist = 'AREA_SPECIALIST',
  Cobrokesubmission = 'COBROKESUBMISSION',
  Email = 'EMAIL',
  MicrositeAgency = 'MICROSITE_AGENCY',
  PdpPoiLocation = 'PDP_POI_LOCATION',
  Phone = 'PHONE',
  Postinquiry = 'POSTINQUIRY',
  UdpPoiLocation = 'UDP_POI_LOCATION',
  Whatsapp = 'WHATSAPP'
}

export type InsightValue = {
  __typename?: 'InsightValue';
  periodMonth: Scalars['Int']['output'];
  pricePercentile: Scalars['Map']['output'];
  propertyCount: Scalars['Int']['output'];
};

/** Input for filtering properties based on monthly installment simulation. */
export type InstallmentFilter = {
  /**
   * Down payment input, can be either percentage or fixed amount.
   * - If `isDownPaymentPercentage` is true, `downPayment` is interpreted as percentage (e.g. 0.5 = 50%)
   * - If `isDownPaymentPercentage` is false, `downPayment` is interpreted as Rupiah amount (e.g. 300000000 = Rp 300 juta)
   * Example:
   * - downPayment: 0.3, isDownPaymentPercentage: true → DP 30%
   * - downPayment: 300000000, isDownPaymentPercentage: false → DP Rp 300 juta
   */
  downPayment: Scalars['Float']['input'];
  isDownPaymentPercentage: Scalars['Boolean']['input'];
  /**
   * Optional maximum desired monthly installment in Rupiah.
   * Example: 5000000 → Rp 5 juta/bulan
   */
  maxInstallment?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Optional minimum desired monthly installment in Rupiah.
   * Example: 2500000 → Rp 2,5 juta/bulan
   */
  minInstallment?: InputMaybe<Scalars['Float']['input']>;
};

export type InstallmentFilterParsed = {
  __typename?: 'InstallmentFilterParsed';
  downPayment: Scalars['Float']['output'];
  isDownPaymentPercentage: Scalars['Boolean']['output'];
  maxInstallment?: Maybe<Scalars['Float']['output']>;
  minInstallment?: Maybe<Scalars['Float']['output']>;
};

/**
 * InstallmentValue represents the monthly installment detail for a mortgage plan,
 * including both raw and formatted values.
 */
export type InstallmentValue = {
  __typename?: 'InstallmentValue';
  /**
   * The monthly installment amount in numeric form (unformatted).
   * Example: 2500000 (for Rp 2,5 juta/bulan)
   */
  amount: Scalars['Float']['output'];
  /**
   * The formatted version of the monthly installment for display purposes.
   * Example: "Rp 2,5 juta/bulan"
   */
  formattedAmount: Scalars['String']['output'];
  /**
   * The formatted version of the loan tenor for display purposes.
   * Example: "Tenor 20 Tahun"
   */
  formattedTenor: Scalars['String']['output'];
  mortgageMatch?: Maybe<FormattedValue>;
  /**
   * The loan tenor in years.
   * Example: 20 (for 20 years)
   */
  tenor: Scalars['Float']['output'];
};

export type InstanceInfo = {
  __typename?: 'InstanceInfo';
  description?: Maybe<Scalars['String']['output']>;
  freezeDueDate?: Maybe<Scalars['Int']['output']>;
  isFreeze: Scalars['Boolean']['output'];
  isRemoved: Scalars['Boolean']['output'];
  status: Scalars['Int']['output'];
};

export type InterestPeriodInput = {
  /**
   * Duration of fixed-rate period in years before switching to floating.
   * Example: 5 means 5 years fixed.
   */
  fixedPeriodYears: Scalars['Int']['input'];
  /**
   * Annual fixed interest rate (in percent) for the initial fixed period.
   * Example: 4.5 means 4.5% per year during fixed period.
   */
  fixedRate: Scalars['Float']['input'];
};

export type InvitationResponse = {
  __typename?: 'InvitationResponse';
  errorMessage?: Maybe<Scalars['String']['output']>;
  invitation?: Maybe<CollectionInvitation>;
  isSuccess: Scalars['Boolean']['output'];
  sharePretext?: Maybe<Scalars['String']['output']>;
};

export type InviteCollectionMemberInput = {
  collectionUuid: Scalars['String']['input'];
  expiryDays?: InputMaybe<Scalars['Int']['input']>;
  recipientEmail?: InputMaybe<Scalars['String']['input']>;
  recipientPhone?: InputMaybe<PhoneInput>;
};

export type KeyPoint = {
  __typename?: 'KeyPoint';
  description: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

/** Defines the color scheme for a keyword flag. */
export type KeywordFlagColor = {
  background: Scalars['String']['input'];
  text: Scalars['String']['input'];
};

/** Response structure for a keyword flag query or mutation. */
export type KeywordFlagResponse = {
  __typename?: 'KeywordFlagResponse';
  active: Scalars['Boolean']['output'];
  category?: Maybe<Scalars['String']['output']>;
  colorized: FlagColorAttribute;
  detectionWords: Array<Scalars['String']['output']>;
  excludedDetectionWords: Array<Scalars['String']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  label: Scalars['String']['output'];
  labelEN?: Maybe<Scalars['String']['output']>;
  /** deprecated: Use listingTypes instead. */
  listingType?: Maybe<EnumListingType>;
  listingTypes?: Maybe<Array<EnumListingType>>;
  /** @deprecated Should be replaced with priceTypes */
  priceType: Scalars['Int']['output'];
  priceTypes?: Maybe<Array<EnumPriceType>>;
  /** If not provided, the flag is applied to all property types by default. */
  propertyType?: Maybe<Scalars['Int']['output']>;
  propertyTypes?: Maybe<Array<Scalars['Int']['output']>>;
  sequence: Scalars['Int']['output'];
};

export type LandAreaCalculationResult = {
  __typename?: 'LandAreaCalculationResult';
  /** Total luas sesuai unit yang diminta */
  area: Scalars['Float']['output'];
  /** Breakdown per segitiga sesuai unit type */
  breakdownPerTriangle: Array<Scalars['Float']['output']>;
  /** Unit type dari hasil calculation */
  unitType: EnumPriceUnitType;
};

/** Single row in league standings table. */
export type LeagueStandingRow = {
  __typename?: 'LeagueStandingRow';
  /** Club information. */
  club: FootballTeam;
  /** Matches drawn. */
  draws: Scalars['Int']['output'];
  /**
   * Goal difference.
   *
   * Calculated as:
   * goalsFor - goalsAgainst
   */
  goalDifference: Scalars['Int']['output'];
  /** Goals conceded (Goals Against). */
  goalsAgainst: Scalars['Int']['output'];
  /** Goals scored (Goals For). */
  goalsFor: Scalars['Int']['output'];
  /**
   * Indicates whether this row represents the main club
   * (e.g. Persib Bandung).
   *
   * Frontend should use this flag to highlight the row.
   */
  isMainClub: Scalars['Boolean']['output'];
  /**
   * Last 5 match results.
   *
   * Ordered from oldest to newest.
   * Frontend should render icons in this order.
   */
  lastFiveMatches: Array<MatchResult>;
  /** Matches lost. */
  losses: Scalars['Int']['output'];
  /** Total matches played. */
  played: Scalars['Int']['output'];
  /** Total points. */
  points: Scalars['Int']['output'];
  /**
   * League position / ranking.
   *
   * Example:
   * - 1
   * - 5
   */
  position: Scalars['Int']['output'];
  /** Matches won. */
  wins: Scalars['Int']['output'];
};

/**
 * League standings table for the current season.
 *
 * IMPORTANT NOTES:
 * - Standings are snapshot-based.
 * - Backend already sorts the table by ranking.
 * - Backend marks the main club (Persib) explicitly.
 */
export type LeagueStandingsSection = {
  __typename?: 'LeagueStandingsSection';
  /**
   * League name.
   *
   * Example:
   * - "Liga 1"
   */
  leagueName: Scalars['String']['output'];
  /**
   * Standings table rows.
   *
   * Rows are ordered by position ascending.
   */
  rows: Array<LeagueStandingRow>;
  /**
   * Season label.
   *
   * Example:
   * - "2024/2025"
   */
  season: Scalars['String']['output'];
};

export type LeaveCollectionInput = {
  collectionUuid: Scalars['String']['input'];
};

export type LikeStatsSummary = {
  __typename?: 'LikeStatsSummary';
  count?: Maybe<Scalars['Int']['output']>;
};

export type LikeUserDreamhomeRequest = {
  toggleLike: Scalars['Boolean']['input'];
  uuid: Scalars['String']['input'];
};

export type LikeUserDreamhomeResponse = {
  __typename?: 'LikeUserDreamhomeResponse';
  isSuccess: Scalars['Boolean']['output'];
  userDreamhome?: Maybe<UserDreamhome>;
};

export type LinkAgentAwardResponse = {
  __typename?: 'LinkAgentAwardResponse';
  data?: Maybe<LinkAwardResponse>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type LinkAwardRequest = {
  awardUUID: Scalars['String']['input'];
  createdBy: Scalars['String']['input'];
  /**
   * Origin ID of the recipient.
   * If `recipientType` is `AGENCY`, this should be the agency origin id
   */
  recipientOriginID?: InputMaybe<Scalars['String']['input']>;
  /**
   * Defines whether the recipient is an individual agent or an entire agency.
   * If `AGENCY` is selected, all agents under the specified agency
   * will be linked to the award
   */
  recipientType: EnumLinkAwardRecipientType;
};

export type LinkAwardResponse = {
  __typename?: 'LinkAwardResponse';
  awardUUID: Scalars['String']['output'];
  /**
   * If the recipient is an agency, this will return a list of child award links associated with its agents.
   * Empty if the recipient is not an agency.
   */
  childAwardLinks?: Maybe<Array<LinkAwardResponse>>;
  createdAt: Scalars['Int']['output'];
  createdBy: Scalars['String']['output'];
  /**
   * If the recipient is an agent, this stores the UUID of the agency's award link.
   * Used to associate agents with their respective agency awards.
   */
  parentAwardLinkUUID?: Maybe<Scalars['String']['output']>;
  /** Unique identifier of the recipient, which can be an agent or agency. */
  recipientOriginID: Scalars['String']['output'];
  /** Type of recipient: 1 = Agent, 2 = Agency. */
  recipientType: EnumLinkAwardRecipientType;
  removedAt?: Maybe<Scalars['Int']['output']>;
  removedBy?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['Int']['output']>;
  updatedBy?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export type ListingCollection = {
  __typename?: 'ListingCollection';
  createdAt: Scalars['Int']['output'];
  /** Indicates if this is a collaborative collection (has members) */
  isCollaborative: Scalars['Boolean']['output'];
  isDefault: Scalars['Boolean']['output'];
  /** Indicates if the current user is the owner of this collection */
  isOwner: Scalars['Boolean']['output'];
  items?: Maybe<Array<ListingCollectionItem>>;
  /**
   * Latest note/comment in the collection
   * Populated when includeCollaborative=true in search
   */
  latestNote?: Maybe<CollectionComment>;
  /**
   * Preview of collection members (top 2 members + count)
   * Populated when includeCollaborative=true in search
   */
  memberPreview?: Maybe<MemberPreview>;
  sequence?: Maybe<Scalars['Int']['output']>;
  shortCode: Scalars['String']['output'];
  title: Scalars['String']['output'];
  totalListingItems: Scalars['Int']['output'];
  type: ListingCollectionType;
  updatedAt: Scalars['Int']['output'];
  /** work as value holder only, will always return null to client */
  userUuid?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export type ListingCollectionItem = {
  __typename?: 'ListingCollectionItem';
  /** Name of the user who added this listing to the collection */
  addedByUserName?: Maybe<Scalars['String']['output']>;
  /** Photo URL of the user who added this listing to the collection */
  addedByUserPhoto?: Maybe<Scalars['String']['output']>;
  /** UUID of the user who added this listing to the collection */
  addedByUserUuid?: Maybe<Scalars['String']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  property?: Maybe<Property>;
  propertyUuid: Scalars['String']['output'];
  sequence?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
};

export type ListingCollectionMutationResponse = {
  isSuccess: Scalars['Boolean']['output'];
};

export enum ListingCollectionType {
  AgentSelfListings = 'AGENT_SELF_LISTINGS',
  FavoriteListings = 'FAVORITE_LISTINGS'
}

export type ListingLocation = {
  __typename?: 'ListingLocation';
  name?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export type ListingRecFlaggingRequest = {
  conciergeUuid: Scalars['String']['input'];
  originId: Scalars['String']['input'];
  status: ConciergeEnquireStatus;
};

export type ListingRecFlaggingResponse = {
  __typename?: 'ListingRecFlaggingResponse';
  conciergeUuid?: Maybe<Scalars['String']['output']>;
  originId?: Maybe<Scalars['String']['output']>;
  status?: Maybe<ConciergeEnquireStatus>;
};

export type ListingStatsSummary = {
  __typename?: 'ListingStatsSummary';
  avgListingScores?: Maybe<Scalars['Float']['output']>;
  totalActive?: Maybe<Scalars['Int']['output']>;
  totalRented?: Maybe<Scalars['Int']['output']>;
  totalSale?: Maybe<Scalars['Int']['output']>;
  totalTransaction?: Maybe<Scalars['Float']['output']>;
};

export type Location = {
  __typename?: 'Location';
  block?: Maybe<Basic>;
  building?: Maybe<Basic>;
  city?: Maybe<Basic>;
  commercial?: Maybe<CommercialLocation>;
  country?: Maybe<Basic>;
  district?: Maybe<Basic>;
  estate?: Maybe<Basic>;
  kind: SuggestionKind;
  label: Scalars['String']['output'];
  latitude?: Maybe<Scalars['Float']['output']>;
  level: Scalars['Int']['output'];
  locationType: Scalars['Int']['output'];
  longitude?: Maybe<Scalars['Float']['output']>;
  name: Scalars['String']['output'];
  /**
   * Represents one possible parent hierarchy for this suggestion.
   * Some location types — especially `STREET` — can belong to multiple
   * administrative hierarchies. For example, a street name may exist in
   * more than one district or even in multiple cities. Each entry in this
   * list describes one complete hierarchy path.
   */
  parents?: Maybe<Array<LocationHierarchy>>;
  postalCode?: Maybe<Basic>;
  province?: Maybe<Basic>;
  street?: Maybe<Basic>;
  subTitle: Scalars['String']['output'];
  text: Scalars['String']['output'];
  uuid: Scalars['ID']['output'];
  venue?: Maybe<CommercialLocation>;
  villa?: Maybe<VillaLocation>;
  village?: Maybe<Basic>;
};

/**
 * A single hierarchical chain representing where this suggestion belongs
 * within the administrative structure. All fields are optional because
 * not every suggestion has a full location hierarchy.
 */
export type LocationHierarchy = {
  __typename?: 'LocationHierarchy';
  city?: Maybe<Basic>;
  district?: Maybe<Basic>;
  latitude?: Maybe<Scalars['Float']['output']>;
  longitude?: Maybe<Scalars['Float']['output']>;
  province?: Maybe<Basic>;
};

export type LocationMap = {
  latitude: Scalars['Float']['input'];
  longitude: Scalars['Float']['input'];
};

export type LocationMapResult = {
  __typename?: 'LocationMapResult';
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
};

export type LocationPin = {
  __typename?: 'LocationPin';
  hideMarker: Scalars['Boolean']['output'];
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
};

export type LocationPriceAggregation = {
  __typename?: 'LocationPriceAggregation';
  boundary?: Maybe<Array<LocationMapResult>>;
  city?: Maybe<Basic>;
  coordinate?: Maybe<LocationMapResult>;
  district?: Maybe<Basic>;
  name: Scalars['String']['output'];
  /**
   * Price insight - resolved via field resolver.
   * Only fetched if requested in query selection.
   * Uses dataloader for batch aggregation.
   */
  priceInsight?: Maybe<Array<Maybe<MapPriceInsightResponse>>>;
  province?: Maybe<Basic>;
  url?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export type LocationResult = {
  __typename?: 'LocationResult';
  fulltext: Scalars['String']['output'];
  level: Scalars['Int']['output'];
  level0Name: Scalars['String']['output'];
  level0Uuid: Scalars['String']['output'];
  level1Name: Scalars['String']['output'];
  level1Uuid: Scalars['String']['output'];
  level2Name: Scalars['String']['output'];
  level2Uuid: Scalars['String']['output'];
  level3Name: Scalars['String']['output'];
  level3Uuid: Scalars['String']['output'];
  level4Name: Scalars['String']['output'];
  level4Uuid: Scalars['String']['output'];
  level5Name: Scalars['String']['output'];
  level5Uuid: Scalars['String']['output'];
  name: Scalars['String']['output'];
  text: Scalars['String']['output'];
  type: Scalars['Int']['output'];
  uuid: Scalars['String']['output'];
  weight: Scalars['Int']['output'];
};

export type LocationVenueResult = {
  __typename?: 'LocationVenueResult';
  name: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
  venueCount: Scalars['Int']['output'];
};

export type MapPriceInsightResponse = {
  __typename?: 'MapPriceInsightResponse';
  /** Price insights */
  priceInsights?: Maybe<Array<Maybe<PriceInsightBucketOutput>>>;
  /** Price insights per property type */
  priceInsightsPerType?: Maybe<Array<PropertyTypePriceInsightOutput>>;
  /** Total listings matching filters */
  propertyCount: Scalars['Int']['output'];
};

export type MarkCollectionNotesAsReadInput = {
  collectionUuid: Scalars['String']['input'];
};

export type MarkTestimonialAsReadRequest = {
  uuid: Scalars['String']['input'];
};

export type MarkTestimonialAsReadResponse = {
  __typename?: 'MarkTestimonialAsReadResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type MarketSnapshot = {
  __typename?: 'MarketSnapshot';
  daysOnMarketPercentile: Scalars['Map']['output'];
  demandSupplyRatio: Scalars['Float']['output'];
  /** Period. in format YYYY-MM */
  period: Scalars['String']['output'];
  pricePercentile: Scalars['Map']['output'];
  totalActiveListings: Scalars['Int']['output'];
  totalEnquiries: Scalars['Int']['output'];
  totalNewListings: Scalars['Int']['output'];
};

export type MarketValuation = {
  __typename?: 'MarketValuation';
  city?: Maybe<ValuationData>;
  district?: Maybe<ValuationData>;
};

export type MarketerType = {
  __typename?: 'MarketerType';
  id: EnumMarketerType;
  /** This value will contains and only contains if id is 4 reflections for enum MARKETERTYPE_OTHER e.g "Official Partner Rumah123" */
  value?: Maybe<Scalars['String']['output']>;
};

/**
 * Result of a single football match.
 *
 * Used to represent recent form in league standings.
 */
export enum MatchResult {
  Draw = 'DRAW',
  Lose = 'LOSE',
  Win = 'WIN'
}

/**
 * Venue type indicating where the match is played
 * relative to the main club.
 */
export enum MatchVenueType {
  Away = 'AWAY',
  Home = 'HOME'
}

export type Media = {
  __typename?: 'Media';
  count: Scalars['Int']['output'];
  mediaInfo?: Maybe<Array<Maybe<MediaInfo>>>;
  mediaType: MediaType;
  mediaTypeId: Scalars['Int']['output'];
};

export type MediaFilter = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  types?: InputMaybe<Array<InputMaybe<MediaType>>>;
};

export type MediaInfo = {
  __typename?: 'MediaInfo';
  description?: Maybe<Scalars['String']['output']>;
  formatUrl?: Maybe<Scalars['String']['output']>;
  mediaUrl: Scalars['String']['output'];
  order: Scalars['Int']['output'];
  tag?: Maybe<Scalars['String']['output']>;
  thumbnailUrl?: Maybe<Scalars['String']['output']>;
  time?: Maybe<Time>;
  title?: Maybe<Scalars['String']['output']>;
};

export enum MediaType {
  Background = 'BACKGROUND',
  Brochure = 'BROCHURE',
  Cover = 'COVER',
  Facility = 'FACILITY',
  Logo = 'LOGO',
  Regular = 'REGULAR',
  Siteplan = 'SITEPLAN',
  Smartvideo = 'SMARTVIDEO',
  Toc = 'TOC',
  Vr360 = 'VR360',
  Youtube = 'YOUTUBE'
}

export type MemberPreview = {
  __typename?: 'MemberPreview';
  topMembers: Array<CollectionMemberSummary>;
  totalCount: Scalars['Int']['output'];
};

export type MergePopupPreferenceRequest = {
  guestUuid: Scalars['String']['input'];
};

export type MergePopupPreferenceResponse = {
  __typename?: 'MergePopupPreferenceResponse';
  status: Scalars['Boolean']['output'];
};

export type MergeSeenListingRequest = {
  guestIdentifier: Scalars['String']['input'];
  userUuid: Scalars['String']['input'];
};

export type MergeSeenListingResponse = {
  __typename?: 'MergeSeenListingResponse';
  status?: Maybe<Scalars['Boolean']['output']>;
};

export type MinMaxAggregationResponse = {
  __typename?: 'MinMaxAggregationResponse';
  field: EnumAggregationField;
  value: Scalars['String']['output'];
};

export enum MonthlyCashflowStatus {
  Caution = 'CAUTION',
  Healthy = 'HEALTHY',
  Unhealthy = 'UNHEALTHY',
  VeryHealthy = 'VERY_HEALTHY'
}

/** Affordability analysis based on income ratio. */
export type MortgageAffordability = {
  __typename?: 'MortgageAffordability';
  /** Formatted income ratio (e.g., "35%") */
  formattedIncomeRatio: Scalars['String']['output'];
  /** Ratio of monthly installment to monthly income (0-1) */
  incomeRatio: Scalars['Float']['output'];
  /** Affordability insight based on ratio thresholds */
  insight: MortgageAffordabilityInsight;
};

/**
 * Affordability insight levels for mortgage simulation.
 * Based on installment-to-income ratio.
 */
export enum MortgageAffordabilityInsight {
  /** 31-40% of income - Affordable */
  Affordable = 'AFFORDABLE',
  /** 41-50% of income - Moderately affordable */
  ModeratelyAffordable = 'MODERATELY_AFFORDABLE',
  /** >50% of income - Not affordable */
  NotAffordable = 'NOT_AFFORDABLE',
  /** ≤30% of income - Very affordable */
  VeryAffordable = 'VERY_AFFORDABLE'
}

export type MortgageEnquireData = {
  __typename?: 'MortgageEnquireData';
  agentUuid?: Maybe<Scalars['String']['output']>;
  bankPreferred?: Maybe<Scalars['String']['output']>;
  bankRates?: Maybe<Scalars['Float']['output']>;
  consultationQuestion?: Maybe<Scalars['String']['output']>;
  createdTime?: Maybe<Scalars['Int']['output']>;
  creditTerms?: Maybe<Scalars['Int']['output']>;
  cta?: Maybe<Scalars['String']['output']>;
  desiredProperty?: Maybe<EnumDesiredProperty>;
  email?: Maybe<Scalars['String']['output']>;
  eta?: Maybe<Scalars['String']['output']>;
  fixedTerms?: Maybe<Scalars['Int']['output']>;
  formType?: Maybe<EnumFormMortgage>;
  isSyariah?: Maybe<Scalars['Boolean']['output']>;
  jobStatus?: Maybe<Scalars['String']['output']>;
  jobType?: Maybe<Scalars['String']['output']>;
  listingMarketType?: Maybe<EnumMortgageMarketType>;
  loanFunds?: Maybe<Scalars['Float']['output']>;
  locationUuid?: Maybe<Scalars['String']['output']>;
  marriageStatus?: Maybe<Scalars['String']['output']>;
  mortgageType?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  needArchitectServices?: Maybe<Scalars['Boolean']['output']>;
  needContractorServices?: Maybe<Scalars['Boolean']['output']>;
  needInteriorDesignServices?: Maybe<Scalars['Boolean']['output']>;
  originId?: Maybe<Scalars['String']['output']>;
  phoneNumber: Scalars['String']['output'];
  price?: Maybe<MortgagePriceResponse>;
  priceDownPayment?: Maybe<Scalars['Int']['output']>;
  priceLeftover?: Maybe<Scalars['Float']['output']>;
  priceLoanValue?: Maybe<Scalars['Float']['output']>;
  propertyType?: Maybe<Scalars['Int']['output']>;
  renovationTime?: Maybe<EnumRenovationTime>;
  salary?: Maybe<MortgagePriceResponse>;
  sourceSection?: Maybe<Scalars['String']['output']>;
  sourceURL?: Maybe<Scalars['String']['output']>;
  submissionType?: Maybe<Scalars['String']['output']>;
  takeOver?: Maybe<MortgageTakeOverResponse>;
  updatedTime?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
  workLength?: Maybe<Scalars['Int']['output']>;
};

export type MortgageEnquireRequest = {
  agentUuid?: InputMaybe<Scalars['String']['input']>;
  /**
   * Preferred bank for the mortgage,
   * e.g., Bank BNI, Dana Syariah, Bank CIMB Niaga, etc.
   */
  bankPreferred?: InputMaybe<Scalars['String']['input']>;
  bankRates?: InputMaybe<Scalars['Float']['input']>;
  consultationQuestion?: InputMaybe<Scalars['String']['input']>;
  /** How long is the actual mortgage yea */
  creditTerms?: InputMaybe<Scalars['Int']['input']>;
  /**
   * Call-to-action label for user engagement,
   * e.g., Tanya KPR, Lihat Detail, Download Table Angsuran, etc.
   */
  cta?: InputMaybe<Scalars['String']['input']>;
  /** Current status of the desired property selection */
  desiredProperty?: InputMaybe<EnumDesiredProperty>;
  email?: InputMaybe<Scalars['String']['input']>;
  /**
   * Estimated timeline for applying for the mortgage,
   * e.g., Segera, 3 - 6 Bulan, > 6 Bulan, etc.
   */
  eta?: InputMaybe<Scalars['String']['input']>;
  /** How many years is fixed */
  fixedTerms?: InputMaybe<Scalars['Int']['input']>;
  /** Form type selected by the user when submitting the mortgage request */
  formType?: InputMaybe<EnumFormMortgage>;
  /** Determine whether the mortgage is syariah or not */
  isSyariah?: InputMaybe<Scalars['Boolean']['input']>;
  /** User's employment status, e.g., Tetap, Kontrak, Freelance, Lainnya */
  jobStatus?: InputMaybe<Scalars['String']['input']>;
  /** User's job type, e.g., Profesional, Wiraswasta, Karyawan, ASN, etc. */
  jobType?: InputMaybe<Scalars['String']['input']>;
  /** Indicates if the mortgage request is for the primary or secondary market */
  listingMarketType?: InputMaybe<EnumMortgageMarketType>;
  loanFunds?: InputMaybe<Scalars['Float']['input']>;
  locationUuid?: InputMaybe<Scalars['String']['input']>;
  /** User's marital status, e.g., Kawin, Tidak Kawin, etc. */
  marriageStatus?: InputMaybe<Scalars['String']['input']>;
  /**
   * Specific type of mortgage being applied for
   * e.g., Bunga Fix dan Floating, Bunga Syariah, Bunga Take Over, etc.
   */
  mortgageType?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  needArchitectServices?: InputMaybe<Scalars['Boolean']['input']>;
  needContractorServices?: InputMaybe<Scalars['Boolean']['input']>;
  needInteriorDesignServices?: InputMaybe<Scalars['Boolean']['input']>;
  originId?: InputMaybe<Scalars['String']['input']>;
  phoneNumber: Scalars['String']['input'];
  portalId: Scalars['Int']['input'];
  price?: InputMaybe<PriceInput>;
  /** Total amount of down payment for the property purchase */
  priceDownPayment?: InputMaybe<Scalars['Int']['input']>;
  /** For KPR Take Over, the value that user wants to be taken over */
  priceLeftover?: InputMaybe<Scalars['Float']['input']>;
  /** For Kredit Multiguna, how much is the user is going to loan */
  priceLoanValue?: InputMaybe<Scalars['Float']['input']>;
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  renovationTime?: InputMaybe<EnumRenovationTime>;
  salary?: InputMaybe<PriceInput>;
  /**
   * Section of the source website where the enquiry was initiated,
   * which section is it coming from
   */
  sourceSection?: InputMaybe<Scalars['String']['input']>;
  /**
   * URL of the source where the mortgage enquiry originated,
   * which page is it coming from
   */
  sourceURL?: InputMaybe<Scalars['String']['input']>;
  /** e.g., Rumah Baru, Rumah Seken, etc. */
  submissionType?: InputMaybe<Scalars['String']['input']>;
  takeOver?: InputMaybe<MortgageTakeOverRequest>;
  /** UUID is required when updating an existing mortgage enquire */
  uuid?: InputMaybe<Scalars['String']['input']>;
  /** Number of years the user has been employed */
  workLength?: InputMaybe<Scalars['Int']['input']>;
};

export type MortgageEnquireResponse = {
  __typename?: 'MortgageEnquireResponse';
  /**
   * Contains the details of the mortgage enquiry response,
   * including any relevant mortgage data
   */
  data?: Maybe<MortgageEnquireData>;
  isSucceeded: Scalars['Boolean']['output'];
};

/** Fixed rate details in response */
export type MortgageFixedRate = {
  __typename?: 'MortgageFixedRate';
  periodYears: Scalars['Int']['output'];
  rate: Scalars['Float']['output'];
};

/** Fixed rate configuration for manual mode. */
export type MortgageFixedRateInput = {
  /**
   * Duration of fixed rate period in years.
   * Example: 3 (for 3 years fixed)
   */
  periodYears: Scalars['Int']['input'];
  /**
   * Annual interest rate as percentage.
   * Example: 4.5 (for 4.5% annual rate)
   */
  rate: Scalars['Float']['input'];
};

/** Value with both raw number and Indonesian formatted string. */
export type MortgageFormattedValue = {
  __typename?: 'MortgageFormattedValue';
  /** Indonesian formatted string (e.g., "Rp 1,5 Miliar") */
  formatted: Scalars['String']['output'];
  /** Raw numeric value */
  value: Scalars['Float']['output'];
};

export type MortgageJourneyCategory = {
  __typename?: 'MortgageJourneyCategory';
  checklists?: Maybe<Array<MortgageJourneyChecklist>>;
  description: Scalars['String']['output'];
  icon: Scalars['String']['output'];
  order: Scalars['Int']['output'];
  time?: Maybe<Time>;
  title: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type MortgageJourneyCategoryRequest = {
  size?: InputMaybe<Scalars['Int']['input']>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type MortgageJourneyCategoryResponse = {
  __typename?: 'MortgageJourneyCategoryResponse';
  mortgageJourneyCategories: Array<MortgageJourneyCategory>;
};

export type MortgageJourneyChecklist = {
  __typename?: 'MortgageJourneyChecklist';
  category?: Maybe<MortgageJourneyCategory>;
  categoryUuid: Scalars['String']['output'];
  description: Scalars['String']['output'];
  isChecked: Scalars['Boolean']['output'];
  order: Scalars['Int']['output'];
  time?: Maybe<Time>;
  title: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type MortgageJourneyChecklistRequest = {
  categoryUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  size?: InputMaybe<Scalars['Int']['input']>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type MortgageJourneyChecklistResponse = {
  __typename?: 'MortgageJourneyChecklistResponse';
  mortgageJourneyChecklists: Array<MortgageJourneyChecklist>;
};

/** Payment breakdown for a specific rate period. */
export type MortgagePaymentPeriod = {
  __typename?: 'MortgagePaymentPeriod';
  /** Start month of this period (1-based) */
  fromMonth: Scalars['Int']['output'];
  /** Monthly installment for this period */
  monthlyInstallment: MortgageFormattedValue;
  /** Label for this period (e.g., "Tahun 1-3", "Tahun 4+") */
  periodLabel: Scalars['String']['output'];
  /** Interest rate for this period (percentage) */
  rate: Scalars['Float']['output'];
  /** Type of rate: FIXED, TIERED, or FLOATING */
  rateType: MortgageRateType;
  /** End month of this period */
  toMonth: Scalars['Int']['output'];
};

/** PDF response for mortgage amortization schedule download. */
export type MortgagePdfResponse = {
  __typename?: 'MortgagePdfResponse';
  /**
   * Base64-encoded PDF content.
   * Frontend decodes and downloads this as a PDF file.
   */
  base64Data: Scalars['String']['output'];
  /** MIME type of content */
  contentType: Scalars['String']['output'];
  /** File name for download */
  fileName: Scalars['String']['output'];
};

export type MortgagePriceResponse = {
  __typename?: 'MortgagePriceResponse';
  maxValue?: Maybe<Scalars['Float']['output']>;
  minValue?: Maybe<Scalars['Float']['output']>;
};

/** Rate configuration showing the interest rate structure used. */
export type MortgageRateConfig = {
  __typename?: 'MortgageRateConfig';
  /** Fixed rate configuration (if using fixed rate scheme) */
  fixedRate?: Maybe<MortgageFixedRate>;
  /** Floating rate applied after fixed period (percentage) */
  floatingRate: Scalars['Float']['output'];
  /** Tiered rate configurations (if using tiered rate scheme) */
  tieredRates?: Maybe<Array<MortgageTieredRate>>;
  /** Total years covered by fixed/tiered rates before floating begins */
  totalFixedPeriodYears: Scalars['Int']['output'];
};

/** Type of interest rate for a payment period. */
export enum MortgageRateType {
  Fixed = 'FIXED',
  Floating = 'FLOATING',
  Tiered = 'TIERED'
}

export type MortgageSimulation = {
  __typename?: 'MortgageSimulation';
  bank: Scalars['Map']['output'];
  createdTime: Scalars['Int']['output'];
  formData: Scalars['Map']['output'];
  isActiveProgram: Scalars['Boolean']['output'];
  isRemoved: Scalars['Boolean']['output'];
  listing?: Maybe<Scalars['Map']['output']>;
  removedTime?: Maybe<Scalars['Int']['output']>;
  source: Scalars['String']['output'];
  updatedTime?: Maybe<Scalars['Int']['output']>;
  url: Scalars['String']['output'];
  userUuid: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type MortgageSimulationRequest = {
  bank: Scalars['Map']['input'];
  formData: Scalars['Map']['input'];
  isActiveProgram: Scalars['Boolean']['input'];
  listing?: InputMaybe<Scalars['Map']['input']>;
  source: Scalars['String']['input'];
  url: Scalars['String']['input'];
  uuid?: InputMaybe<Scalars['String']['input']>;
};

/** Simulation result for a specific tenor. */
export type MortgageSimulationResult = {
  __typename?: 'MortgageSimulationResult';
  /** Affordability analysis (only if monthlyIncome provided) */
  affordability?: Maybe<MortgageAffordability>;
  /** Formatted tenor display (e.g., "15 Tahun") */
  formattedTenor: Scalars['String']['output'];
  /** Monthly installment during fixed/tiered period */
  monthlyInstallment: MortgageFormattedValue;
  /** Monthly installment during floating period (if applicable) */
  monthlyInstallmentFloating?: Maybe<MortgageFormattedValue>;
  /** Payment breakdown by rate period */
  paymentBreakdown: Array<MortgagePaymentPeriod>;
  /** Loan tenor in months */
  tenorMonths: Scalars['Int']['output'];
  /** Loan tenor in years */
  tenorYears: Scalars['Int']['output'];
  /** Total interest paid over loan lifetime */
  totalInterest: MortgageFormattedValue;
  /** Total payment (principal + interest) over loan lifetime */
  totalPayment: MortgageFormattedValue;
};

export type MortgageTakeOverRequest = {
  initialFixedRate?: InputMaybe<Scalars['Float']['input']>;
  initialFixedTerm?: InputMaybe<Scalars['Int']['input']>;
  initialPlafond?: InputMaybe<Scalars['Int']['input']>;
  initialTerm?: InputMaybe<Scalars['Int']['input']>;
  ongoingMonthlyInstallment?: InputMaybe<Scalars['Int']['input']>;
  ongoingTerm?: InputMaybe<Scalars['Int']['input']>;
};

export type MortgageTakeOverResponse = {
  __typename?: 'MortgageTakeOverResponse';
  initialFixedRate?: Maybe<Scalars['Float']['output']>;
  initialFixedTerm?: Maybe<Scalars['Int']['output']>;
  initialPlafond?: Maybe<Scalars['Int']['output']>;
  initialTerm?: Maybe<Scalars['Int']['output']>;
  ongoingMonthlyInstallment?: Maybe<Scalars['Int']['output']>;
  ongoingTerm?: Maybe<Scalars['Int']['output']>;
};

/** Tiered rate details in response */
export type MortgageTieredRate = {
  __typename?: 'MortgageTieredRate';
  order: Scalars['Int']['output'];
  periodYears: Scalars['Int']['output'];
  rate: Scalars['Float']['output'];
};

/**
 * Tiered rate configuration for manual mode.
 * Each tier represents a consecutive period with its own rate.
 */
export type MortgageTieredRateInput = {
  /**
   * Sequence order of this tier (1-based, must be sequential).
   * Example: 1, 2, 3 for three consecutive tiers
   */
  order: Scalars['Int']['input'];
  /**
   * Duration of this tier in years.
   * Example: 2 (for 2 years at this rate)
   */
  periodYears: Scalars['Int']['input'];
  /**
   * Annual interest rate as percentage for this tier.
   * Example: 3.5 (for 3.5% annual rate)
   */
  rate: Scalars['Float']['input'];
};

export type Mutation = {
  __typename?: 'Mutation';
  SaveMyHomeValue?: Maybe<SaveMyHomeValueResponse>;
  /**
   * Accept a collection invitation using a token.
   * The token is provided in the invitation email/SMS link.
   */
  acceptCollectionInvitation: AcceptInvitationResponse;
  /**
   * Add a note/comment to a listing within a collaborative collection.
   * All members can add notes. Content is censored before display.
   */
  addCollectionNote: AddNoteResponse;
  addMortgageByAgent?: Maybe<AddMortgageByAgentResponse>;
  addUserBankAccount?: Maybe<AddUserBankAccountResponse>;
  addUserDreamhome?: Maybe<AddUserDreamhomeResponse>;
  bulkEnquire?: Maybe<BulkEnquireResponse>;
  /** Cancel a pending invitation (owner only). */
  cancelCollectionInvitation: GenericMutationResponse;
  cancelOtp?: Maybe<CancelOtpResponse>;
  conciergeLeadsRequest?: Maybe<ConciergeLeadsResponse>;
  createEnquirySession?: Maybe<CreateEnquirySessionResponse>;
  /**
   * Decline a collection invitation using a token.
   * The token is provided in the invitation email/SMS link.
   */
  declineCollectionInvitation: GenericMutationResponse;
  deleteAward?: Maybe<DeleteAwardResponse>;
  deleteBank?: Maybe<DeleteBankResponse>;
  deleteBankLoanProgram?: Maybe<DeleteBankLoanProgramResponse>;
  deleteBrandKeyword?: Maybe<DeleteBrandKeywordResponse>;
  /**
   * Delete a note from a collaborative collection.
   * Only the note author or collection owner can delete.
   */
  deleteCollectionNote: GenericMutationResponse;
  deleteConfig?: Maybe<DeleteConfigResponse>;
  deleteFavorite?: Maybe<DeleteFavoriteResponse>;
  /** Deletes a keyword flag. */
  deleteKeywordFlag?: Maybe<DeleteKeywordFlagResponse>;
  deleteListingCollection: DeleteListingCollectionResponse;
  deleteMortgageByAgent?: Maybe<DeleteMortgageByAgentResponse>;
  deletePropertyPreference: DeletePropertyPreferenceResponse;
  deleteSavedArticles?: Maybe<DeleteSavedArticlesResponse>;
  deleteSavedMortgageSimulations?: Maybe<DeleteSavedMortgageSimulationsResponse>;
  deleteSavedSearch?: Maybe<DeleteSavedSearchResponse>;
  deleteShortlist?: Maybe<DeleteShortlistResponse>;
  deleteSpamNumbers?: Maybe<DeleteSpamNumbersResponse>;
  deleteSpintaxWhitelistAgency?: Maybe<DeleteSpintaxWhitelistAgencyResponse>;
  deleteSuggestion?: Maybe<DeleteSuggestionResponse>;
  deleteSuggestionAliases?: Maybe<DeleteSuggestionAliasResponse>;
  deleteUserAgentLike?: Maybe<DeleteUserAgentLikeResponse>;
  deleteUserBankAccount?: Maybe<DeleteUserBankAccountResponse>;
  deleteUserDreamhome?: Maybe<DeleteUserDreamhomeResponse>;
  deleteVenue?: Maybe<DeleteVenueResponse>;
  enquire?: Maybe<EnquireResponse>;
  hideListing?: Maybe<HideListingResponse>;
  /**
   * Invite a member to a collection via email or phone number.
   * Only collection members can invite others (after accepting invitation).
   * Collection owner can also invite.
   */
  inviteCollectionMember: InvitationResponse;
  /**
   * Leave a collection as a member.
   * Owner cannot leave (must transfer ownership first).
   */
  leaveCollection: GenericMutationResponse;
  likeUserDreamhome?: Maybe<LikeUserDreamhomeResponse>;
  linkAward?: Maybe<LinkAgentAwardResponse>;
  listingRecFlagging?: Maybe<ListingRecFlaggingResponse>;
  /** Mark all notes in a collection as read for the current user. */
  markCollectionNotesAsRead: GenericMutationResponse;
  markTestimonialAsRead?: Maybe<MarkTestimonialAsReadResponse>;
  mergePopupPreference?: Maybe<MergePopupPreferenceResponse>;
  mergeSeenListing?: Maybe<MergeSeenListingResponse>;
  mortgageEnquire?: Maybe<MortgageEnquireResponse>;
  nndAruok: Scalars['String']['output'];
  notifyEventEnquirySession?: Maybe<NotifyEventEnquirySessionResponse>;
  propertyReport?: Maybe<PropertyReportResponse>;
  punishmentEnquiryByPhonenumber?: Maybe<PunishmentEnquiryByPhonenumberResponse>;
  /** Remove a member from the collection (owner only). */
  removeCollectionMember: GenericMutationResponse;
  reorderListingCollections: ReorderListingCollectionsResponse;
  repostListing?: Maybe<RepostListingResponse>;
  requestOtp?: Maybe<RequestOtpResponse>;
  rerderListingCollectionItems: ReorderListingCollectionItemsResponse;
  saveArticles?: Maybe<SaveArticlesResponse>;
  saveAward?: Maybe<SaveAwardResponse>;
  saveBank?: Maybe<SaveBankResponse>;
  saveBankLoanProgram?: Maybe<SaveBankLoanProgramResponse>;
  saveBrandKeyword?: Maybe<SaveBrandKeywordResponse>;
  saveConfig?: Maybe<SaveConfigResponse>;
  saveFavorite?: Maybe<SaveFavoriteResponse>;
  /** Saves a new keyword flag or updates an existing one. */
  saveKeywordFlag?: Maybe<SaveKeywordFlagResponse>;
  saveListingCollection: SaveListingCollectionResponse;
  saveMortgageJourneyChecklist?: Maybe<SaveMortgageJourneyChecklistResponse>;
  saveMortgageProfile?: Maybe<SaveMortgageProfileResponse>;
  saveMortgageSimulations?: Maybe<SaveMortgageSimulationsResponse>;
  savePopupPreference?: Maybe<SavePopupPreferenceResponse>;
  savePropertyPreference: SavePropertyPreferenceResponse;
  saveRentalYieldEnquire: SaveRentalYieldEnquireResponse;
  saveSearch?: Maybe<SaveSearchResponse>;
  saveShortlist?: Maybe<SaveShortlistResponse>;
  /** Insert / Update a SmartWebClient Entity */
  saveSmartWebClient?: Maybe<SaveSmartWebClientResponse>;
  saveSpamNumbers?: Maybe<SaveSpamNumbersResponse>;
  saveSpintaxWhitelistAgency?: Maybe<SaveSpintaxWhitelistAgencyResponse>;
  saveSuggestion?: Maybe<SaveSuggestionResponse>;
  saveSuggestionAliases?: Maybe<SaveSuggestionAliasResponse>;
  saveUserAgentLike?: Maybe<SaveUserAgentLikeResponse>;
  saveVenue?: Maybe<SaveVenueResponse>;
  seenListing?: Maybe<SeenListingResponse>;
  sendNps?: Maybe<SendNpsResponse>;
  submitTestimonial?: Maybe<SubmitTestimonialResponse>;
  syncListing?: Maybe<SyncListingResponse>;
  unhideListing?: Maybe<UnhideListingResponse>;
  unlinkAward?: Maybe<UnlinkAgentAwardResponse>;
  updateMortgageByAgent?: Maybe<UpdateMortgageByAgentResponse>;
  updatePrimaryAbsoluteSlotConfig?: Maybe<UpdatePrimaryAbsoluteSlotConfigResponse>;
  updateSavedSearch?: Maybe<UpdateSavedSearchResponse>;
  updateTestimonialsVisibility?: Maybe<UpdateTestimonialsVisibilityResponse>;
  updateUserBankAccount?: Maybe<UpdateUserBankAccountResponse>;
  updateUserDreamhome?: Maybe<UpdateUserDreamhomeResponse>;
  verifyOtp?: Maybe<VerifyOtpResponse>;
};


export type MutationSaveMyHomeValueArgs = {
  request?: InputMaybe<SaveMyHomeValueRequest>;
};


export type MutationAcceptCollectionInvitationArgs = {
  input: AcceptCollectionInvitationInput;
};


export type MutationAddCollectionNoteArgs = {
  input: AddCollectionNoteInput;
};


export type MutationAddMortgageByAgentArgs = {
  request?: InputMaybe<AddMortgageByAgentRequest>;
};


export type MutationAddUserBankAccountArgs = {
  request?: InputMaybe<AddUserBankAccountRequest>;
};


export type MutationAddUserDreamhomeArgs = {
  request?: InputMaybe<AddUserDreamhomeRequest>;
};


export type MutationBulkEnquireArgs = {
  request?: InputMaybe<BulkEnquireRequest>;
};


export type MutationCancelCollectionInvitationArgs = {
  input: CancelCollectionInvitationInput;
};


export type MutationCancelOtpArgs = {
  request?: InputMaybe<CancelOtpRequest>;
};


export type MutationConciergeLeadsRequestArgs = {
  request?: InputMaybe<ConciergeLeadsRequest>;
};


export type MutationCreateEnquirySessionArgs = {
  request?: InputMaybe<CreateEnquirySessionRequest>;
};


export type MutationDeclineCollectionInvitationArgs = {
  input: DeclineCollectionInvitationInput;
};


export type MutationDeleteAwardArgs = {
  request?: InputMaybe<DeleteAwardRequest>;
};


export type MutationDeleteBankArgs = {
  request?: InputMaybe<DeleteBankRequest>;
};


export type MutationDeleteBankLoanProgramArgs = {
  request?: InputMaybe<DeleteBankLoanProgramRequest>;
};


export type MutationDeleteBrandKeywordArgs = {
  request?: InputMaybe<DeleteBrandKeywordRequest>;
};


export type MutationDeleteCollectionNoteArgs = {
  input: DeleteCollectionNoteInput;
};


export type MutationDeleteConfigArgs = {
  request?: InputMaybe<DeleteConfigRequest>;
};


export type MutationDeleteFavoriteArgs = {
  request?: InputMaybe<DeleteFavoriteRequest>;
};


export type MutationDeleteKeywordFlagArgs = {
  request?: InputMaybe<DeleteKeywordFlagRequest>;
};


export type MutationDeleteListingCollectionArgs = {
  input?: InputMaybe<DeleteListingCollectionRequest>;
};


export type MutationDeleteMortgageByAgentArgs = {
  request?: InputMaybe<DeleteMortgageByAgentRequest>;
};


export type MutationDeletePropertyPreferenceArgs = {
  request: DeletePropertyPreferenceRequest;
};


export type MutationDeleteSavedArticlesArgs = {
  request?: InputMaybe<DeleteSavedArticlesRequest>;
};


export type MutationDeleteSavedMortgageSimulationsArgs = {
  request?: InputMaybe<DeleteSavedMortgageSimulationsRequest>;
};


export type MutationDeleteSavedSearchArgs = {
  request?: InputMaybe<DeleteSavedSearchRequest>;
};


export type MutationDeleteShortlistArgs = {
  request?: InputMaybe<DeleteShortlistRequest>;
};


export type MutationDeleteSpamNumbersArgs = {
  request?: InputMaybe<DeleteSpamNumbersRequest>;
};


export type MutationDeleteSpintaxWhitelistAgencyArgs = {
  request?: InputMaybe<DeleteSpintaxWhitelistAgencyRequest>;
};


export type MutationDeleteSuggestionArgs = {
  request?: InputMaybe<DeleteSuggestionRequest>;
};


export type MutationDeleteSuggestionAliasesArgs = {
  input: DeleteSuggestionAliasRequest;
};


export type MutationDeleteUserAgentLikeArgs = {
  request?: InputMaybe<DeleteUserAgentLikeRequest>;
};


export type MutationDeleteUserBankAccountArgs = {
  request?: InputMaybe<DeleteUserBankAccountRequest>;
};


export type MutationDeleteUserDreamhomeArgs = {
  request?: InputMaybe<DeleteUserDreamhomeRequest>;
};


export type MutationDeleteVenueArgs = {
  request?: InputMaybe<DeleteVenueRequest>;
};


export type MutationEnquireArgs = {
  request?: InputMaybe<EnquiryRequest>;
};


export type MutationHideListingArgs = {
  request: HideListingRequest;
};


export type MutationInviteCollectionMemberArgs = {
  input: InviteCollectionMemberInput;
};


export type MutationLeaveCollectionArgs = {
  input: LeaveCollectionInput;
};


export type MutationLikeUserDreamhomeArgs = {
  request?: InputMaybe<LikeUserDreamhomeRequest>;
};


export type MutationLinkAwardArgs = {
  request?: InputMaybe<LinkAwardRequest>;
};


export type MutationListingRecFlaggingArgs = {
  request?: InputMaybe<ListingRecFlaggingRequest>;
};


export type MutationMarkCollectionNotesAsReadArgs = {
  input: MarkCollectionNotesAsReadInput;
};


export type MutationMarkTestimonialAsReadArgs = {
  request?: InputMaybe<MarkTestimonialAsReadRequest>;
};


export type MutationMergePopupPreferenceArgs = {
  request: MergePopupPreferenceRequest;
};


export type MutationMergeSeenListingArgs = {
  request?: InputMaybe<MergeSeenListingRequest>;
};


export type MutationMortgageEnquireArgs = {
  request?: InputMaybe<MortgageEnquireRequest>;
};


export type MutationNndAruokArgs = {
  input: Scalars['String']['input'];
};


export type MutationNotifyEventEnquirySessionArgs = {
  request?: InputMaybe<NotifyEventEnquirySessionRequest>;
};


export type MutationPropertyReportArgs = {
  request?: InputMaybe<PropertyReportRequest>;
};


export type MutationPunishmentEnquiryByPhonenumberArgs = {
  request?: InputMaybe<PunishmentEnquiryByPhonenumberRequest>;
};


export type MutationRemoveCollectionMemberArgs = {
  input: RemoveCollectionMemberInput;
};


export type MutationReorderListingCollectionsArgs = {
  request: ReorderListingCollectionsRequest;
};


export type MutationRepostListingArgs = {
  request?: InputMaybe<RepostListingRequest>;
};


export type MutationRequestOtpArgs = {
  request?: InputMaybe<RequestOtpRequest>;
};


export type MutationRerderListingCollectionItemsArgs = {
  request: ReorderListingCollectionItemsRequest;
};


export type MutationSaveArticlesArgs = {
  request?: InputMaybe<SaveArticlesRequest>;
};


export type MutationSaveAwardArgs = {
  request?: InputMaybe<SaveAwardRequest>;
};


export type MutationSaveBankArgs = {
  request?: InputMaybe<SaveBankRequest>;
};


export type MutationSaveBankLoanProgramArgs = {
  request?: InputMaybe<SaveBankLoanProgramRequest>;
};


export type MutationSaveBrandKeywordArgs = {
  request?: InputMaybe<SaveBrandKeywordRequest>;
};


export type MutationSaveConfigArgs = {
  request?: InputMaybe<SaveConfigRequest>;
};


export type MutationSaveFavoriteArgs = {
  request?: InputMaybe<SaveFavoriteRequest>;
};


export type MutationSaveKeywordFlagArgs = {
  request?: InputMaybe<SaveKeywordFlagRequest>;
};


export type MutationSaveListingCollectionArgs = {
  input: SaveListingCollectionRequest;
};


export type MutationSaveMortgageJourneyChecklistArgs = {
  request?: InputMaybe<SaveMortgageJourneyChecklistRequest>;
};


export type MutationSaveMortgageProfileArgs = {
  request?: InputMaybe<SaveMortgageProfileRequest>;
};


export type MutationSaveMortgageSimulationsArgs = {
  request?: InputMaybe<SaveMortgageSimulationsRequest>;
};


export type MutationSavePopupPreferenceArgs = {
  request: SavePopupPreferenceRequest;
};


export type MutationSavePropertyPreferenceArgs = {
  request: SavePropertyPreferenceRequest;
};


export type MutationSaveRentalYieldEnquireArgs = {
  request: SaveRentalYieldEnquireRequest;
};


export type MutationSaveSearchArgs = {
  request?: InputMaybe<SaveSearchRequest>;
};


export type MutationSaveShortlistArgs = {
  request?: InputMaybe<SaveShortlistRequest>;
};


export type MutationSaveSmartWebClientArgs = {
  input: SaveSmartWebClientRequest;
};


export type MutationSaveSpamNumbersArgs = {
  request?: InputMaybe<SaveSpamNumbersRequest>;
};


export type MutationSaveSpintaxWhitelistAgencyArgs = {
  request?: InputMaybe<SaveSpintaxWhitelistAgencyRequest>;
};


export type MutationSaveSuggestionArgs = {
  request?: InputMaybe<SaveSuggestionRequest>;
};


export type MutationSaveSuggestionAliasesArgs = {
  input: SaveSuggestionAliasRequest;
};


export type MutationSaveUserAgentLikeArgs = {
  request?: InputMaybe<SaveUserAgentLikeRequest>;
};


export type MutationSaveVenueArgs = {
  request?: InputMaybe<SaveVenueRequest>;
};


export type MutationSeenListingArgs = {
  request?: InputMaybe<SeenListingRequest>;
};


export type MutationSendNpsArgs = {
  request?: InputMaybe<SendNpsRequest>;
};


export type MutationSubmitTestimonialArgs = {
  request?: InputMaybe<SubmitTestimonialRequest>;
};


export type MutationSyncListingArgs = {
  request?: InputMaybe<SyncListingRequest>;
};


export type MutationUnhideListingArgs = {
  request: UnhideListingRequest;
};


export type MutationUnlinkAwardArgs = {
  request?: InputMaybe<UnlinkAwardRequest>;
};


export type MutationUpdateMortgageByAgentArgs = {
  request?: InputMaybe<UpdateMortgageByAgentRequest>;
};


export type MutationUpdatePrimaryAbsoluteSlotConfigArgs = {
  request?: InputMaybe<UpdatePrimaryAbsoluteSlotConfigRequest>;
};


export type MutationUpdateSavedSearchArgs = {
  request?: InputMaybe<UpdateSavedSearchRequest>;
};


export type MutationUpdateTestimonialsVisibilityArgs = {
  request?: InputMaybe<UpdateTestimonialsVisibilityRequest>;
};


export type MutationUpdateUserBankAccountArgs = {
  request?: InputMaybe<UpdateUserBankAccountRequest>;
};


export type MutationUpdateUserDreamhomeArgs = {
  request?: InputMaybe<UpdateUserDreamhomeRequest>;
};


export type MutationVerifyOtpArgs = {
  request?: InputMaybe<VerifyOtpRequest>;
};

export type MutationResponse = {
  errorMessage?: Maybe<Scalars['String']['output']>;
  isSuccess: Scalars['Boolean']['output'];
};

export type MyHomeValue = {
  __typename?: 'MyHomeValue';
  buildingSize: Scalars['Int']['output'];
  createdTime: Scalars['Int']['output'];
  landSize: Scalars['Int']['output'];
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
  purchaseYear: Scalars['Float']['output'];
  updatedTime?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
};

export type NearbyPoi = {
  __typename?: 'NearbyPoi';
  distance: FormattedValue;
  duration: FormattedValue;
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  title: Scalars['String']['output'];
  type: PoiType;
  url: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type NestedFilterInput = {
  field: Scalars['String']['input'];
  operator: NestedFilterOperator;
  value: Scalars['String']['input'];
};

export enum NestedFilterOperator {
  Exists = 'EXISTS',
  Range = 'RANGE',
  RangeGte = 'RANGE_GTE',
  RangeLte = 'RANGE_LTE',
  Term = 'TERM',
  Terms = 'TERMS'
}

export enum NetYieldStatus {
  Adequate = 'ADEQUATE',
  Healthy = 'HEALTHY',
  NotInteresting = 'NOT_INTERESTING',
  VeryGood = 'VERY_GOOD',
  VeryUnhealthy = 'VERY_UNHEALTHY'
}

export type NotifyEventEnquirySessionRequest = {
  enquirySessionToken: Scalars['String']['input'];
  event?: InputMaybe<EventEnquirySessionRequest>;
};

export type NotifyEventEnquirySessionResponse = {
  __typename?: 'NotifyEventEnquirySessionResponse';
  data?: Maybe<ExchangeEnquirySessionTokenDataResponse>;
  status: ExchangeEnquirySessionStatus;
};

export type OfficeHour = {
  __typename?: 'OfficeHour';
  closeTime?: Maybe<Scalars['String']['output']>;
  day: Scalars['String']['output'];
  isOpen: Scalars['Boolean']['output'];
  openTime?: Maybe<Scalars['String']['output']>;
};

export type OfficeHourInput = {
  /**
   * Closing time in 24-hour HH:mm format.
   * Required if `isOpen` is true.
   * Must be later than `openTime`.
   */
  closeTime?: InputMaybe<Scalars['String']['input']>;
  /**
   * Day of the week, e.g., 'Monday', 'Tuesday'.
   * Must be unique across the array.
   */
  day: Scalars['String']['input'];
  /** Indicates if the office is open on this day. */
  isOpen: Scalars['Boolean']['input'];
  /**
   * Opening time in 24-hour HH:mm format.
   * Required if `isOpen` is true.
   * Must be earlier than `closeTime`.
   */
  openTime?: InputMaybe<Scalars['String']['input']>;
};

export type Organization = {
  __typename?: 'Organization';
  attributes?: Maybe<OrganizationAttributes>;
  contacts?: Maybe<Array<Maybe<ContactInfo>>>;
  description: Scalars['String']['output'];
  instanceInfo?: Maybe<InstanceInfo>;
  location?: Maybe<Location>;
  medias?: Maybe<Array<Maybe<Media>>>;
  name: Scalars['String']['output'];
  organizationType: Scalars['Int']['output'];
  originId: Scalars['String']['output'];
  parent?: Maybe<OrganizationParent>;
  portalId: Scalars['Int']['output'];
  slug: Scalars['String']['output'];
  status: Scalars['Int']['output'];
  time?: Maybe<Time>;
  url?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};


export type OrganizationMediasArgs = {
  filter?: InputMaybe<MediaFilter>;
};

export type OrganizationAttributes = {
  __typename?: 'OrganizationAttributes';
  NIB?: Maybe<FormattedValue>;
  address?: Maybe<Scalars['String']['output']>;
  licenseNo?: Maybe<FormattedValue>;
};

export type OrganizationParent = {
  __typename?: 'OrganizationParent';
  detail?: Maybe<Organization>;
  name?: Maybe<Scalars['String']['output']>;
  originId?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export type OtherMedia = {
  __typename?: 'OtherMedia';
  media?: Maybe<Array<Media>>;
  source?: Maybe<OtherMediaSource>;
};


export type OtherMediaMediaArgs = {
  filter?: InputMaybe<MediaFilter>;
};

export enum OtherMediaSource {
  Facebook = 'FACEBOOK',
  Google = 'GOOGLE',
  Instagram = 'INSTAGRAM',
  Other = 'OTHER',
  Rumah123 = 'RUMAH123'
}

export type OtpTypeAvailabilityResponse = {
  __typename?: 'OtpTypeAvailabilityResponse';
  sms: Scalars['Boolean']['output'];
  whatsapp: Scalars['Boolean']['output'];
};

export type PoiAttributes = {
  __typename?: 'POIAttributes';
  additionalInfo?: Maybe<Scalars['Map']['output']>;
  latitude?: Maybe<Scalars['Float']['output']>;
  locationUUID: Scalars['String']['output'];
  longitude?: Maybe<Scalars['Float']['output']>;
  query?: Maybe<Scalars['String']['output']>;
  searchRadius?: Maybe<Scalars['Float']['output']>;
  /**
   * Radius for project listings search (PDP).
   * The value is in kilometers.
   * For example, 10 means a 10 km radius.
   */
  searchRadiusPDP?: Maybe<Scalars['Float']['output']>;
  slug: Scalars['String']['output'];
  subType?: Maybe<PoiSubType>;
  type: PoiType;
};

export type PoiAttributesInput = {
  additionalInfo?: InputMaybe<Scalars['Map']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  locationUUID: Scalars['String']['input'];
  longitude?: InputMaybe<Scalars['Float']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  searchRadius?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Radius for project listings search (PDP).
   * The value is in kilometers.
   * For example, 10 means a 10 km radius.
   */
  searchRadiusPDP?: InputMaybe<Scalars['Float']['input']>;
  slug: Scalars['String']['input'];
  subType?: InputMaybe<PoiSubType>;
  type: PoiType;
};

export type PoiFilterInput = {
  /**
   * POI sub-types to filter (e.g., MRT, LRT).
   * If null/empty, includes all subtypes under the poiType
   */
  poiSubTypes?: InputMaybe<Array<PoiSubType>>;
  /** POI type to include (e.g., TRANSPORTATION, EDUCATION, HEALTHCARE). */
  poiTypes: PoiType;
};

export type PoiNearby = {
  __typename?: 'POINearby';
  distance: Scalars['Float']['output'];
  distanceUnit: DistanceUnit;
  name: Scalars['String']['output'];
  poiType: PoiType;
};

export type PoiNearbyInput = {
  /** Distance from the office to the POI */
  distance: Scalars['Float']['input'];
  /** Unit of the distance: METER or KILOMETER */
  distanceUnit: DistanceUnit;
  /** Name of the nearby point of interest */
  name: Scalars['String']['input'];
  /** Type/category of the POI, e.g, 'Mall', 'Hospital', 'School' */
  poiType: PoiType;
};

export type PoiPriceAggregation = {
  __typename?: 'POIPriceAggregation';
  city?: Maybe<Basic>;
  coordinate?: Maybe<LocationMapResult>;
  district?: Maybe<Basic>;
  name: Scalars['String']['output'];
  /**
   * Nearby price insight - resolved via field resolver.
   * Only fetched if requested.
   */
  nearbyPriceInsight?: Maybe<Array<Maybe<MapPriceInsightResponse>>>;
  poiSubType?: Maybe<PoiSubType>;
  poiType?: Maybe<PoiType>;
  province?: Maybe<Basic>;
  url?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

/**
 * POI Sub Type
 * Valid combinations:
 * - TRANSPORTATION: LRT, MRT, STATION, BUS_STOP, TERMINAL, AIRPORT, TOLL_GATE
 * - SCHOOLS: UNIVERSITY, SCHOOL
 */
export enum PoiSubType {
  Airport = 'AIRPORT',
  BusStop = 'BUS_STOP',
  Lrt = 'LRT',
  Mrt = 'MRT',
  School = 'SCHOOL',
  Station = 'STATION',
  Terminal = 'TERMINAL',
  TollGate = 'TOLL_GATE',
  University = 'UNIVERSITY'
}

export enum PoiType {
  /**
   * Near Culinary Area
   *
   * Close to restaurants, cafes, food courts,
   * and lifestyle dining areas that support
   * social and leisure activities.
   *
   * Note:
   * Even if located inside a mall,
   * food-focused places should remain CULINARY.
   */
  Culinary = 'CULINARY',
  /**
   * Near Healthcare Facility
   *
   * Easy access to hospitals, clinics,
   * and major healthcare services.
   */
  Healthcare = 'HEALTHCARE',
  /**
   * Near Office Area
   *
   * Strategic location with easy access to
   * business districts and office buildings,
   * supporting efficient work mobility.
   */
  Offices = 'OFFICES',
  /**
   * Others
   *
   * Supporting facilities around the area
   * that do not fall into the main categories above.
   */
  Others = 'OTHERS',
  /**
   * Near Education Center
   *
   * Close to educational institutions such as schools
   * and universities, supporting family and education needs.
   */
  Schools = 'SCHOOLS',
  /**
   * Near Shopping Area
   *
   * Close to malls, supermarkets, and retail centers
   * that support daily shopping and household needs.
   *
   * Note:
   * Places mainly focused on food and dining
   * should be categorized as CULINARY.
   */
  Shopping = 'SHOPPING',
  /**
   * Near Tourist & Recreation Area
   *
   * Located near parks, public spaces, and leisure
   * or entertainment destinations.
   */
  Tourism = 'TOURISM',
  /**
   * Near Transportation
   *
   * Easy access to public transportation such as MRT, LRT,
   * bus stops, stations, terminals, and other transport
   * infrastructure for daily mobility.
   */
  Transportation = 'TRANSPORTATION',
  /**
   * Near Place of Worship
   *
   * Convenient access to mosques, churches,
   * and other places of worship for daily spiritual activities.
   */
  Worship = 'WORSHIP'
}

export enum PageType {
  /** Indicates if the request is from NPL related page (Non Performing Loan) */
  Npl = 'NPL',
  Nsrp = 'NSRP',
  /** Indicates if the request is from Point of Interest (POI) page */
  Poi = 'POI',
  Srp = 'SRP',
  /** Indicates if the request is from SRP experiment 2 column page */
  Srp_2Column = 'SRP_2_COLUMN'
}

export type PaginationRequest = {
  page: Scalars['Int']['input'];
  pageSize: Scalars['Int']['input'];
  sort?: InputMaybe<Scalars['Map']['input']>;
};

export type PaginationRequestParsed = {
  __typename?: 'PaginationRequestParsed';
  page: Scalars['Int']['output'];
  pageSize: Scalars['Int']['output'];
  sort?: Maybe<Scalars['Map']['output']>;
};

export type PaginationRequestV2 = {
  offset: Scalars['Int']['input'];
  size: Scalars['Int']['input'];
};

export type PaginationRequestV2Parsed = {
  __typename?: 'PaginationRequestV2Parsed';
  offset: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
};

export type PaginationRequestV3 = {
  countTotal?: InputMaybe<Scalars['Boolean']['input']>;
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
  sorts?: InputMaybe<Array<InputMaybe<PaginationSort>>>;
};

export type PaginationResponse = {
  __typename?: 'PaginationResponse';
  page: Scalars['Int']['output'];
  pageCount: Scalars['Int']['output'];
  pageSize: Scalars['Int']['output'];
  totalCount: Scalars['Int']['output'];
};

export type PaginationResponseV2 = {
  __typename?: 'PaginationResponseV2';
  count: Scalars['Int']['output'];
  offset: Scalars['Int']['output'];
  size: Scalars['Int']['output'];
};

export type PaginationResponseV3 = {
  __typename?: 'PaginationResponseV3';
  count?: Maybe<Scalars['Int']['output']>;
};

export type PaginationSort = {
  identifier: Scalars['String']['input'];
  reversed?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ParentPrimaryProject = {
  __typename?: 'ParentPrimaryProject';
  agent?: Maybe<User>;
  medias?: Maybe<Array<Maybe<Media>>>;
  originId: Scalars['String']['output'];
  otherMedia?: Maybe<Array<OtherMedia>>;
  price: Price;
  title: Scalars['String']['output'];
  url: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};


export type ParentPrimaryProjectMediasArgs = {
  filter?: InputMaybe<MediaFilter>;
};

export type PartneringBankHighlight = {
  __typename?: 'PartneringBankHighlight';
  /** Logo URL to be shown in the UI */
  bankLogo: Scalars['String']['output'];
  /** Display name of the bank (e.g. "Bank ABC" or "Bank DEF") */
  bankName: Scalars['String']['output'];
  /** Branding color configuration (used for UI theming) */
  color?: Maybe<BankColor>;
  /** Optional: the Strapi bank ID */
  id?: Maybe<Scalars['String']['output']>;
  /**
   * Monthly installment value for this bank’s KPR offer,
   * formatted for display (e.g., "Rp 3 Jutaan per bulan").
   */
  installment?: Maybe<FormattedValue>;
  /** Indicates whether this is a Syariah (Islamic finance) program */
  isSyariah: Scalars['Boolean']['output'];
  /** Optional program name, e.g., "KPR Fixed 3 Tahun" */
  programName?: Maybe<Scalars['String']['output']>;
};

export type PercentileAggregationRequest = {
  field: EnumAggregationField;
  percentiles?: InputMaybe<Array<Scalars['Float']['input']>>;
};

export type PercentileAggregationResponse = {
  __typename?: 'PercentileAggregationResponse';
  field: EnumAggregationField;
  results?: Maybe<Array<Scalars['Float']['output']>>;
};

export type PhoneInput = {
  countryCode: Scalars['String']['input'];
  number: Scalars['String']['input'];
};

export type PhoneNumberStatus = {
  __typename?: 'PhoneNumberStatus';
  isBlocked: Scalars['Boolean']['output'];
  phoneNumber: Scalars['String']['output'];
};

export type PoiPriceHistogramBucket = {
  __typename?: 'PoiPriceHistogramBucket';
  createdDate: Scalars['Int']['output'];
  key: Scalars['String']['output'];
  mean: FormattedPrice;
  median: FormattedPrice;
  p90: FormattedPrice;
  propertyCount: Scalars['Int']['output'];
};

export type PointOfInterest = {
  __typename?: 'PointOfInterest';
  distance: Scalars['String']['output'];
  name: Scalars['String']['output'];
  poiCategoryName: Scalars['String']['output'];
};

export type PopularVenueResult = {
  __typename?: 'PopularVenueResult';
  city?: Maybe<Basic>;
  district?: Maybe<Basic>;
  kind: SuggestionKind;
  listingCount: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  originId: Scalars['String']['output'];
  province?: Maybe<Basic>;
  subTitle: Scalars['String']['output'];
  url: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type PopupPreference = {
  __typename?: 'PopupPreference';
  originId?: Maybe<Scalars['String']['output']>;
  pageType?: Maybe<Scalars['String']['output']>;
  /**
   * A JSON object containing various preferences for the popup.
   * This will store an array of objects like: [{"key": "POPUP_SUPPRESSED", "value": true}]
   */
  preferences?: Maybe<Array<PreferenceToggle>>;
  uuid: Scalars['String']['output'];
};

export enum PopupPreferenceKey {
  EnquiryPopupSuppressed = 'ENQUIRY_POPUP_SUPPRESSED'
}

export type PostInquiryInfo = {
  districtUuid: Scalars['String']['input'];
  maxPrice: Scalars['Float']['input'];
  minPrice: Scalars['Float']['input'];
  originId: Scalars['String']['input'];
  url: Scalars['String']['input'];
};

export type PostInquiryRecommendationRequest = {
  buildingName?: InputMaybe<Scalars['String']['input']>;
  cityUuid?: InputMaybe<Scalars['String']['input']>;
  districtUuid?: InputMaybe<Scalars['String']['input']>;
  excludedAgentUuid?: InputMaybe<Scalars['String']['input']>;
  excludedOriginIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  isGTS?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isPrimary?: InputMaybe<Scalars['Boolean']['input']>;
  isSubunit?: InputMaybe<Scalars['Boolean']['input']>;
  isUnderNjop?: InputMaybe<Scalars['Boolean']['input']>;
  maxBuildingSize?: InputMaybe<Scalars['Int']['input']>;
  maxLandSize?: InputMaybe<Scalars['Int']['input']>;
  minBuildingSize?: InputMaybe<Scalars['Int']['input']>;
  minLandSize?: InputMaybe<Scalars['Int']['input']>;
  portalId: Scalars['Int']['input'];
  priceRange: PriceRangeRecommendationRequest;
  priceType?: InputMaybe<EnumPriceType>;
  propertyStatus?: InputMaybe<Array<Scalars['Int']['input']>>;
  propertyTypes?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  rentTypes?: InputMaybe<Array<InputMaybe<EnumRentType>>>;
  size: Scalars['Int']['input'];
  sort?: InputMaybe<PostInquirySort>;
};

export enum PostInquirySort {
  /**
   * For PDP or UDP, sorting is based on the priority score set by admin (V3),
   * where a higher value means higher priority.
   * For Secondary Listings, sorting follows the same logic as the RECOMMENDATION sort.
   * PRD: https://99dotco.atlassian.net/wiki/x/SIBt_g
   */
  ByPriorityScore = 'BY_PRIORITY_SCORE',
  /** Rules: https://docs.google.com/spreadsheets/d/1m8Z7vlLKJZKT4CcIn8KfQiFQetzoeNSCSIXHLe8EIt0/edit?usp=sharing */
  Recommendation = 'RECOMMENDATION'
}

/**
 * Prayer schedule for a single calendar day.
 *
 * This type only contains raw prayer times.
 * No time-based logic is applied by backend.
 */
export type PrayerDailySchedule = {
  __typename?: 'PrayerDailySchedule';
  /**
   * Date in RFC 3339 full-date format.
   *
   * Format: YYYY-MM-DD
   * Example: "2025-11-19"
   */
  date: Scalars['String']['output'];
  /**
   * Day of week label derived by backend.
   * Frontend should use this value directly.
   */
  label: DayOfWeek;
  /**
   * Prayer times for the day.
   *
   * IMPORTANT:
   * - Prayers are ordered chronologically.
   * - Frontend must not reorder this list.
   */
  prayers: Array<PrayerTime>;
};

/**
 * Standard prayer name enum.
 *
 * These values represent the five obligatory daily prayers.
 * Frontend should use this enum for labels, icons, and ordering.
 */
export enum PrayerName {
  Asr = 'ASR',
  Dhuhr = 'DHUHR',
  Fajr = 'FAJR',
  Isha = 'ISHA',
  Maghrib = 'MAGHRIB'
}

/**
 * Prayer schedule section for a specific location.
 *
 * IMPORTANT NOTES:
 * - This section is time-agnostic.
 * - Backend does NOT calculate next prayer.
 * - Backend does NOT mark passed or upcoming prayers.
 * - Frontend must use user's local time to determine prayer state.
 */
export type PrayerScheduleSection = {
  __typename?: 'PrayerScheduleSection';
  /**
   * Daily prayer schedules.
   *
   * IMPORTANT:
   * - The first item is always TODAY.
   * - Subsequent items are upcoming days.
   */
  daily: Array<PrayerDailySchedule>;
  /** Data source information (e.g. Kemenag Bimas Islam). */
  source: ContentSource;
};

/**
 * Single prayer time entry.
 *
 * Frontend should determine whether the prayer
 * is passed or upcoming using user's local time.
 */
export type PrayerTime = {
  __typename?: 'PrayerTime';
  /** Prayer name enum. */
  name: PrayerName;
  /**
   * Prayer time in HH:mm format (24-hour).
   *
   * Example:
   * - "04:38"
   * - "12:05"
   */
  time: Scalars['String']['output'];
};

export type PreferenceToggle = {
  __typename?: 'PreferenceToggle';
  key: PopupPreferenceKey;
  value: Scalars['Boolean']['output'];
};

export type PreferenceToggleRequest = {
  key: PopupPreferenceKey;
  value: Scalars['Boolean']['input'];
};

export type PreferredCurrency = {
  __typename?: 'PreferredCurrency';
  baseCurrency: Scalars['String']['output'];
  effectiveDate: Scalars['String']['output'];
  targetCurrency: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

export type Price = {
  __typename?: 'Price';
  currencyType: Scalars['Int']['output'];
  display: Scalars['String']['output'];
  displayOfferPerMeter?: Maybe<Scalars['String']['output']>;
  isBestDeal?: Maybe<Scalars['Boolean']['output']>;
  marketValuation?: Maybe<MarketValuation>;
  maxValue?: Maybe<Scalars['Float']['output']>;
  minValue?: Maybe<Scalars['Float']['output']>;
  offer: Scalars['Float']['output'];
  offerLandPerMeter?: Maybe<Scalars['Float']['output']>;
  offerPerMeter?: Maybe<Scalars['Float']['output']>;
  subDisplay?: Maybe<Scalars['String']['output']>;
  totalDisplay?: Maybe<Scalars['String']['output']>;
  unitType: Scalars['Int']['output'];
};

export enum PriceCategoryEnum {
  BelowBudget = 'BELOW_BUDGET',
  OnBudget = 'ON_BUDGET',
  OverBudget = 'OVER_BUDGET'
}

export type PriceDropAttributes = {
  __typename?: 'PriceDropAttributes';
  amountPrice?: Maybe<Scalars['Float']['output']>;
  oldPrice?: Maybe<Scalars['Float']['output']>;
  percentage?: Maybe<FormattedValue>;
  shortText?: Maybe<Scalars['String']['output']>;
};

export type PriceHistogramBucketRequest = {
  from: Scalars['Float']['input'];
  key: Scalars['String']['input'];
  to: Scalars['Float']['input'];
};

export type PriceHistogramBucketResponse = {
  __typename?: 'PriceHistogramBucketResponse';
  count: Scalars['Int']['output'];
  from: Scalars['Float']['output'];
  key: Scalars['String']['output'];
  to: Scalars['Float']['output'];
};

export type PriceInput = {
  maxValue?: InputMaybe<Scalars['Float']['input']>;
  minValue?: InputMaybe<Scalars['Float']['input']>;
};

export type PriceInsightBucketOutput = {
  __typename?: 'PriceInsightBucketOutput';
  /** Number of listings in this range */
  count: Scalars['Int']['output'];
  /** Range label for display */
  label: Scalars['String']['output'];
  /** Max price in this range */
  max?: Maybe<Scalars['Float']['output']>;
  /** Min price in this range */
  min?: Maybe<Scalars['Float']['output']>;
  /** Price category relative to budget (null if no budget) */
  priceCategory?: Maybe<PriceCategoryEnum>;
};

export type PriceListing = {
  __typename?: 'PriceListing';
  rent?: Maybe<BasicPrice>;
  sale?: Maybe<BasicPrice>;
};

export type PriceMini = {
  __typename?: 'PriceMini';
  currencyType: Scalars['Int']['output'];
  display: Scalars['String']['output'];
  offer: Scalars['Float']['output'];
};

export type PriceRangeRecommendationRequest = {
  from: Scalars['Float']['input'];
  to: Scalars['Float']['input'];
};

export type PriceRangeRequest = {
  from: Scalars['Float']['input'];
  key: Scalars['String']['input'];
  to: Scalars['Float']['input'];
};

export type PriceRangeResponse = {
  __typename?: 'PriceRangeResponse';
  count: Scalars['Int']['output'];
  from: Scalars['Float']['output'];
  key: Scalars['String']['output'];
  text: Scalars['String']['output'];
  to: Scalars['Float']['output'];
  url: Scalars['String']['output'];
};

export type PriceRecommendationRequest = {
  locationType: EnumLocationType;
  locationUuid: Scalars['String']['input'];
  priceRange: Array<PriceRangeRequest>;
};

export type PriceRecommendationResponse = {
  __typename?: 'PriceRecommendationResponse';
  location: Location;
  values: Array<PriceRangeResponse>;
};

export type PrimaryProject = {
  __typename?: 'PrimaryProject';
  articles?: Maybe<Array<Maybe<Article>>>;
  bankCampaignCTA?: Maybe<BankCampaignCta>;
  campaignEndDate?: Maybe<Scalars['String']['output']>;
  campaignStartDate?: Maybe<Scalars['String']['output']>;
  clusterName?: Maybe<Scalars['String']['output']>;
  developerName?: Maybe<Scalars['String']['output']>;
  formattedPromotion?: Maybe<Array<Maybe<FormattedPromotion>>>;
  isPrimary?: Maybe<Scalars['Boolean']['output']>;
  isShowAdvertisedInstallmentPerMonth: Scalars['Boolean']['output'];
  isShowCompletedDevelopmentTime: Scalars['Boolean']['output'];
  isShowCompletedYearOnly?: Maybe<Scalars['Boolean']['output']>;
  isShowVATExemptLabel?: Maybe<Scalars['Boolean']['output']>;
  keyPoints?: Maybe<Array<Maybe<KeyPoint>>>;
  marketingGalleryAddress?: Maybe<Scalars['String']['output']>;
  nearbyPois?: Maybe<Array<NearbyPoi>>;
  originId?: Maybe<Scalars['String']['output']>;
  parent?: Maybe<ParentPrimaryProject>;
  pointsOfInterest?: Maybe<Array<Maybe<PointOfInterest>>>;
  portalId?: Maybe<Scalars['Int']['output']>;
  projectPropertyTypes?: Maybe<Array<Maybe<FormattedValue>>>;
  projectType?: Maybe<Scalars['Int']['output']>;
  promotion?: Maybe<Scalars['String']['output']>;
  promotionEndDate?: Maybe<Scalars['String']['output']>;
  promotionStartDate?: Maybe<Scalars['String']['output']>;
  shortPromotion?: Maybe<Scalars['String']['output']>;
  subUnits?: Maybe<Array<Maybe<SubUnit>>>;
  testimonial?: Maybe<Array<Maybe<TestimonialProject>>>;
  uniqueFeatures?: Maybe<Array<Maybe<UniqueFeature>>>;
  units?: Maybe<Array<Maybe<Property>>>;
};

/**
 * Filter for private testimonials.
 * Can only be used if the client sends an Authorization token in the request header.
 */
export type PrivateTestimonialFilter = {
  /**
   * Read status of the testimonial:
   * - `true`: The testimonial has been read.
   * - `false`: The testimonial has not been read.
   * - `null` or omitted: No filter applied, meaning all read statuses will be included (both read and unread testimonials).
   */
  isRead?: InputMaybe<Scalars['Boolean']['input']>;
  /**
   * Visibility status of the testimonial:
   * - `true`: The testimonial is marked as visible.
   * - `false`: The testimonial is hidden.
   * - `null` or omitted: No filter applied, meaning all visibility statuses will be included (both visible and hidden testimonials).
   */
  isVisible?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Simulation result for a specific bank loan program. */
export type ProgramSimulationResult = {
  __typename?: 'ProgramSimulationResult';
  /** Affordability insight (only if monthlyIncome provided in request) */
  affordability?: Maybe<MortgageAffordability>;
  /** Monthly installment amount */
  monthlyInstallment: MortgageFormattedValue;
  /** Total interest over loan lifetime */
  totalInterest: MortgageFormattedValue;
  /** Total payment amount */
  totalPayment: MortgageFormattedValue;
};

export enum ProgramType {
  KprFixed = 'KPR_FIXED',
  KprMultiguna = 'KPR_MULTIGUNA',
  KprTakeOver = 'KPR_TAKE_OVER',
  KprTiered = 'KPR_TIERED'
}

export type ProjectSearchRequest = {
  agents?: InputMaybe<Scalars['String']['input']>;
  cardTypes: EnumCardType;
  certificate?: InputMaybe<Array<InputMaybe<EnumCertificate>>>;
  cityUuid?: InputMaybe<Scalars['String']['input']>;
  districtUuid?: InputMaybe<Scalars['String']['input']>;
  excludedOriginIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  facilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  facing?: InputMaybe<Array<EnumFacing>>;
  furnish?: InputMaybe<Array<FurnishType>>;
  inHouseFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  isCombineSearch?: InputMaybe<Scalars['Boolean']['input']>;
  isFastSelling?: InputMaybe<Scalars['Boolean']['input']>;
  isHaveBrochure?: InputMaybe<Scalars['Boolean']['input']>;
  isHavePromo?: InputMaybe<Scalars['Boolean']['input']>;
  isHighlighted?: InputMaybe<Scalars['Boolean']['input']>;
  isLgp?: InputMaybe<Scalars['Boolean']['input']>;
  isPasti?: InputMaybe<Scalars['Boolean']['input']>;
  isPriceDrop?: InputMaybe<Scalars['Boolean']['input']>;
  isPricePerMeter?: InputMaybe<Scalars['Boolean']['input']>;
  isVerified?: InputMaybe<Scalars['Boolean']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  locations?: InputMaybe<Array<Scalars['String']['input']>>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
  maxBathrooms: Scalars['Int']['input'];
  maxBedrooms: Scalars['Int']['input'];
  maxBuildingSize: Scalars['Int']['input'];
  maxLandSize: Scalars['Int']['input'];
  maxMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  maxMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  maxPrice: Scalars['Float']['input'];
  minBathrooms: Scalars['Int']['input'];
  minBedrooms: Scalars['Int']['input'];
  minBuildingSize: Scalars['Int']['input'];
  minLandSize: Scalars['Int']['input'];
  minMaidBathrooms?: InputMaybe<Scalars['Int']['input']>;
  minMaidBedrooms?: InputMaybe<Scalars['Int']['input']>;
  minPrice: Scalars['Float']['input'];
  nearbyTo?: InputMaybe<EnumNearbyTo>;
  portalIds: Scalars['Int']['input'];
  prefixQuery?: InputMaybe<Array<Scalars['String']['input']>>;
  priceTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  provinceUuid?: InputMaybe<Scalars['String']['input']>;
  queries?: InputMaybe<Array<Scalars['String']['input']>>;
  query: Scalars['String']['input'];
  rentTypes?: InputMaybe<Array<InputMaybe<EnumRentType>>>;
  residentialFacilities?: InputMaybe<Array<InputMaybe<EnumFacilities>>>;
  size?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<ProjectTypeSearchSort>;
  sourceUniqueId?: InputMaybe<Scalars['String']['input']>;
  subChannel: EnumSubChannel;
  title?: InputMaybe<Scalars['String']['input']>;
  transactedIncluded: Scalars['Boolean']['input'];
  typeSeenListing?: InputMaybe<EnumSearchSeenType>;
  uniqueId?: InputMaybe<Scalars['String']['input']>;
  withEnquiryListing?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ProjectSearchResponse = {
  __typename?: 'ProjectSearchResponse';
  properties?: Maybe<Array<Maybe<Property>>>;
};

export enum ProjectTypeSearchSort {
  /**
   * Sorting based on the priority score set by admin (V3) for projects (PDP or UDP ONLY),
   * where a higher value means higher priority.
   * This sorting DOES NOT APPLY to Secondary Listings.
   * PRD: https://99dotco.atlassian.net/wiki/x/SIBt_g
   */
  ByPriorityScore = 'BY_PRIORITY_SCORE',
  /**
   * Sorting based on the priority score for ABSOLUTE SLOT set by admin (V3) for projects (PDP or UDP ONLY),
   * where a higher value means higher priority.
   * This sorting DOES NOT APPLY to Secondary Listings.
   * PRD: https://99dotco.atlassian.net/wiki/x/CQBGAwE
   */
  ByPriorityScoreAbsoluteSlot = 'BY_PRIORITY_SCORE_ABSOLUTE_SLOT',
  /**
   * Sorting for PDP and LDP listings that qualify as HOT DEALS (special offers),
   * including properties with flags like 'ASET BANK', DP 0%, free fees, price drop, promo, or price below NJOP.
   *
   * The sorting prioritizes location proximity in the following order:
   * 1. Same district
   * 2. Same city
   * 3. Same province
   * Tech Doc: https://99dotco.atlassian.net/wiki/x/w4F4DQE
   */
  HotDeals = 'HOT_DEALS',
  Paid = 'PAID',
  PaiDv2 = 'PAIDv2',
  Recommendation = 'RECOMMENDATION'
}

export type Property = {
  __typename?: 'Property';
  additionalAddress: Scalars['String']['output'];
  additionalAddress2: Scalars['String']['output'];
  /**
   * This field is used to summarize the property's attributes in a simple way.
   * But not every attribute is included in this field.
   * Some of them are grouped together per category.
   */
  additionalFlags?: Maybe<Array<Flag>>;
  /**
   * Represents the additional rent types of a listing
   *
   * This field is only available for listings that are type is apartment and rented
   */
  additionalRentTypes?: Maybe<Array<AdditionalRentType>>;
  agent?: Maybe<User>;
  attributes?: Maybe<PropertyAttributes>;
  /**
   * Represents the auction information of a listing
   *
   * This field is only available for listings that are auctioned by bank right now
   */
  auction?: Maybe<AuctionInfo>;
  coBroke?: Maybe<CoBrokeAttributes>;
  /** Represents the social media posts that linked to the listing */
  connectedSocialMediaPosts?: Maybe<Array<ConnectedSocialMediaPost>>;
  description: Scalars['String']['output'];
  formattedPromotion?: Maybe<Array<Maybe<FormattedPromotion>>>;
  fullAddress: Scalars['String']['output'];
  gtsLabel?: Maybe<Scalars['String']['output']>;
  /**
   * A boolean flag indicating whether the current user has already
   * made an inquiry about this specific property.
   */
  hasEnquired?: Maybe<Scalars['Boolean']['output']>;
  /**
   * Represents the hidden date of a listing
   * This field is only available for listings that are hidden by the current logged-in user.
   */
  hiddenDate?: Maybe<Scalars['String']['output']>;
  /**
   * Previously deprecated field, now reintroduced for PDP and UDP usage.
   *
   * - **LDP** → Use `installments` instead (PRD: https://99dotco.atlassian.net/wiki/spaces/SPIC30/pages/4272062509)
   * - **PDP & UDP** → Use this field for displaying a single representative installment value (PRD: https://99dotco.atlassian.net/wiki/spaces/SPIC30/pages/4588634225)
   *
   * The installment value is determined as follows:
   * 1. Retrieved from Admin V3 if manually inputted.
   * 2. Otherwise, automatically calculated by backend logic.
   */
  installment?: Maybe<FormattedValue>;
  /**
   * A list of up to 2 suggested installment options for this property,
   * selected based on predefined business rules around loan tenors.
   * PRD: https://99dotco.atlassian.net/wiki/spaces/SPIC30/pages/4272062509
   */
  installments?: Maybe<Array<Maybe<InstallmentValue>>>;
  instanceInfo?: Maybe<InstanceInfo>;
  /** Represents the total number of user interactions with this property */
  interestedNumber?: Maybe<SimpleFormattedValue>;
  isDeprioritize?: Maybe<Scalars['Boolean']['output']>;
  /** Indicates whether the current logged-in user has hidden this property. */
  isHiddenByUser?: Maybe<Scalars['Boolean']['output']>;
  isPriceDrop?: Maybe<Scalars['Boolean']['output']>;
  isReported?: Maybe<Scalars['Boolean']['output']>;
  /**
   * Toggle to show remaining units
   * If false or null, the `remainingUnit` value is ignored.
   */
  isShowRemainingUnit?: Maybe<Scalars['Boolean']['output']>;
  listingType?: Maybe<EnumListingType>;
  location: Location;
  locationPin?: Maybe<LocationPin>;
  medias?: Maybe<Array<Maybe<Media>>>;
  /**
   * A list of nearby points of interest enriched from our POI dataset.
   * Includes metadata such as distance and travel time from the property.
   */
  nearbyPois: Array<NearbyPoi>;
  originId?: Maybe<FormattedValue>;
  otherMedia?: Maybe<Array<OtherMedia>>;
  overview: Array<Scalars['String']['output']>;
  /** List of partner banks displayed */
  partneringBanks?: Maybe<Array<Maybe<PartneringBankHighlight>>>;
  portalId: Scalars['Int']['output'];
  price: Price;
  priceDrop?: Maybe<PriceDropAttributes>;
  priceType: FormattedValue;
  primaryProject?: Maybe<PrimaryProject>;
  projectOriginId?: Maybe<Scalars['String']['output']>;
  promotion?: Maybe<Scalars['String']['output']>;
  promotionEndDate?: Maybe<Scalars['String']['output']>;
  promotionStartDate?: Maybe<Scalars['String']['output']>;
  /** Represents the property partner of a listing */
  propertyPartner?: Maybe<Property>;
  propertyType: FormattedValue;
  /**
   * Remaining unit count
   * If `isShowRemainingUnit = true` and this field is null,
   * FE should display "Hampir habis terjual".
   * If value is provided, FE should display "Only {n} units left".
   */
  remainingUnit?: Maybe<Scalars['Int']['output']>;
  /**
   * represents the rent availability status of a listing
   * PRD: https://99dotco.atlassian.net/browse/ABRA-4337
   * This field is only available for listings that are type is apartment and rented
   */
  rentAvailabilityStatus?: Maybe<RentAvailabilityStatus>;
  rentPrices?: Maybe<Array<RentPrice>>;
  rentType: Scalars['Int']['output'];
  repost?: Maybe<Repost>;
  shortDescription: Scalars['String']['output'];
  /** A slug used as part of the new LDP URL structure. */
  slug: Scalars['String']['output'];
  specialFlag?: Maybe<SpecialFlag>;
  subscriptionTierId: Scalars['Int']['output'];
  subscriptionTypeId: Scalars['Int']['output'];
  subtitle: Scalars['String']['output'];
  time: Time;
  title: Scalars['String']['output'];
  /**
   * The total number of times this property has been viewed by a user.
   * This is a simple counter that increments with each unique view.
   */
  totalSeenCount?: Maybe<Scalars['Int']['output']>;
  /**
   * Represents the unregister project of a listing
   *
   * This field is only available for secondary listings and will be filled if the "Project Lainnya" field is completed during the creation process.
   */
  unregisterProject?: Maybe<UnregisterProject>;
  url?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
  visitedDate?: Maybe<Scalars['Int']['output']>;
};


export type PropertyMediasArgs = {
  filter?: InputMaybe<MediaFilter>;
};

export type PropertyAttributes = {
  __typename?: 'PropertyAttributes';
  advertisedInstallmentPerMonth?: Maybe<FormattedValue>;
  airConDesc?: Maybe<FormattedValue>;
  amenity?: Maybe<FormattedValue>;
  appoint?: Maybe<FormattedValue>;
  askingPSF?: Maybe<FormattedValue>;
  askingPrice?: Maybe<FormattedValue>;
  attachbath?: Maybe<FormattedValue>;
  avail?: Maybe<FormattedValue>;
  bathroomType?: Maybe<FormattedValue>;
  bathrooms?: Maybe<FormattedValue>;
  bathroomsMax?: Maybe<FormattedValue>;
  bathroomsMin?: Maybe<FormattedValue>;
  bedType?: Maybe<FormattedValue>;
  bedrooms?: Maybe<FormattedValue>;
  bedroomsMax?: Maybe<FormattedValue>;
  bedroomsMin?: Maybe<FormattedValue>;
  block?: Maybe<FormattedValue>;
  buildingAge?: Maybe<FormattedValue>;
  buildingLength?: Maybe<FormattedValue>;
  buildingMaterials?: Maybe<FormattedValue>;
  buildingName?: Maybe<FormattedValue>;
  buildingOrientation?: Maybe<FormattedValue>;
  buildingSize?: Maybe<FormattedValue>;
  buildingSizeMax?: Maybe<FormattedValue>;
  buildingSizeMin?: Maybe<FormattedValue>;
  buildingSizeUnit?: Maybe<FormattedValue>;
  buildingWidth?: Maybe<FormattedValue>;
  buildingYear?: Maybe<FormattedValue>;
  carParkType?: Maybe<FormattedValue>;
  carports?: Maybe<FormattedValue>;
  certification?: Maybe<FormattedValue>;
  code?: Maybe<FormattedValue>;
  completionDate?: Maybe<FormattedValue>;
  conditions?: Maybe<FormattedValue>;
  country?: Maybe<FormattedValue>;
  dinningRoom?: Maybe<FormattedValue>;
  districtCode?: Maybe<FormattedValue>;
  districtName?: Maybe<FormattedValue>;
  electricity?: Maybe<FormattedValue>;
  electricityUnit?: Maybe<FormattedValue>;
  employeeCapacity?: Maybe<FormattedValue>;
  estate?: Maybe<FormattedValue>;
  expire?: Maybe<FormattedValue>;
  facilities?: Maybe<FormattedValue>;
  facing?: Maybe<FormattedValue>;
  family?: Maybe<FormattedValue>;
  feeIncludes?: Maybe<FormattedValue>;
  fixtures?: Maybe<FormattedValue>;
  fixtures2?: Maybe<FormattedValue>;
  floorMaterials?: Maybe<FormattedValue>;
  floors?: Maybe<FormattedValue>;
  furnishing?: Maybe<FormattedValue>;
  garages?: Maybe<FormattedValue>;
  guests?: Maybe<FormattedValue>;
  hasAmdal?: Maybe<FormattedValue>;
  hasAtticRoom?: Maybe<FormattedValue>;
  hasBreakfast?: Maybe<FormattedValue>;
  hasIndustrialPermits?: Maybe<FormattedValue>;
  hasMezanin?: Maybe<FormattedValue>;
  hasSharedPromoFromProject?: Maybe<FormattedValue>;
  hasSlf?: Maybe<FormattedValue>;
  homeAppliance?: Maybe<FormattedValue>;
  hotelFacilitiesGeneral?: Maybe<FormattedValue>;
  hotelFacilitiesNearby?: Maybe<FormattedValue>;
  hotelFacilitiesRoom?: Maybe<FormattedValue>;
  imb?: Maybe<FormattedValue>;
  inHouseFacilities?: Maybe<FormattedValue>;
  isAssetBank?: Maybe<FormattedValue>;
  isFastSelling?: Maybe<FormattedValue>;
  isHaveBuildingPermit?: Maybe<FormattedValue>;
  isHook?: Maybe<FormattedValue>;
  isInternetAffordable?: Maybe<FormattedValue>;
  isNegotiable?: Maybe<FormattedValue>;
  isPremium?: Maybe<FormattedValue>;
  isReadyToOccupy?: Maybe<FormattedValue>;
  isRent?: Maybe<FormattedValue>;
  isSale?: Maybe<FormattedValue>;
  isShowNearbyPoi?: Maybe<FormattedValue>;
  /**
   * Toggle to show remaining units.
   * If false or null, the `remainingUnit` value is ignored.
   * Example:
   * value: "Ya"
   * formattedValue: "Ya"
   */
  isShowRemainingUnit?: Maybe<FormattedValue>;
  isStudioType?: Maybe<FormattedValue>;
  isSubsidy?: Maybe<FormattedValue>;
  isUserAllowSearchMap?: Maybe<FormattedValue>;
  kitchen?: Maybe<FormattedValue>;
  kostFacilitiesGeneral?: Maybe<FormattedValue>;
  kostFacilitiesRoom?: Maybe<FormattedValue>;
  landLength?: Maybe<FormattedValue>;
  landSize?: Maybe<FormattedValue>;
  landSizeMax?: Maybe<FormattedValue>;
  landSizeMin?: Maybe<FormattedValue>;
  landSizePSF?: Maybe<FormattedValue>;
  landWidth?: Maybe<FormattedValue>;
  lang?: Maybe<FormattedValue>;
  layDesc?: Maybe<FormattedValue>;
  level?: Maybe<FormattedValue>;
  linkedVenueUuid?: Maybe<FormattedValue>;
  listingPhoto?: Maybe<FormattedValue>;
  maidBathRoomsMin?: Maybe<FormattedValue>;
  maidBathrooms?: Maybe<FormattedValue>;
  maidBathroomsMax?: Maybe<FormattedValue>;
  maidBedroomMin?: Maybe<FormattedValue>;
  maidBedrooms?: Maybe<FormattedValue>;
  maidBedroomsMax?: Maybe<FormattedValue>;
  maintain?: Maybe<FormattedValue>;
  maintenanceFee?: Maybe<FormattedValue>;
  occupancyType?: Maybe<FormattedValue>;
  occupants?: Maybe<FormattedValue>;
  panolehURL?: Maybe<FormattedValue>;
  paymentMethod?: Maybe<FormattedValue>;
  phoneLines?: Maybe<FormattedValue>;
  phoneOff?: Maybe<FormattedValue>;
  postalCode?: Maybe<FormattedValue>;
  postedDate?: Maybe<FormattedValue>;
  priorityScore?: Maybe<FormattedValue>;
  priorityScoreRec?: Maybe<FormattedValue>;
  priorityScoreRecEvergreen?: Maybe<FormattedValue>;
  priorityScoreRecPostInquiry?: Maybe<FormattedValue>;
  projectOriginId?: Maybe<FormattedValue>;
  propertyConceptAndStyle?: Maybe<FormattedValue>;
  propertyGroupTypeCode?: Maybe<FormattedValue>;
  propertyGroupTypeDesc?: Maybe<FormattedValue>;
  propertyLocation?: Maybe<FormattedValue>;
  propertyTypeCode?: Maybe<FormattedValue>;
  propertyTypeDesc?: Maybe<FormattedValue>;
  regulations?: Maybe<FormattedValue>;
  /**
   * Remaining unit count.
   * If `isShowRemainingUnit = true` and this field is null,
   * BE will set formattedValue = "Hampir habis terjual".
   * If value is provided, BE will set formattedValue = "Only {n} units left".
   * Example with count:
   * value: "3"
   * formattedValue: "Only 3 units left"
   * Example without count:
   * value: ""
   * formattedValue: "Hampir habis terjual"
   */
  remainingUnit?: Maybe<FormattedValue>;
  remarks?: Maybe<FormattedValue>;
  renovationYear?: Maybe<FormattedValue>;
  rentalPSF?: Maybe<FormattedValue>;
  rentalPrice?: Maybe<FormattedValue>;
  residentialFacilities?: Maybe<FormattedValue>;
  roadWidth?: Maybe<FormattedValue>;
  roomAllocation?: Maybe<FormattedValue>;
  roomAvailability?: Maybe<FormattedValue>;
  roomFacilities?: Maybe<FormattedValue>;
  roomSize?: Maybe<FormattedValue>;
  roomType?: Maybe<FormattedValue>;
  scenery?: Maybe<FormattedValue>;
  showIndent?: Maybe<FormattedValue>;
  showOnlyYearFinished?: Maybe<FormattedValue>;
  sittingRoom?: Maybe<FormattedValue>;
  sizeMeasureCode?: Maybe<FormattedValue>;
  sizeUnit?: Maybe<FormattedValue>;
  source?: Maybe<FormattedValue>;
  sportFacilities?: Maybe<FormattedValue>;
  status?: Maybe<FormattedValue>;
  storey?: Maybe<FormattedValue>;
  street?: Maybe<FormattedValue>;
  superleadProjectId?: Maybe<FormattedValue>;
  temporaryOccupationPermit?: Maybe<FormattedValue>;
  tenureDesc?: Maybe<FormattedValue>;
  tenureID?: Maybe<FormattedValue>;
  totalUnits?: Maybe<FormattedValue>;
  towerName?: Maybe<FormattedValue>;
  uniqueSellingPoints?: Maybe<FormattedValue>;
  unit?: Maybe<FormattedValue>;
  unitSrpTitle?: Maybe<FormattedValue>;
  utilities?: Maybe<FormattedValue>;
  view?: Maybe<FormattedValue>;
  views?: Maybe<FormattedValue>;
  villaFacilitiesGeneral?: Maybe<FormattedValue>;
  villaFacilitiesRoom?: Maybe<FormattedValue>;
  waterSource?: Maybe<FormattedValue>;
  youtubeID?: Maybe<FormattedValue>;
};

export type PropertyCount = {
  __typename?: 'PropertyCount';
  counts?: Maybe<Array<PropertyCountDetails>>;
  propertyType: FormattedValue;
};

export type PropertyCountDetails = {
  __typename?: 'PropertyCountDetails';
  count: Scalars['Int']['output'];
  priceType: FormattedValue;
};

export type PropertyCountLocation = {
  __typename?: 'PropertyCountLocation';
  count?: Maybe<Scalars['Int']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  latitude?: Maybe<Scalars['Float']['output']>;
  locationType?: Maybe<Scalars['Int']['output']>;
  longitude?: Maybe<Scalars['Float']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export type PropertyDetail = {
  __typename?: 'PropertyDetail';
  detail?: Maybe<Property>;
  originID?: Maybe<Scalars['String']['output']>;
};

export type PropertyFiltersRequest = {
  locations?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  maxPrice?: InputMaybe<Scalars['Float']['input']>;
  minPrice?: InputMaybe<Scalars['Float']['input']>;
  priceTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  size: Scalars['Int']['input'];
  sort: PropertySort;
};

export type PropertyLocationPin = {
  __typename?: 'PropertyLocationPin';
  locationPin?: Maybe<LocationPin>;
  origin_id?: Maybe<FormattedValue>;
  price?: Maybe<Price>;
};

export type PropertyPreference = {
  __typename?: 'PropertyPreference';
  createdTime: Scalars['Int']['output'];
  maxPrice?: Maybe<FormattedPrice>;
  minPrice?: Maybe<FormattedPrice>;
  priceType: EnumPriceType;
  propertyTypes?: Maybe<Array<Scalars['Int']['output']>>;
  suggestionDetail?: Maybe<SuggestionResult>;
  suggestionUuid?: Maybe<Scalars['String']['output']>;
  updatedTime?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
};

export enum PropertyPreferenceSource {
  SearchFilters = 'SEARCH_FILTERS',
  Unknown = 'UNKNOWN',
  UserProfile = 'USER_PROFILE'
}

export type PropertyReportRequest = {
  name: Scalars['String']['input'];
  notes?: InputMaybe<Scalars['String']['input']>;
  phoneNumber: Scalars['String']['input'];
  propertyUuid: Scalars['String']['input'];
  reasons?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type PropertyReportResponse = {
  __typename?: 'PropertyReportResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export enum PropertySearchSort {
  AmountPriceDropDesc = 'AMOUNT_PRICE_DROP_DESC',
  BedroomDesc = 'BEDROOM_DESC',
  BuildingSizeAsc = 'BUILDING_SIZE_ASC',
  BuildingSizeDesc = 'BUILDING_SIZE_DESC',
  Default = 'DEFAULT',
  LandSizeDesc = 'LAND_SIZE_DESC',
  Newest = 'NEWEST',
  NewestActive = 'NEWEST_ACTIVE',
  NewestSoldRented = 'NEWEST_SOLD_RENTED',
  NewPriceDrop = 'NEW_PRICE_DROP',
  Oldest = 'OLDEST',
  OldestSoldRented = 'OLDEST_SOLD_RENTED',
  PercentPriceDropDesc = 'PERCENT_PRICE_DROP_DESC',
  PercentPriceDropRecommendation = 'PERCENT_PRICE_DROP_RECOMMENDATION',
  PriceAsc = 'PRICE_ASC',
  PriceDesc = 'PRICE_DESC',
  PriceDifference = 'PRICE_DIFFERENCE',
  ProjectTypePriorityHighestPrice = 'PROJECT_TYPE_PRIORITY_HIGHEST_PRICE',
  ProjectTypePriorityLowestPrice = 'PROJECT_TYPE_PRIORITY_LOWEST_PRICE',
  PropertyType = 'PROPERTY_TYPE',
  Randomly = 'RANDOMLY',
  Rank = 'RANK',
  TitleAsc = 'TITLE_ASC',
  /** BASED ON SRP RANK ALGORITHM, WHICH  HIGHEST PAGES  */
  TopPriorityListing = 'TOP_PRIORITY_LISTING'
}

export enum PropertySort {
  PriceAsc = 'PRICE_ASC'
}

/** Price insight per property type */
export type PropertyTypePriceInsightOutput = {
  __typename?: 'PropertyTypePriceInsightOutput';
  /**
   * Price distribution buckets for bar chart.
   * Each bucket includes priceCategory if budget was provided.
   */
  priceInsights?: Maybe<Array<PriceInsightBucketOutput>>;
  /** Total listings for this property type */
  propertyCount: Scalars['Int']['output'];
  propertyType: Scalars['Int']['output'];
};

export type PropertyTypesInLocation = {
  __typename?: 'PropertyTypesInLocation';
  count: Scalars['Int']['output'];
  propertyType: FormattedValue;
  text: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type ProvinceVenueResult = {
  __typename?: 'ProvinceVenueResult';
  cities?: Maybe<Array<LocationVenueResult>>;
  cityCount?: Maybe<Scalars['Int']['output']>;
  province: LocationVenueResult;
};

/**
 * Filter for public testimonials.
 * Used to fetch testimonials based on the agent's UUID.
 */
export type PublicTestimonialFilter = {
  agentUUid: Scalars['String']['input'];
};

export type PunishmentEnquiryByPhonenumberRequest = {
  phoneNumbers?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type PunishmentEnquiryByPhonenumberResponse = {
  __typename?: 'PunishmentEnquiryByPhonenumberResponse';
  phoneNumbersStatus?: Maybe<Array<PhoneNumberStatus>>;
};

export enum PurchaseMethodType {
  Cash = 'CASH',
  Kpr = 'KPR'
}

export type Query = {
  __typename?: 'Query';
  AgentAccessCheck?: Maybe<AgentAccessCheckResponse>;
  CheckAgentLikeStatus?: Maybe<CheckAgentLikeStatusResponse>;
  CheckEnquiryValidationByPhonenumbers?: Maybe<CheckEnquiryValidationByPhonenumbersResponse>;
  CheckMortgageByPhonenumber?: Maybe<CheckMortgageByPhonenumberResponse>;
  FindDeveloperByFilters?: Maybe<FindDeveloperByFiltersResponse>;
  FindOrganizationByFilters?: Maybe<FindOrganizationByFiltersResponse>;
  FindPropertiesByFilters?: Maybe<FindPropertiesByFiltersResponse>;
  FindRecommendation?: Maybe<FindRecommendationResponse>;
  FindRecommendationCount?: Maybe<FindRecommendationCountResponse>;
  FindUserByFilters?: Maybe<FindUserByFiltersResponse>;
  GetAggregateListingByAttributes?: Maybe<GetAggregateListingByAttributesResponse>;
  GetAllActivity?: Maybe<GetAllActivityResponse>;
  /**
   * Get detailed amortization schedule for a mortgage simulation.
   * Returns month-by-month payment breakdown.
   */
  GetAmortizationSchedule?: Maybe<GetAmortizationScheduleResponse>;
  GetAwardByUUID?: Maybe<GetAwardByUuidResponse>;
  GetAwards?: Maybe<GetAwardsResponse>;
  GetBankByUUID?: Maybe<GetBankByUuidResponse>;
  GetBankLoanProgramByUUID?: Maybe<GetBankLoanProgramByUuidResponse>;
  GetBankLoanPrograms?: Maybe<GetBankLoanProgramsResponse>;
  /**
   * Get bank programs with pre-calculated simulation results for each program.
   * Useful for bank section comparison on the frontend.
   */
  GetBankProgramsWithSimulation?: Maybe<GetBankProgramsWithSimulationResponse>;
  GetBanks?: Maybe<GetBanksResponse>;
  GetBedroomTypeInLocationWithProperty?: Maybe<BedroomTypeInLocationWithPropertyResponse>;
  GetBuildingSizeTypeInLocationWithProperty?: Maybe<BuildingSizeTypeInLocationWithPropertyResponse>;
  GetChildLocationWithAgent?: Maybe<GetChildLocationWithAgentResponse>;
  GetChildLocationWithProperty?: Maybe<ChildLocationWithPropertyResponse>;
  GetChildLocationWithPropertyInRange?: Maybe<ChildLocationWithPropertyInPriceRangeResponse>;
  GetChildLocationWithPropertyV2?: Maybe<GetChildLocationWithPropertyV2Response>;
  GetChildLocationWithVariants?: Maybe<GetChildLocationWithVariantsResponse>;
  GetConfig?: Maybe<GetConfigResponse>;
  GetDealsSelection?: Maybe<GetDealsSelectionResponse>;
  GetFacilitiesInLocationWithProperty?: Maybe<FacilitiesInLocationWithPropertyResponse>;
  GetFacingTypeInLocationWithProperty?: Maybe<FacingTypeInLocationWithPropertyResponse>;
  GetFavoriteProperties?: Maybe<GetFavoritePropertiesResponse>;
  GetFooter?: Maybe<GetFooterResponse>;
  GetFurnishTypeInLocationWithProperty?: Maybe<FurnishTypeInLocationWithPropertyResponse>;
  GetLinkAwardsByParentUUID?: Maybe<GetLinkAwardsByParentUuidResponse>;
  GetListAlphabetByVenue?: Maybe<GetListAlphabetByVenueResponse>;
  GetListPriceByVenue?: Maybe<GetListPriceByVenueResponse>;
  GetListingAggregations?: Maybe<GetListingAggregationsResponse>;
  GetListingLocationByUser?: Maybe<GetListingLocationByUserResponse>;
  GetListingsEnquiry?: Maybe<GetListingsEnquiryResponse>;
  GetLocationAbout?: Maybe<GetLocationAboutResponse>;
  GetMapPriceInsight?: Maybe<GetMapPriceInsightFilterResponse>;
  GetMarketSnapshot?: Maybe<GetMarketSnapshotResponse>;
  GetMarketSnapshotLocations?: Maybe<SearchSuggestionByQueryResponse>;
  /**
   * Get mortgage amortization schedule as a PDF binary.
   * Returns base64-encoded PDF or direct binary response.
   */
  GetMortgageAmortizationPdf?: Maybe<MortgagePdfResponse>;
  GetMortgageProfile?: Maybe<GetMortgageProfileResponse>;
  GetMyHomeValue?: Maybe<GetMyHomeValueResponse>;
  GetNearestLocation?: Maybe<GetNearestLocationsResponse>;
  GetPOIPriceHistogram?: Maybe<GetPoiPriceHistogramResponse>;
  GetPopularLocationsByVenue?: Maybe<GetPopularLocationsByVenueResponse>;
  GetPopularVenues?: Maybe<GetPopularVenuesResponse>;
  GetPortalHomepageAdvertisement?: Maybe<HomepageAdvertisementResponse>;
  GetPostInquiryRecommendation?: Maybe<GetRecommendationResponse>;
  GetPreferredCurrency?: Maybe<GetPreferredCurrencyResponse>;
  GetPrefixListProperty?: Maybe<GetPrefixListPropertyResponse>;
  GetPriceAggregation?: Maybe<GetPriceAggregationResponse>;
  GetPriceHistogram?: Maybe<GetPriceHistogramResponse>;
  GetPriceInsight?: Maybe<GetPriceInsightResponse>;
  GetPricePercentileByFilter?: Maybe<GetPricePercentileByFilterResponse>;
  GetPrimaryAbsoluteSlotConfig?: Maybe<GetPrimaryAbsoluteSlotConfigResponse>;
  GetProperties?: Maybe<GetPropertiesResponse>;
  GetPropertiesByOriginID?: Maybe<GetPropertiesResponse>;
  GetProperty?: Maybe<GetPropertyResponse>;
  GetPropertyByOriginID?: Maybe<GetPropertyByOriginIdResponse>;
  GetPropertyCount?: Maybe<GetPropertyCountResponse>;
  GetPropertyCountByFilterEncoded?: Maybe<GetPropertyCountByFilterEncodedResponse>;
  GetPropertyCountLocationPin?: Maybe<GetPropertyCountLocationPinResponse>;
  GetPropertyLocationPinDistrict?: Maybe<GetPropertyLocationPinResponse>;
  GetPropertyPreferences: GetPropertyPreferencesResponse;
  GetPropertyTypesInLocationWithProperty?: Maybe<GetPropertyTypesInLocationWithPropertyResponse>;
  GetRecommendation?: Maybe<GetRecommendationResponse>;
  GetRecommendationV2?: Maybe<GetRecommendationResponse>;
  GetSRPBucketListingCounts?: Maybe<GetSrpBucketListingCountsResponse>;
  GetSavedArticles?: Maybe<GetSavedArticlesResponse>;
  GetSavedMortgageSimulations?: Maybe<GetSavedMortgageSimulationsResponse>;
  GetSavedSearch?: Maybe<GetSavedSearchResponse>;
  GetSavedSearchByFiltersEncoded?: Maybe<GetSavedSearchByFiltersEncodedResponse>;
  GetSearchSuggestionByBound?: Maybe<SearchSuggestionResponse>;
  GetSearchSuggestionByLocationUUIDs?: Maybe<SearchSuggestionResponse>;
  GetSearchSuggestionByNearest?: Maybe<SearchSuggestionByNearestResponse>;
  GetSearchSuggestionByQuery?: Maybe<SearchSuggestionByQueryResponse>;
  GetSearchSuggestionByUUIDs?: Maybe<SearchSuggestionByUuiDsResponse>;
  GetSearchSuggestionDeveloperByOriginID?: Maybe<SearchSuggestionByQueryResponse>;
  GetSearchSuggestionLocationByOriginIDs?: Maybe<SearchSuggestionByQueryResponse>;
  GetSearchSuggestionLocationByURL?: Maybe<SearchSuggestionByQueryResponse>;
  GetSearchSuggestionLocationByUUIDs?: Maybe<SearchSuggestionByQueryResponse>;
  GetSearchSuggestionRawByQuery?: Maybe<SearchSuggestionByQueryResponse>;
  GetSeenListings?: Maybe<GetSeenListingsResponse>;
  GetShortLists?: Maybe<GetShortlistResponse>;
  GetSimilarProperties?: Maybe<GetSimilarPropertiesResponse>;
  GetSpamNumbers?: Maybe<GetSpamNumbersResponse>;
  GetSpintaxWhitelistAgencies?: Maybe<GetSpintaxWhitelistAgenciesResponse>;
  GetSpintaxWhitelistAgency?: Maybe<SpintaxWhitelistAgency>;
  GetTestimonialsByFilters?: Maybe<GetTestimonialsByFiltersResponse>;
  GetTestimonialsCount?: Maybe<GetTestimonialsCountResponse>;
  GetTopGrowthMarketLocations?: Maybe<GetTopGrowthMarketLocationsResponse>;
  GetTopLocations?: Maybe<GetTopLocationsResponse>;
  GetUserAgentLikes?: Maybe<GetUserAgentLikesResponse>;
  GetUserBankAccount?: Maybe<GetUserBankAccountResponse>;
  GetUserByIdentifier?: Maybe<GetUserByIdentifierResponse>;
  GetUserByOriginID?: Maybe<GetUserByOriginIdResponse>;
  GetUserByUUID?: Maybe<GetUserByUuidResponse>;
  GetUserByUUIDs?: Maybe<GetUserByUuiDsResponse>;
  GetUserDreamhome?: Maybe<GetUserDreamhomeResponse>;
  GetUsersByOriginIDs?: Maybe<GetUsersByOriginIDsResponse>;
  GetVenueGroupInLocationWithProperty?: Maybe<VenueGroupInLocationWithPropertyResponse>;
  GetVenueProvinces?: Maybe<GetVenueProvincesResponse>;
  GetVenuesByFilter?: Maybe<GetVenuesByFilterResponse>;
  GetVersion?: Maybe<VersionResponse>;
  MortgageJourneyCategory?: Maybe<MortgageJourneyCategoryResponse>;
  MortgageJourneyChecklist?: Maybe<MortgageJourneyChecklistResponse>;
  OtpTypeAvailability?: Maybe<OtpTypeAvailabilityResponse>;
  ProjectSearch?: Maybe<ProjectSearchResponse>;
  SearchAgentsByPropertyFilters?: Maybe<SearchAgentsByPropertyFiltersResponse>;
  /**
   * Simulate mortgage installment calculations for a property.
   * Supports two modes:
   * 1. Bank Program Mode: Provide bankProgramUuid to fetch rates from database
   * 2. Manual Mode: Provide fixedRate or tieredRates directly
   */
  SimulateMortgage?: Maybe<SimulateMortgageResponse>;
  SimulateRentalYield: SimulateRentalYieldResponse;
  TranslateShortenedURL?: Maybe<TranslateShortenedUrlResponse>;
  /**
   * Calculate land area dari N triangles
   *
   * Input:
   *   - triangles: array of triangles dengan sisi a, b, c
   *   - unitType: unit untuk output (SQUAREMETER, ARE, HECTARE)
   *
   * Output:
   *   - total luas sesuai unit type yang diminta
   *   - breakdown per triangle dalam unit yang sama
   *
   * Contoh input:
   * {
   *   triangles: [
   *     { sideA: 10, sideB: 12, sideC: 15 },
   *     { sideA: 8, sideB: 10, sideC: 12 }
   *   ],
   *   unitType: SQUAREMETER
   * }
   */
  calculateLandArea: CalculateLandAreaResponse;
  getBrandKeywords?: Maybe<GetBrandKeywordsResponse>;
  /**
   * Retrieves a collection by its unique identifier (shortcode).
   * This query allows clients to fetch detailed information about a specific collection.
   */
  getCollectionByShortCode?: Maybe<GetCollectionByShortCodeResponse>;
  /**
   * Retrieves a collection by its unique identifier (UUID).
   * This query allows clients to fetch detailed information about a specific collection.
   */
  getCollectionByUuid?: Maybe<GetCollectionByUuidResponse>;
  /**
   * Get all invitations for a specific collection (owner/members only).
   * Includes pending, accepted, declined, expired, and cancelled invitations.
   */
  getCollectionInvitations: CollectionInvitationsResponse;
  /**
   * Get all members of a collaborative collection.
   * Shows member list with roles and unread comment status.
   */
  getCollectionMembers: CollectionMembersResponse;
  /**
   * Get all notes/comments for a specific listing within a collection.
   * Returns paginated notes with censored content.
   */
  getCollectionNotes: CollectionNotesResponse;
  /**
   * Get collection details with access level and member preview.
   * Returns access level (OWNER, MEMBER, VIEW_ONLY, or NONE).
   */
  getCollectionWithAccess: CollectionWithAccess;
  getMortgageEnquireByUUID?: Maybe<GetMortgageEnquireByUuidResponse>;
  /**
   * Get pending invitations for the current user.
   * These are invitations waiting to be accepted or declined.
   */
  getMyPendingInvitations: CollectionInvitationsResponse;
  getPopupPreference?: Maybe<GetPopupPreferenceResponse>;
  getSavedHiddenListings?: Maybe<GetSavedHiddenListingsResponse>;
  getSuggestionAliasByUuid?: Maybe<GetSuggestionAliasByUuidResponse>;
  getTravelEstimation?: Maybe<GetTravelEstimationResponse>;
  getTravelEstimationHistory?: Maybe<GetTravelEstimationHistoryResponse>;
  nndAruok: Scalars['String']['output'];
  searchMapLocations?: Maybe<SearchMapLocationResponse>;
  /**
   * Retrieves all collections owned by the authenticated user.
   * Returns a paginated list of collections without their items.
   * Can be used for:
   * - Displaying user's collection list
   * - Collection selection in add/move listing to collection
   * - Managing user's collections
   * If no collections found, returns empty array in collections field.
   */
  searchUserCollections?: Maybe<SearchUserCollectionsResponse>;
  simulateKprAffordability?: Maybe<SimulateKprAffordabilityResponse>;
};


export type QueryAgentAccessCheckArgs = {
  request?: InputMaybe<AgentAccessCheckRequest>;
};


export type QueryCheckAgentLikeStatusArgs = {
  request?: InputMaybe<CheckAgentLikeStatusRequest>;
};


export type QueryCheckEnquiryValidationByPhonenumbersArgs = {
  request?: InputMaybe<CheckEnquiryValidationByPhonenumbersRequest>;
};


export type QueryCheckMortgageByPhonenumberArgs = {
  request?: InputMaybe<CheckMortgageByPhonenumberRequest>;
};


export type QueryFindDeveloperByFiltersArgs = {
  request?: InputMaybe<FindDeveloperByFiltersRequest>;
};


export type QueryFindOrganizationByFiltersArgs = {
  request?: InputMaybe<FindOrganizationByFiltersRequest>;
};


export type QueryFindPropertiesByFiltersArgs = {
  request?: InputMaybe<FindPropertiesByFiltersRequest>;
};


export type QueryFindRecommendationArgs = {
  request?: InputMaybe<FindRecommendationRequest>;
};


export type QueryFindRecommendationCountArgs = {
  request?: InputMaybe<FindRecommendationCountRequest>;
};


export type QueryFindUserByFiltersArgs = {
  request?: InputMaybe<FindUserByFiltersRequest>;
};


export type QueryGetAggregateListingByAttributesArgs = {
  request?: InputMaybe<GetAggregateListingByAttributesRequest>;
};


export type QueryGetAllActivityArgs = {
  request?: InputMaybe<GetAllActivityRequest>;
};


export type QueryGetAmortizationScheduleArgs = {
  request: GetAmortizationScheduleRequest;
};


export type QueryGetAwardByUuidArgs = {
  request?: InputMaybe<GetAwardByUuidRequest>;
};


export type QueryGetAwardsArgs = {
  request?: InputMaybe<GetAwardsRequest>;
};


export type QueryGetBankByUuidArgs = {
  request?: InputMaybe<GetBankByUuidRequest>;
};


export type QueryGetBankLoanProgramByUuidArgs = {
  request?: InputMaybe<GetBankLoanProgramByUuidRequest>;
};


export type QueryGetBankLoanProgramsArgs = {
  request?: InputMaybe<GetBankLoanProgramsRequest>;
};


export type QueryGetBankProgramsWithSimulationArgs = {
  request: GetBankProgramsWithSimulationRequest;
};


export type QueryGetBanksArgs = {
  request?: InputMaybe<GetBanksRequest>;
};


export type QueryGetBedroomTypeInLocationWithPropertyArgs = {
  request?: InputMaybe<BedroomTypeInLocationWithPropertyRequest>;
};


export type QueryGetBuildingSizeTypeInLocationWithPropertyArgs = {
  request?: InputMaybe<BuildingSizeTypeInLocationWithPropertyRequest>;
};


export type QueryGetChildLocationWithAgentArgs = {
  request?: InputMaybe<GetChildLocationWithAgentRequest>;
};


export type QueryGetChildLocationWithPropertyArgs = {
  request?: InputMaybe<ChildLocationWithPropertyRequest>;
};


export type QueryGetChildLocationWithPropertyInRangeArgs = {
  request?: InputMaybe<ChildLocationWithPropertyInPriceRangeRequest>;
};


export type QueryGetChildLocationWithPropertyV2Args = {
  request: GetChildLocationWithPropertyV2Request;
};


export type QueryGetChildLocationWithVariantsArgs = {
  request?: InputMaybe<GetChildLocationWithVariantsRequest>;
};


export type QueryGetConfigArgs = {
  request?: InputMaybe<GetConfigRequest>;
};


export type QueryGetDealsSelectionArgs = {
  request?: InputMaybe<GetDealsSelectionRequest>;
};


export type QueryGetFacilitiesInLocationWithPropertyArgs = {
  request?: InputMaybe<FacilitiesInLocationWithPropertyRequest>;
};


export type QueryGetFacingTypeInLocationWithPropertyArgs = {
  request?: InputMaybe<FacingTypeInLocationWithPropertyRequest>;
};


export type QueryGetFavoritePropertiesArgs = {
  request?: InputMaybe<GetFavoritePropertiesRequest>;
};


export type QueryGetFooterArgs = {
  request?: InputMaybe<GetFooterRequest>;
};


export type QueryGetFurnishTypeInLocationWithPropertyArgs = {
  request?: InputMaybe<FurnishTypeInLocationWithPropertyRequest>;
};


export type QueryGetLinkAwardsByParentUuidArgs = {
  request?: InputMaybe<GetLinkAwardsByParentUuidRequest>;
};


export type QueryGetListAlphabetByVenueArgs = {
  request?: InputMaybe<GetListAlphabetByVenueRequest>;
};


export type QueryGetListPriceByVenueArgs = {
  request?: InputMaybe<GetListPriceByVenueRequest>;
};


export type QueryGetListingAggregationsArgs = {
  request?: InputMaybe<GetListingAggregationsRequest>;
};


export type QueryGetListingLocationByUserArgs = {
  request?: InputMaybe<GetListingLocationByUserRequest>;
};


export type QueryGetListingsEnquiryArgs = {
  request?: InputMaybe<GetListingsEnquiryRequest>;
};


export type QueryGetLocationAboutArgs = {
  request: GetLocationAboutRequest;
};


export type QueryGetMapPriceInsightArgs = {
  request: GetMapPriceInsightFilterRequest;
};


export type QueryGetMarketSnapshotArgs = {
  request: GetMarketSnapshotRequest;
};


export type QueryGetMarketSnapshotLocationsArgs = {
  request: GetMarketSnapshotLocationsRequest;
};


export type QueryGetMortgageAmortizationPdfArgs = {
  request: GetAmortizationScheduleRequest;
};


export type QueryGetMyHomeValueArgs = {
  request?: InputMaybe<GetMyHomeValueRequest>;
};


export type QueryGetNearestLocationArgs = {
  request?: InputMaybe<GetNearestLocationRequest>;
};


export type QueryGetPoiPriceHistogramArgs = {
  request?: InputMaybe<GetPoiPriceHistogramRequest>;
};


export type QueryGetPopularLocationsByVenueArgs = {
  request?: InputMaybe<GetPopularLocationsByVenueRequest>;
};


export type QueryGetPopularVenuesArgs = {
  request?: InputMaybe<GetPopularVenuesRequest>;
};


export type QueryGetPortalHomepageAdvertisementArgs = {
  request?: InputMaybe<GetPortalHomepageAdvertisementsRequest>;
};


export type QueryGetPostInquiryRecommendationArgs = {
  request?: InputMaybe<PostInquiryRecommendationRequest>;
};


export type QueryGetPreferredCurrencyArgs = {
  request?: InputMaybe<GetPreferredCurrencyRequest>;
};


export type QueryGetPrefixListPropertyArgs = {
  request?: InputMaybe<GetPrefixListPropertyRequest>;
};


export type QueryGetPriceAggregationArgs = {
  request?: InputMaybe<GetPriceAggregationRequest>;
};


export type QueryGetPriceHistogramArgs = {
  request?: InputMaybe<GetPriceHistogramRequest>;
};


export type QueryGetPriceInsightArgs = {
  request?: InputMaybe<GetPriceInsightRequest>;
};


export type QueryGetPricePercentileByFilterArgs = {
  request?: InputMaybe<GetPricePercentileByFilterRequest>;
};


export type QueryGetPrimaryAbsoluteSlotConfigArgs = {
  request?: InputMaybe<GetPrimaryAbsoluteSlotConfigRequest>;
};


export type QueryGetPropertiesArgs = {
  request?: InputMaybe<GetPropertiesRequest>;
};


export type QueryGetPropertiesByOriginIdArgs = {
  request?: InputMaybe<GetPropertiesByOriginIdRequest>;
};


export type QueryGetPropertyArgs = {
  request?: InputMaybe<GetPropertyRequest>;
};


export type QueryGetPropertyByOriginIdArgs = {
  request?: InputMaybe<GetPropertyByOriginIdRequest>;
};


export type QueryGetPropertyCountArgs = {
  request?: InputMaybe<GetPropertyCountRequest>;
};


export type QueryGetPropertyCountByFilterEncodedArgs = {
  request?: InputMaybe<GetPropertyCountByFilterEncodedRequest>;
};


export type QueryGetPropertyCountLocationPinArgs = {
  request?: InputMaybe<GetPropertyCountLocationPinRequest>;
};


export type QueryGetPropertyLocationPinDistrictArgs = {
  request?: InputMaybe<GetPropertyLocationPinRequest>;
};


export type QueryGetPropertyPreferencesArgs = {
  request: GetPropertyPreferencesRequest;
};


export type QueryGetPropertyTypesInLocationWithPropertyArgs = {
  request?: InputMaybe<GetPropertyTypesInLocationWithPropertyRequest>;
};


export type QueryGetRecommendationArgs = {
  request?: InputMaybe<GetRecommendationRequest>;
};


export type QueryGetRecommendationV2Args = {
  request?: InputMaybe<GetRecommendationRequestV2>;
};


export type QueryGetSrpBucketListingCountsArgs = {
  request?: InputMaybe<FindPropertiesByFiltersRequest>;
};


export type QueryGetSavedArticlesArgs = {
  request?: InputMaybe<GetSavedArticlesRequest>;
};


export type QueryGetSavedMortgageSimulationsArgs = {
  request?: InputMaybe<GetSavedMortgageSimulationsRequest>;
};


export type QueryGetSavedSearchArgs = {
  request?: InputMaybe<GetSavedSearchRequest>;
};


export type QueryGetSavedSearchByFiltersEncodedArgs = {
  request?: InputMaybe<GetSavedSearchByFiltersEncodedRequest>;
};


export type QueryGetSearchSuggestionByBoundArgs = {
  request?: InputMaybe<SearchSuggestionByBoundRequest>;
};


export type QueryGetSearchSuggestionByLocationUuiDsArgs = {
  request?: InputMaybe<SearchSuggestionLocationRequest>;
};


export type QueryGetSearchSuggestionByNearestArgs = {
  request?: InputMaybe<SearchSuggestionByNearestRequest>;
};


export type QueryGetSearchSuggestionByQueryArgs = {
  request?: InputMaybe<SearchSuggestionQueryRequest>;
};


export type QueryGetSearchSuggestionByUuiDsArgs = {
  request?: InputMaybe<SearchSuggestionByUuiDsRequest>;
};


export type QueryGetSearchSuggestionDeveloperByOriginIdArgs = {
  request?: InputMaybe<SearchSuggestionOriginIdRequest>;
};


export type QueryGetSearchSuggestionLocationByOriginIDsArgs = {
  request?: InputMaybe<SearchSuggestionLocationByOriginIDsRequest>;
};


export type QueryGetSearchSuggestionLocationByUrlArgs = {
  request?: InputMaybe<SearchSuggestionUrlRequest>;
};


export type QueryGetSearchSuggestionLocationByUuiDsArgs = {
  request?: InputMaybe<SearchSuggestionLocationRequest>;
};


export type QueryGetSearchSuggestionRawByQueryArgs = {
  request?: InputMaybe<SearchSuggestionRawQueryRequest>;
};


export type QueryGetSeenListingsArgs = {
  request?: InputMaybe<GetSeenListingsRequest>;
};


export type QueryGetShortListsArgs = {
  request?: InputMaybe<GetShortlistsRequest>;
};


export type QueryGetSimilarPropertiesArgs = {
  request?: InputMaybe<GetSimilarPropertiesRequest>;
};


export type QueryGetSpamNumbersArgs = {
  request?: InputMaybe<GetSpamNumbersRequest>;
};


export type QueryGetSpintaxWhitelistAgenciesArgs = {
  pagination?: InputMaybe<PaginationRequest>;
};


export type QueryGetSpintaxWhitelistAgencyArgs = {
  originID?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetTestimonialsByFiltersArgs = {
  request?: InputMaybe<GetTestimonialsByFiltersRequest>;
};


export type QueryGetTestimonialsCountArgs = {
  request?: InputMaybe<GetTestimonialsCountRequest>;
};


export type QueryGetTopGrowthMarketLocationsArgs = {
  request: GetTopGrowthMarketLocationsRequest;
};


export type QueryGetTopLocationsArgs = {
  request?: InputMaybe<GetTopLocationsRequest>;
};


export type QueryGetUserAgentLikesArgs = {
  request?: InputMaybe<GetUserAgentLikesRequest>;
};


export type QueryGetUserBankAccountArgs = {
  request?: InputMaybe<GetUserBankAccountRequest>;
};


export type QueryGetUserByIdentifierArgs = {
  request?: InputMaybe<GetUserByIdentifierRequest>;
};


export type QueryGetUserByOriginIdArgs = {
  Request?: InputMaybe<GetUserByOriginIdRequest>;
};


export type QueryGetUserByUuidArgs = {
  request?: InputMaybe<GetUserByUuidRequest>;
};


export type QueryGetUserByUuiDsArgs = {
  request?: InputMaybe<GetUserByUuiDsRequest>;
};


export type QueryGetUserDreamhomeArgs = {
  request?: InputMaybe<GetUserDreamhomeRequest>;
};


export type QueryGetUsersByOriginIDsArgs = {
  Request?: InputMaybe<GetUsersByOriginIDsRequest>;
};


export type QueryGetVenueGroupInLocationWithPropertyArgs = {
  request?: InputMaybe<VenueGroupInLocationWithPropertyRequest>;
};


export type QueryGetVenueProvincesArgs = {
  request?: InputMaybe<GetVenueProvincesRequest>;
};


export type QueryGetVenuesByFilterArgs = {
  request?: InputMaybe<GetVenuesByFilterRequest>;
};


export type QueryGetVersionArgs = {
  request?: InputMaybe<VersionRequest>;
};


export type QueryMortgageJourneyCategoryArgs = {
  request?: InputMaybe<MortgageJourneyCategoryRequest>;
};


export type QueryMortgageJourneyChecklistArgs = {
  request?: InputMaybe<MortgageJourneyChecklistRequest>;
};


export type QueryProjectSearchArgs = {
  request?: InputMaybe<ProjectSearchRequest>;
};


export type QuerySearchAgentsByPropertyFiltersArgs = {
  request?: InputMaybe<SearchAgentsByPropertyFiltersRequest>;
};


export type QuerySimulateMortgageArgs = {
  request: SimulateMortgageRequest;
};


export type QuerySimulateRentalYieldArgs = {
  request: SimulateRentalYieldRequest;
};


export type QueryTranslateShortenedUrlArgs = {
  request?: InputMaybe<TranslateShortenedUrlRequest>;
};


export type QueryCalculateLandAreaArgs = {
  request: CalculateLandAreaRequest;
};


export type QueryGetBrandKeywordsArgs = {
  request?: InputMaybe<GetBrandKeywordsRequest>;
};


export type QueryGetCollectionByShortCodeArgs = {
  input?: InputMaybe<GetCollectionByShortCodeRequest>;
};


export type QueryGetCollectionByUuidArgs = {
  input?: InputMaybe<GetCollectionByUuidRequest>;
};


export type QueryGetCollectionInvitationsArgs = {
  input: GetCollectionInvitationsInput;
};


export type QueryGetCollectionMembersArgs = {
  input: GetCollectionMembersInput;
};


export type QueryGetCollectionNotesArgs = {
  input: GetCollectionNotesInput;
};


export type QueryGetCollectionWithAccessArgs = {
  input: GetCollectionWithAccessInput;
};


export type QueryGetMortgageEnquireByUuidArgs = {
  request?: InputMaybe<GetMortgageEnquireByUuidRequest>;
};


export type QueryGetMyPendingInvitationsArgs = {
  input: GetMyPendingInvitationsInput;
};


export type QueryGetPopupPreferenceArgs = {
  request?: InputMaybe<GetPopupPreferenceRequest>;
};


export type QueryGetSavedHiddenListingsArgs = {
  request: GetSavedHiddenListingsRequest;
};


export type QueryGetSuggestionAliasByUuidArgs = {
  input?: InputMaybe<GetSuggestionAliasByUuidRequest>;
};


export type QueryGetTravelEstimationArgs = {
  request: GetTravelEstimationRequest;
};


export type QueryGetTravelEstimationHistoryArgs = {
  request: GetTravelEstimationHistoryRequest;
};


export type QueryNndAruokArgs = {
  input: Scalars['String']['input'];
  limit: Scalars['Int']['input'];
};


export type QuerySearchMapLocationsArgs = {
  request: SearchMapLocationRequest;
};


export type QuerySearchUserCollectionsArgs = {
  input?: InputMaybe<SearchUserCollectionsRequest>;
};


export type QuerySimulateKprAffordabilityArgs = {
  request?: InputMaybe<SimulateKprAffordabilityRequest>;
};

export type RangeAggregationRequest = {
  field: EnumAggregationField;
  ranges?: InputMaybe<Array<Ranges>>;
};

export type RangeAggregationResponse = {
  __typename?: 'RangeAggregationResponse';
  field: EnumAggregationField;
  results?: Maybe<Array<Maybe<RangeResult>>>;
};

export type RangeResult = {
  __typename?: 'RangeResult';
  count: Scalars['Int']['output'];
  from: Scalars['Float']['output'];
  key: Scalars['String']['output'];
  to: Scalars['Float']['output'];
};

export type Ranges = {
  from: Scalars['Float']['input'];
  key?: InputMaybe<Scalars['String']['input']>;
  to: Scalars['Float']['input'];
};

export type RecommendationCount = {
  __typename?: 'RecommendationCount';
  rent?: Maybe<Scalars['Int']['output']>;
  sell?: Maybe<Scalars['Int']['output']>;
  total?: Maybe<Scalars['Int']['output']>;
};

export enum RecordStatus {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE',
  Removed = 'REMOVED'
}

export type RelatedSuggestionAlias = {
  __typename?: 'RelatedSuggestionAlias';
  suggestion?: Maybe<SuggestionResult>;
  uuid: Scalars['String']['output'];
};

export type RelatedSuggestionRequest = {
  /** Only for snyonym */
  name?: InputMaybe<Scalars['String']['input']>;
  originId?: InputMaybe<Scalars['String']['input']>;
  /** Must be filled when type == `GROUPED` */
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export enum RelationshipType {
  ExternalColleague = 'EXTERNAL_COLLEAGUE',
  LongTimeCustomer = 'LONG_TIME_CUSTOMER',
  ManagerSupervisor = 'MANAGER_SUPERVISOR',
  PropertyBuyer = 'PROPERTY_BUYER',
  PropertyConsultant = 'PROPERTY_CONSULTANT',
  PropertyDeveloper = 'PROPERTY_DEVELOPER',
  PropertyInvestor = 'PROPERTY_INVESTOR',
  PropertySeller = 'PROPERTY_SELLER',
  ServiceProvider = 'SERVICE_PROVIDER',
  TeamMember = 'TEAM_MEMBER'
}

export type RemoveCollectionMemberInput = {
  collectionUuid: Scalars['String']['input'];
  memberUuid: Scalars['String']['input'];
};

export enum RentAvailabilityStatus {
  AllStatus = 'ALL_STATUS',
  /** If Date > Today */
  AvailableSoon = 'AVAILABLE_SOON',
  /** If Date <= Today */
  ReadyForRent = 'READY_FOR_RENT'
}

export type RentPrice = {
  __typename?: 'RentPrice';
  isBestDeal: Scalars['Boolean']['output'];
  price: PriceMini;
  rentType: Scalars['Int']['output'];
};

export type RentalYieldEnquiry = {
  __typename?: 'RentalYieldEnquiry';
  buildingArea?: Maybe<Scalars['Float']['output']>;
  createdTime: Scalars['Int']['output'];
  landArea?: Maybe<Scalars['Float']['output']>;
  locationUuid?: Maybe<Scalars['String']['output']>;
  monthlyRentalIncome: Scalars['Float']['output'];
  name: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  propertyType: Scalars['String']['output'];
  purchaseMethod: Scalars['String']['output'];
  purchasePrice: Scalars['Float']['output'];
  rentType?: Maybe<EnumRentType>;
  updatedTime?: Maybe<Scalars['Int']['output']>;
  urlSource?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export type ReorderListingCollectionItemsRequest = {
  collectionUuid: Scalars['String']['input'];
  propertyUuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ReorderListingCollectionItemsResponse = {
  __typename?: 'ReorderListingCollectionItemsResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
};

export type ReorderListingCollectionsRequest = {
  /** Order will be depends on the sequence of this array */
  collectionUuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ReorderListingCollectionsResponse = {
  __typename?: 'ReorderListingCollectionsResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
};

export type Repost = {
  __typename?: 'Repost';
  isRepostActive?: Maybe<Scalars['Boolean']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  pushedRotationDate?: Maybe<Scalars['String']['output']>;
  repostDate: Scalars['String']['output'];
};

export type RepostListingRequest = {
  isPrimary: Scalars['Boolean']['input'];
  portalId: Scalars['Int']['input'];
  propertyOriginIds: Array<Scalars['String']['input']>;
};

export type RepostListingResponse = {
  __typename?: 'RepostListingResponse';
  isSuccess: Scalars['Boolean']['output'];
  propertyOriginIds: Array<Scalars['String']['output']>;
};

export type RequestOtpRequest = {
  brand?: InputMaybe<Scalars['String']['input']>;
  cancelledRequestId?: InputMaybe<Scalars['String']['input']>;
  phoneNumber: Scalars['String']['input'];
  portalId?: InputMaybe<Scalars['Int']['input']>;
  type?: InputMaybe<EnumTypeOtp>;
};

export type RequestOtpResponse = {
  __typename?: 'RequestOtpResponse';
  nextEventWait: Scalars['Int']['output'];
  pinExpiry: Scalars['Int']['output'];
  requestId: Scalars['String']['output'];
};

export type SaveArticleRequest = {
  description?: InputMaybe<Scalars['String']['input']>;
  imageHeroLink?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type SaveArticlesRequest = {
  saveArticleRequest?: InputMaybe<Array<InputMaybe<SaveArticleRequest>>>;
};

export type SaveArticlesResponse = {
  __typename?: 'SaveArticlesResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveAwardRequest = {
  awardType: EnumAwardType;
  cityUuid?: InputMaybe<Scalars['String']['input']>;
  createdBy: Scalars['String']['input'];
  districtUuid?: InputMaybe<Scalars['String']['input']>;
  imageUrl?: InputMaybe<Scalars['String']['input']>;
  name: Scalars['String']['input'];
  /** The original ID from Strapi. */
  originId?: InputMaybe<Scalars['String']['input']>;
  /**
   * The period during which the award is active
   * Format YYYY-MM-DD, example: 2025-01-31
   */
  period: Scalars['String']['input'];
  provinceUuid?: InputMaybe<Scalars['String']['input']>;
  status: EnumStatusAward;
  updatedBy?: InputMaybe<Scalars['String']['input']>;
  /** UUID is required when updating an existing award. */
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type SaveAwardResponse = {
  __typename?: 'SaveAwardResponse';
  data?: Maybe<AwardResponse>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type SaveBankLoanProgramRequest = {
  bankUuid: Scalars['String']['input'];
  collateralPercent?: InputMaybe<Scalars['Float']['input']>;
  createdBy: Scalars['String']['input'];
  fixYear?: InputMaybe<Scalars['Int']['input']>;
  fixedRate?: InputMaybe<Scalars['Float']['input']>;
  loanMax?: InputMaybe<Scalars['Float']['input']>;
  loanMin?: InputMaybe<Scalars['Float']['input']>;
  maxTenor?: InputMaybe<Scalars['Int']['input']>;
  minTenor?: InputMaybe<Scalars['Int']['input']>;
  position: Scalars['Int']['input'];
  programFlags: BankLoanProgramFlagsInput;
  programMetaData?: InputMaybe<BankLoanProgramMetaDataInput>;
  programName: Scalars['String']['input'];
  programType: ProgramType;
  status: RecordStatus;
  updatedBy?: InputMaybe<Scalars['String']['input']>;
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type SaveBankLoanProgramResponse = {
  __typename?: 'SaveBankLoanProgramResponse';
  data?: Maybe<BankLoanProgram>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type SaveBankRequest = {
  about: Scalars['String']['input'];
  bankFlags: BankFlagsInput;
  bankMetaData?: InputMaybe<BankMetaDataInput>;
  bankName: Scalars['String']['input'];
  createdBy: Scalars['String']['input'];
  floatingRate?: InputMaybe<Scalars['Float']['input']>;
  imageLink: Scalars['String']['input'];
  position: Scalars['Int']['input'];
  slug: Scalars['String']['input'];
  status: RecordStatus;
  updatedBy?: InputMaybe<Scalars['String']['input']>;
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type SaveBankResponse = {
  __typename?: 'SaveBankResponse';
  data?: Maybe<Bank>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type SaveBrandKeywordRequest = {
  entityId: Scalars['String']['input'];
  keywords: Scalars['String']['input'];
  platform?: InputMaybe<Scalars['String']['input']>;
  portalId: Scalars['Int']['input'];
  status: Scalars['Boolean']['input'];
  type: Scalars['String']['input'];
  uuid?: InputMaybe<Scalars['String']['input']>;
  value: Scalars['Int']['input'];
};

export type SaveBrandKeywordResponse = {
  __typename?: 'SaveBrandKeywordResponse';
  data: BrandKeywordResult;
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveConfigRequest = {
  key: Scalars['String']['input'];
  portalId: Scalars['Int']['input'];
  value: Scalars['String']['input'];
};

export type SaveConfigResponse = {
  __typename?: 'SaveConfigResponse';
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type SaveFavoriteRequest = {
  originId: Scalars['String']['input'];
  portalId?: InputMaybe<Scalars['Int']['input']>;
  priceTypeId?: InputMaybe<Scalars['Int']['input']>;
};

export type SaveFavoriteResponse = {
  __typename?: 'SaveFavoriteResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
  statusCode?: Maybe<Scalars['Int']['output']>;
  statusMessage?: Maybe<Scalars['String']['output']>;
};

/** Input for saving or updating a keyword flag. */
export type SaveKeywordFlagRequest = {
  active: Scalars['Boolean']['input'];
  category?: InputMaybe<Scalars['String']['input']>;
  colorized: KeywordFlagColor;
  detectionWords: Array<Scalars['String']['input']>;
  excludedDetectionWords: Array<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  label: Scalars['String']['input'];
  labelEN?: InputMaybe<Scalars['String']['input']>;
  /** deprecated: Use listingTypes instead. */
  listingType?: InputMaybe<EnumListingType>;
  listingTypes?: InputMaybe<Array<EnumListingType>>;
  priceType: Scalars['Int']['input'];
  priceTypes?: InputMaybe<Array<EnumPriceType>>;
  /** If not provided, the flag will be applied to all property types by default. */
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  sequence: Scalars['Int']['input'];
  uuid?: InputMaybe<Scalars['String']['input']>;
};

/** Response for the saveKeywordFlag mutation. */
export type SaveKeywordFlagResponse = {
  __typename?: 'SaveKeywordFlagResponse';
  data: KeywordFlagResponse;
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveListingCollectionRequest = {
  /** Collection UUID for update */
  collectionUuid?: InputMaybe<Scalars['String']['input']>;
  propertyUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  title?: InputMaybe<Scalars['String']['input']>;
  type: ListingCollectionType;
};

export type SaveListingCollectionResponse = ListingCollectionMutationResponse & {
  __typename?: 'SaveListingCollectionResponse';
  isSuccess: Scalars['Boolean']['output'];
  uuid?: Maybe<Scalars['String']['output']>;
};

export type SaveMortgageJourneyChecklist = {
  isChecked: Scalars['Boolean']['input'];
  uuid: Scalars['String']['input'];
};

export type SaveMortgageJourneyChecklistRequest = {
  checklists: Array<SaveMortgageJourneyChecklist>;
};

export type SaveMortgageJourneyChecklistResponse = {
  __typename?: 'SaveMortgageJourneyChecklistResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveMortgageProfileRequest = {
  banks?: InputMaybe<Array<Scalars['String']['input']>>;
  downPayment: Scalars['Float']['input'];
  incomePerMonth: PriceInput;
  jobType?: InputMaybe<Scalars['String']['input']>;
  metaData?: InputMaybe<Scalars['String']['input']>;
  propertyPrice: PriceInput;
  tenor: Scalars['Int']['input'];
};

export type SaveMortgageProfileResponse = {
  __typename?: 'SaveMortgageProfileResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveMortgageSimulationsRequest = {
  mortgageSimulations?: InputMaybe<Array<InputMaybe<MortgageSimulationRequest>>>;
};

export type SaveMortgageSimulationsResponse = {
  __typename?: 'SaveMortgageSimulationsResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveMyHomeValueRequest = {
  buildingSize: Scalars['Int']['input'];
  landSize: Scalars['Int']['input'];
  latitude: Scalars['Float']['input'];
  longitude: Scalars['Float']['input'];
  purchaseYear: Scalars['Float']['input'];
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type SaveMyHomeValueResponse = {
  __typename?: 'SaveMyHomeValueResponse';
  data?: Maybe<MyHomeValue>;
  isSuccess: Scalars['Boolean']['output'];
};

export type SavePopupPreferenceRequest = {
  /** A specific identifier for the property */
  originId?: InputMaybe<Scalars['String']['input']>;
  /** The type of page where the popup preferences apply (e.g., 'LDP', 'PDP', 'UDP'). */
  pageType?: InputMaybe<Scalars['String']['input']>;
  /**
   * A list of key-value pairs representing various popup preferences,
   * where keys are defined by PopupPreferenceKey enum and values are booleans.
   * Corresponds to the 'preferences' JSONB column in the database,
   * which will store an array of objects like:
   * [{"key": "POPUP_SUPPRESSED", "value": true}]
   */
  preferences?: InputMaybe<Array<PreferenceToggleRequest>>;
  /**
   * The unique identifier for the guest user, if applicable.
   * This is used to associate preferences with a guest user session.
   * If the user is logged in, this can be omitted.
   */
  uniqueId?: InputMaybe<Scalars['String']['input']>;
};

export type SavePopupPreferenceResponse = {
  __typename?: 'SavePopupPreferenceResponse';
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type SavePropertyPreferenceRequest = {
  price?: InputMaybe<PriceInput>;
  priceType: EnumPriceType;
  propertyTypes?: InputMaybe<Array<Scalars['Int']['input']>>;
  suggestionUuid?: InputMaybe<Scalars['String']['input']>;
  /** For Update */
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type SavePropertyPreferenceResponse = {
  __typename?: 'SavePropertyPreferenceResponse';
  data?: Maybe<PropertyPreference>;
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveRentalYieldEnquireRequest = {
  buildingArea?: InputMaybe<Scalars['Float']['input']>;
  landArea?: InputMaybe<Scalars['Float']['input']>;
  locationUuid?: InputMaybe<Scalars['String']['input']>;
  /**
   * Rental income value interpreted based on `rentType`.
   * - If rentType = MONTHLY → value is monthly rent.
   * - If rentType = DAILY   → value is daily rent.
   * - If rentType = ANNUAL  → value is annual rent.
   */
  monthlyRentalIncome: Scalars['Float']['input'];
  name: Scalars['String']['input'];
  phoneNumber: Scalars['String']['input'];
  propertyType: Scalars['String']['input'];
  purchaseMethod: Scalars['String']['input'];
  purchasePrice: Scalars['Float']['input'];
  /**
   * Type of rental income period.
   * Determines how `monthlyRentalIncome` should be interpreted.
   * Example: MONTHLY (default), DAILY, ANNUAL
   */
  rentType?: InputMaybe<EnumRentType>;
  urlSource?: InputMaybe<Scalars['String']['input']>;
};

export type SaveRentalYieldEnquireResponse = {
  __typename?: 'SaveRentalYieldEnquireResponse';
  data?: Maybe<RentalYieldEnquiry>;
  isSucceeded: Scalars['Boolean']['output'];
};

export type SaveSearchRequest = {
  portalId: Scalars['Int']['input'];
  searches: Array<SearchRequest>;
};

export type SaveSearchResponse = {
  __typename?: 'SaveSearchResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
  savedSearches?: Maybe<Array<Maybe<SavedSearch>>>;
};

export type SaveShortlistPropertyRequest = {
  createdTime?: InputMaybe<Scalars['Int']['input']>;
  isRead?: InputMaybe<Scalars['Boolean']['input']>;
  notes?: InputMaybe<Scalars['String']['input']>;
  propertyUuid: Scalars['String']['input'];
};

export type SaveShortlistRequest = {
  /**
   * Optional list of collection UUIDs
   * If provided, properties will only be added to these specific collections
   */
  collectionUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  portalId: Scalars['Int']['input'];
  properties: Array<SaveShortlistPropertyRequest>;
};

export type SaveShortlistResponse = {
  __typename?: 'SaveShortlistResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
};

export type SaveSmartWebClientRequest = {
  endDate?: InputMaybe<Scalars['String']['input']>;
  metadata: Array<InputMaybe<SmartWebClientMetadataRequest>>;
  name: Scalars['String']['input'];
  /** Optional for update */
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type SaveSmartWebClientResponse = {
  __typename?: 'SaveSmartWebClientResponse';
  smartWebClient?: Maybe<SmartWebClientResponse>;
};

export type SaveSpamNumberRequest = {
  phoneNumber: Scalars['String']['input'];
  source?: InputMaybe<EnumSourceSpamNumbers>;
};

export type SaveSpamNumbersRequest = {
  saveSpamNumbers?: InputMaybe<Array<SaveSpamNumberRequest>>;
};

export type SaveSpamNumbersResponse = {
  __typename?: 'SaveSpamNumbersResponse';
  failedNumbers?: Maybe<Array<Scalars['String']['output']>>;
  isSuccess: Scalars['Boolean']['output'];
  stacktrace?: Maybe<Array<Scalars['String']['output']>>;
  successNumbers?: Maybe<Array<Scalars['String']['output']>>;
};

export type SaveSpintaxWhitelistAgencyRequest = {
  /** OriginID of Agency is required when updating an existing award. */
  originID?: InputMaybe<Scalars['String']['input']>;
};

export type SaveSpintaxWhitelistAgencyResponse = {
  __typename?: 'SaveSpintaxWhitelistAgencyResponse';
  data?: Maybe<Organization>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type SaveSuggestionAliasRequest = {
  /** Comma separated value */
  aliases: Scalars['String']['input'];
  /** Must be filled when type == `GROUPED` */
  labelType?: InputMaybe<SuggestionAliasLabelType>;
  relatedSuggestions: Array<RelatedSuggestionRequest>;
  status: SuggestionAliasStatus;
  type: SuggestionAliasType;
  /** Must be filled when update */
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type SaveSuggestionAliasResponse = {
  __typename?: 'SaveSuggestionAliasResponse';
  isSuccess: Scalars['Boolean']['output'];
  uuid?: Maybe<Scalars['String']['output']>;
};

export type SaveSuggestionRequest = {
  /**
   * Attributes specific to the commercial type
   * This field is required if the kind is COMMERCIAL
   * It describes various office-related details
   */
  commercialAttributes?: InputMaybe<CommercialAttributesInput>;
  description?: InputMaybe<Scalars['String']['input']>;
  kind: SuggestionKind;
  name: Scalars['String']['input'];
  originId?: InputMaybe<Scalars['String']['input']>;
  poiAttributes?: InputMaybe<PoiAttributesInput>;
  status: EnumSuggestionStatus;
  /**
   * Attributes specific to street-level locations.
   * Used only when `kind` is `LOCATION`.
   * This object captures metadata that is unique to street names, including
   * cases where a street may belong to multiple administrative hierarchies
   * (e.g., multiple districts or cities).
   * The field should be provided only when the suggestion represents a
   * street or any location type that requires street-specific handling.
   */
  streetAttributes?: InputMaybe<StreetAttributesRequest>;
  /**
   * uuid is existing id of suggestion
   * that will be used for update
   */
  uuid?: InputMaybe<Scalars['String']['input']>;
  villaAttributes?: InputMaybe<VillaAttributesInput>;
};

export type SaveSuggestionResponse = {
  __typename?: 'SaveSuggestionResponse';
  data: SuggestionResponse;
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveUserAgentLikeRequest = {
  agentUuid: Scalars['String']['input'];
};

export type SaveUserAgentLikeResponse = {
  __typename?: 'SaveUserAgentLikeResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type SaveVenueRequest = {
  address?: InputMaybe<Scalars['String']['input']>;
  districtId: Scalars['String']['input'];
  latitude: Scalars['Float']['input'];
  longitude: Scalars['Float']['input'];
  originId: Scalars['String']['input'];
  status: EnumVenueStatus;
  venueName: Scalars['String']['input'];
  venueType: EnumVenueType;
};

export type SaveVenueResponse = {
  __typename?: 'SaveVenueResponse';
  isSuccess: Scalars['Boolean']['output'];
  venue?: Maybe<Venue>;
};

export type SavedArticle = {
  __typename?: 'SavedArticle';
  createdTime: Scalars['Int']['output'];
  description?: Maybe<Scalars['String']['output']>;
  imageHeroLink?: Maybe<Scalars['String']['output']>;
  isRemoved: Scalars['Boolean']['output'];
  removedTime?: Maybe<Scalars['Int']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  updatedTime?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userUuid: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type SavedHiddenListing = {
  __typename?: 'SavedHiddenListing';
  createdTime: Scalars['String']['output'];
  note?: Maybe<Scalars['String']['output']>;
  property?: Maybe<Property>;
  propertyOriginId: Scalars['String']['output'];
  reasons?: Maybe<Array<HideListingReason>>;
  updatedTime?: Maybe<Scalars['String']['output']>;
};

export type SavedSearch = {
  __typename?: 'SavedSearch';
  attribute?: Maybe<SavedSearchAttribute>;
  filterEncoded?: Maybe<Scalars['String']['output']>;
  filters?: Maybe<Scalars['Map']['output']>;
  isRead?: Maybe<Scalars['Boolean']['output']>;
  lastVisit?: Maybe<Scalars['Int']['output']>;
  locations?: Maybe<Array<Maybe<SuggestionResult>>>;
  /** Whether notifications are enabled for this saved search. */
  notificationEnable?: Maybe<Scalars['Boolean']['output']>;
  portalId?: Maybe<Scalars['Int']['output']>;
  time?: Maybe<Time>;
  title?: Maybe<Scalars['String']['output']>;
  urlSRP?: Maybe<Scalars['String']['output']>;
  userOriginId?: Maybe<Scalars['String']['output']>;
  userUuid?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export type SavedSearchAttribute = {
  __typename?: 'SavedSearchAttribute';
  images?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  totalCount?: Maybe<Scalars['Int']['output']>;
};

export enum SearchAgentSort {
  PropertyModifiedDesc = 'PROPERTY_MODIFIED_DESC'
}

export type SearchAgentsByPropertyFiltersRequest = {
  /**
   * This filter is used for non-logged-in users.
   * If the user is logged in, the client does not need to provide this filter,
   * as the backend will automatically apply filters based on the last saved search
   */
  propertyFilters?: InputMaybe<PropertyFiltersRequest>;
  size: Scalars['Int']['input'];
  sort: SearchAgentSort;
};

export type SearchAgentsByPropertyFiltersResponse = {
  __typename?: 'SearchAgentsByPropertyFiltersResponse';
  users?: Maybe<Array<User>>;
};

export type SearchMapLocationData = {
  __typename?: 'SearchMapLocationData';
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
  title: Scalars['String']['output'];
};

export type SearchMapLocationRequest = {
  text: Scalars['String']['input'];
};

export type SearchMapLocationResponse = {
  __typename?: 'SearchMapLocationResponse';
  data?: Maybe<Array<SearchMapLocationData>>;
};

export type SearchRequest = {
  createdTime?: InputMaybe<Scalars['Int']['input']>;
  filtersEncoded: Scalars['String']['input'];
  isRead?: InputMaybe<Scalars['Boolean']['input']>;
  lastVisit?: InputMaybe<Scalars['Int']['input']>;
  /** Whether notifications are enabled for this saved search. */
  notificationEnable?: InputMaybe<Scalars['Boolean']['input']>;
  title: Scalars['String']['input'];
  /**
   * The URL of the Search Results Page (SRP) corresponds to this saved search.
   * This URL represents the specific search criteria, including filters such as location, price range, property type, and other parameters.
   * It allows users to revisit the search results based on their saved preferences.
   * This URL is also used in the "New Alert Listing" email notification.
   * When users receive an email about new listings matching their saved search,
   * clicking the button in the email will redirect them to this SRP page.
   * Example: 'https://www.rumah123.com/jual/cari/?bathroom=1&bedroom=2&location=biak-numfor,biak-barat'
   */
  urlSRP?: InputMaybe<Scalars['String']['input']>;
};

export type SearchSuggestionByBoundRequest = {
  bottomRigh: LocationMap;
  locationType: EnumLocationType;
  upperLeft: LocationMap;
};

export type SearchSuggestionByNearestRequest = {
  excludeLocationUuids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  locationUuid?: InputMaybe<Scalars['String']['input']>;
  portalId: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyTypes?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  size: Scalars['Int']['input'];
};

export type SearchSuggestionByNearestResponse = {
  __typename?: 'SearchSuggestionByNearestResponse';
  suggestionsNearest?: Maybe<Array<SuggestionNearestResult>>;
};

export type SearchSuggestionByQueryResponse = {
  __typename?: 'SearchSuggestionByQueryResponse';
  suggestionResult?: Maybe<Array<Maybe<SuggestionResult>>>;
};

export type SearchSuggestionByUuiDsRequest = {
  kinds?: InputMaybe<Array<InputMaybe<SuggestionKind>>>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type SearchSuggestionByUuiDsResponse = {
  __typename?: 'SearchSuggestionByUUIDsResponse';
  suggestionResult?: Maybe<Array<Maybe<SuggestionResult>>>;
};

export type SearchSuggestionLocationByOriginIDsRequest = {
  originIds?: InputMaybe<Array<Scalars['String']['input']>>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
};

export type SearchSuggestionLocationRequest = {
  countryId?: InputMaybe<Scalars['String']['input']>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  uuids?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type SearchSuggestionOriginIdRequest = {
  countryId?: InputMaybe<Scalars['String']['input']>;
  originID: Scalars['String']['input'];
  portalId?: InputMaybe<Scalars['Int']['input']>;
};

export type SearchSuggestionQueryRequest = {
  countryId?: InputMaybe<Scalars['String']['input']>;
  excludeWords?: InputMaybe<Array<Scalars['String']['input']>>;
  /**
   * Only works for kind LOCATION.
   * If true, only return locations that have boundary polygon data.
   */
  hasBoundary?: InputMaybe<Scalars['Boolean']['input']>;
  /**
   * Only works for kind LOCATION
   * Will fetch location that has valid property insight snapshot generated.
   */
  hasMarketSnapshot?: InputMaybe<Scalars['Boolean']['input']>;
  kinds?: InputMaybe<Array<SuggestionKind>>;
  locationTypes?: InputMaybe<Array<EnumLocationType>>;
  /**
   * Only works for kind LOCATION.
   * When provided, location suggestions will only be returned if the location has at least this number of active listings.
   * This acts as a custom override to the default minimum-listing rules and applies *only* to LOCATION results.
   */
  minListingCount?: InputMaybe<Scalars['Int']['input']>;
  poiSubTypes?: InputMaybe<Array<PoiSubType>>;
  poiTypes?: InputMaybe<Array<PoiType>>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  provinceUUIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  query: Scalars['String']['input'];
  /** smartWebClientIds is used to filter listings that are related to specific smart web clients */
  smartWebClientIds?: InputMaybe<Array<Scalars['String']['input']>>;
  subChannel?: InputMaybe<EnumSubChannel>;
  /**
   * Optional. Default is false.
   * If true, excludes the rule that requires at least 3 listings for a venue / apartment_venue to appear in results.
   * Currently, this rule is only applied to venues and is implemented exclusively for entities of kind "VENUE" or "APARTMENT_VENUE".
   */
  withZeroListing?: InputMaybe<Scalars['Boolean']['input']>;
};

export type SearchSuggestionRawQueryRequest = {
  /** IDs param, support for both origin id or UUID form */
  IDs?: InputMaybe<Array<Scalars['String']['input']>>;
  countryId?: InputMaybe<Scalars['String']['input']>;
  excludeWords?: InputMaybe<Array<Scalars['String']['input']>>;
  haveOriginID?: InputMaybe<Scalars['Boolean']['input']>;
  kinds?: InputMaybe<Array<SuggestionKind>>;
  locationTypes?: InputMaybe<Array<EnumLocationType>>;
  page?: InputMaybe<PaginationRequestV3>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  propertyType?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
  subChannel?: InputMaybe<EnumSubChannel>;
};

export type SearchSuggestionResponse = {
  __typename?: 'SearchSuggestionResponse';
  locationResult?: Maybe<Array<Maybe<LocationResult>>>;
};

export type SearchSuggestionUrlRequest = {
  countryId?: InputMaybe<Scalars['String']['input']>;
  kinds?: InputMaybe<Array<SuggestionKind>>;
  portalId?: InputMaybe<Scalars['Int']['input']>;
  urls?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type SearchUserCollectionsRequest = {
  /**
   * The type of listing collections to filter by.
   * This field is optional. If not provided, all collection types will be included in the results.
   */
  collectionTypes?: InputMaybe<Array<ListingCollectionType>>;
  /**
   * Exclude collections associated with the specified property UUIDs.
   * This field is optional. If not provided, no collections will be excluded based on property UUID.
   */
  excludedPropertyUuids?: InputMaybe<Array<Scalars['String']['input']>>;
  /**
   * Include collaborative collections (where user is a member but not owner).
   * This field is optional. If not provided, only owned collections will be returned.
   */
  includeCollaborative?: InputMaybe<Scalars['Boolean']['input']>;
  paginationRequest: PaginationRequest;
  /**
   * Search for collections by their name.
   * This field is optional. If not provided, all collections will be included in the results.
   * The search is case-insensitive and matches any part of the collection name.
   */
  search?: InputMaybe<Scalars['String']['input']>;
  /**
   * The UUID of the user whose collections are being searched.
   * This field is optional. If not provided, the collections of the authenticated user will be returned.
   */
  userUuid?: InputMaybe<Scalars['String']['input']>;
};

export type SearchUserCollectionsResponse = {
  __typename?: 'SearchUserCollectionsResponse';
  collections?: Maybe<Array<ListingCollection>>;
  paginationResponse: PaginationResponse;
};

export type SeenListingRequest = {
  originIds: Array<Scalars['String']['input']>;
  savedSearchId?: InputMaybe<Scalars['String']['input']>;
  type: EnumSourceSeenType;
  uniqueId: Scalars['String']['input'];
};

export type SeenListingResponse = {
  __typename?: 'SeenListingResponse';
  status?: Maybe<Scalars['Boolean']['output']>;
  /** Only filled when source type VISITED */
  totalSeenCount?: Maybe<Scalars['Int']['output']>;
};

export type SelectedParentInput = {
  /**
   * The type of the selected parent location.
   * Must be one of: PROVINCE, CITY, DISTRICT.
   */
  type: EnumLocationType;
  /**
   * The UUID of the chosen parent location for STREET.
   * This identifies which parent (province, city, or district) should be used
   * for coordinate-based nearest location calculation.
   */
  uuid: Scalars['String']['input'];
};

export type SelectedParentParsed = {
  __typename?: 'SelectedParentParsed';
  /** The resolved parent location type used for distance calculation. */
  type: EnumLocationType;
  /** The resolved UUID of the selected parent used for STREET. */
  uuid: Scalars['String']['output'];
};

export type SendNpsRequest = {
  comment?: InputMaybe<Scalars['String']['input']>;
  metadata?: InputMaybe<Scalars['String']['input']>;
  npsCategoryId: Scalars['String']['input'];
  score: Scalars['Int']['input'];
};

export type SendNpsResponse = {
  __typename?: 'SendNpsResponse';
  isSuccess: Scalars['Boolean']['output'];
  npsCategoryId: Scalars['String']['output'];
  npsId: Scalars['String']['output'];
};

export type Shortlist = {
  __typename?: 'Shortlist';
  isRead?: Maybe<Scalars['Boolean']['output']>;
  notes?: Maybe<Scalars['String']['output']>;
  portalId?: Maybe<Scalars['Int']['output']>;
  property?: Maybe<Property>;
  propertyUuid?: Maybe<Scalars['String']['output']>;
  snapshot?: Maybe<Scalars['Map']['output']>;
  time?: Maybe<Time>;
  userOriginId?: Maybe<Scalars['String']['output']>;
  userUuid?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export enum ShowUdpVariant {
  /** Variant C: multiple UDPs per project */
  SrpUdpMultiSlot = 'SRP_UDP_MULTI_SLOT',
  /** Variant B: one UDP per project */
  SrpUdpSingle = 'SRP_UDP_SINGLE'
}

/** A simplified structure for representing numerical values with both raw and formatted representations */
export type SimpleFormattedValue = {
  __typename?: 'SimpleFormattedValue';
  /** The human-readable formatted representation of the value */
  formattedValue: Scalars['String']['output'];
  /** The raw numerical value */
  value: Scalars['String']['output'];
};

/**
 * Input type for simulating user's KPR affordability.
 *
 * This query calculates the maximum affordable loan amount and monthly installment
 * based on user's financial data and selected mortgage program parameters.
 */
export type SimulateKprAffordabilityRequest = {
  /**
   * The total amount of down payment (DP) that the user plans to pay upfront.
   * This directly reduces the total loan amount to be simulated.
   * Example: 200000000 (for 200 million IDR).
   */
  downPayment: Scalars['Float']['input'];
  /**
   * The total amount of other active loan installments that the user is currently paying monthly,
   * such as car loans, personal loans, or credit card bills.
   * This value is subtracted from the monthly income to get the net disposable income.
   * Optional.
   * Example: 2000000 (for 2 million IDR per month).
   */
  existingInstallments?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Annual floating interest rate (in percent) applied after fixed period ends.
   * Example: 12 means 12% per year after fixed period.
   */
  floatingRate?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Ratio between the monthly installment and total monthly income,
   * representing the user's comfort level in taking on debt.
   * This comes from the 'Comfortable–Aggressive' slider on the frontend.
   *
   * Valid range (business-defined):
   * - 0.10–0.15 → "Very Safe" (Aman Banget)
   * - >0.15–0.25 → "Safe" (Aman)
   * - >0.25–0.40 → "Risky" (Beresiko)
   *
   * The frontend handles the slider boundaries and sends the final ratio to the backend.
   */
  incomeRatioForInstallment?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Defines the structure of interest periods throughout the loan term.
   * Each element represents a period with its own fixed interest rate and duration in years.
   * This allows modeling different mortgage types:
   *
   * - **Flat** → Only one element with a single fixed rate for the entire loan period.
   * - **Fixed–Floating** → Only one element fixed-rate periods, followed by a floating rate (see `floatingRate` field).
   * - **Tiered** → Multiple fixed-rate periods with progressively increasing or decreasing rates.
   *
   * Example:
   * interestPeriods: [
   * { fixedRate: 0.05, periodYears: 1 },
   * { fixedRate: 0.06, periodYears: 2 }
   * ]
   *
   * Total fixed period = 1 + 2 = 3 years.
   */
  interestPeriods?: InputMaybe<Array<InterestPeriodInput>>;
  /**
   * Desired loan tenure in years, representing how long the mortgage will run.
   * Used to calculate monthly installment and total interest cost.
   * Example: 15 (for a 15-year loan).
   */
  loanTenureYears?: InputMaybe<Scalars['Int']['input']>;
  /**
   * User's total monthly income (combined if joint application).
   * Used as the base to calculate affordability ratio and maximum possible installment.
   * Example: 15000000 (for 15 million IDR per month).
   */
  monthlyIncome: Scalars['Float']['input'];
};

/**
 * Response type for KPR affordability simulation.
 * Represents user's estimated mortgage capacity and related financial insights.
 */
export type SimulateKprAffordabilityResponse = {
  __typename?: 'SimulateKprAffordabilityResponse';
  /**
   * Additional amount of down payment (DP) needed to reach the recommended minimum (typically 20% of property price).
   * - If user-provided down payment < recommended, returns positive value (difference amount).
   * - If user-provided down payment >= recommended, returns null.
   * - If user did not provide any down payment input, returns null.
   * Example: 30000000 (user needs additional 30M IDR to reach ideal DP).
   */
  additionalDownPaymentNeeded?: Maybe<Scalars['Float']['output']>;
  /**
   * Affordability classification based on user's debt-to-income ratio.
   * Derived using business rules:
   * - 10%–15% → VERY_SAFE
   * - >15%–25% → SAFE
   * - >25%–40% → RISKY
   */
  affordabilityInsight: AffordabilityInsight;
  /**
   * The maximum loan principal amount user can obtain based on input parameters.
   * Example: 1194600000 (for 1.19 billion IDR).
   */
  maxLoanAmount: Scalars['Float']['output'];
  /**
   * The estimated maximum monthly mortgage installment user can afford,
   * based on income ratio, ongoing installments, and interest rate.
   * Example: 5000000 (for 5 million IDR per month).
   */
  maxMonthlyInstallment: Scalars['Float']['output'];
  /**
   * The estimated maximum property price user can afford, calculated from loan amount and down payment.
   * Example: 995500000 (for 995.5 million IDR).
   */
  maxPropertyPrice: Scalars['Float']['output'];
  /**
   * Minimum suggested property price, used as the lower limit in FE visualization.
   * Typically 50% of maxPropertyPrice.
   * Example: 497750000.
   */
  minPropertyPrice: Scalars['Float']['output'];
  /**
   * Suggested down payment amount (usually a percentage of property price, e.g. 20%).
   * Example: 199100000 (for 20% of a 995.5M property).
   */
  suggestedDownPayment: Scalars['Float']['output'];
};

/**
 * Input for mortgage simulation. Supports Bank Program Mode or Manual Mode.
 * These modes are mutually exclusive - provide bankProgramUuid OR manual rates, not both.
 */
export type SimulateMortgageRequest = {
  /**
   * Bank Program Mode: UUID of the bank loan program to use.
   * When provided, rates are fetched from database.
   * Mutually exclusive with fixedRate and tieredRates.
   */
  bankProgramUuid?: InputMaybe<Scalars['String']['input']>;
  /**
   * Down payment as fixed amount in IDR.
   * Mutually exclusive with downPaymentPercentage.
   * Example: 300000000 (for 300 million IDR)
   */
  downPaymentAmount?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Down payment as percentage of property price (0-100).
   * Mutually exclusive with downPaymentAmount.
   * Example: 20 (for 20% down payment)
   */
  downPaymentPercentage?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Manual Mode: Fixed interest rate configuration.
   * Mutually exclusive with bankProgramUuid and tieredRates.
   */
  fixedRate?: InputMaybe<MortgageFixedRateInput>;
  /**
   * Floating rate (in percent) applied after fixed/tiered period ends.
   * If not provided, uses bank's floating rate or defaults to 12%.
   * Example: 12 (for 12% annual rate)
   */
  floatingRate?: InputMaybe<Scalars['Float']['input']>;
  /**
   * User's monthly income for affordability calculation (optional).
   * If provided, response includes affordability insights.
   * Example: 25000000 (for 25 million IDR per month)
   */
  monthlyIncome?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Property price in IDR (required).
   * Example: 1500000000 (for 1.5 billion IDR)
   */
  propertyPrice: Scalars['Float']['input'];
  /**
   * List of tenor options in years to simulate.
   * Default: [5, 10, 15, 20, 25]
   */
  tenorOptions?: InputMaybe<Array<Scalars['Int']['input']>>;
  /**
   * Manual Mode: Tiered interest rate configuration.
   * Mutually exclusive with bankProgramUuid and fixedRate.
   */
  tieredRates?: InputMaybe<Array<MortgageTieredRateInput>>;
};

/** Response containing mortgage simulation results. */
export type SimulateMortgageResponse = {
  __typename?: 'SimulateMortgageResponse';
  /**
   * Bank information (only populated in Bank Program Mode).
   * Reuses existing Bank type.
   */
  bank?: Maybe<Bank>;
  /** Down payment amount with formatted display value */
  downPayment: MortgageFormattedValue;
  /** Down payment as percentage of property price */
  downPaymentPercentage: Scalars['Float']['output'];
  /** Loan principal (property price - down payment) with formatted display value */
  loanPrincipal: MortgageFormattedValue;
  /**
   * Bank loan program information (only populated in Bank Program Mode).
   * Reuses existing BankLoanProgram type.
   */
  program?: Maybe<BankLoanProgram>;
  /** Property price with formatted display value */
  propertyPrice: MortgageFormattedValue;
  /** Rate configuration used for simulation */
  rateConfig: MortgageRateConfig;
  /** Simulation results for each requested tenor */
  simulations: Array<MortgageSimulationResult>;
};

export type SimulateRentalYieldRequest = {
  /**
   * Annual mortgage interest rate (percentage)
   * Examples:
   * - 10.5  means 10.5%
   * - 7     means 7%
   */
  annualInterestRate?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Annual PBB (IDR)
   * Default 0.1% of purchase price
   * Example: 850000   # 0.1% of 850M
   */
  annualPbb?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Down Payment (DP) percentage
   * Examples:
   * - 20   means 20% (DEFAULT)
   * - 10   means 10%
   */
  downPaymentAmount?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Initial furnishing cost (IDR)
   * Example: 0
   */
  furnishingCost?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Maintenance rate (percentage of effective rental income)
   * Examples:
   * - 5     means 5% (DEFAULT)
   * - 3     means 3%
   */
  maintenanceRate?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Monthly IPL fee (IDR)
   * Example: 250000
   */
  monthlyIpl?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Estimated rent value based on rentType.
   * When rentType = MONTHLY, this represents monthly rent (existing behavior).
   * When rentType = DAILY, this represents daily rent.
   * When rentType = ANNUAL, this represents annual rent.
   * Example: 5000000
   */
  monthlyRent: Scalars['Float']['input'];
  /**
   * Notary, AJB, and related legal fees (percentage of purchase price)
   * Example:
   * - 1    means 1% (DEFAULT)
   */
  notaryFeePercent?: InputMaybe<Scalars['Float']['input']>;
  /**
   * NPOPTKP (Nilai Pajak Tidak Kena Pajak) in IDR
   * Example: 80000000
   */
  npoptkp?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Purchase method: CASH or KPR.
   * Example: KPR
   */
  purchaseMethod: PurchaseMethodType;
  /**
   * The purchase price of the property (IDR)
   * Example: 850000000
   */
  purchasePrice: Scalars['Float']['input'];
  /**
   * Initial renovation cost (IDR)
   * Example: 0
   */
  renovationCost?: InputMaybe<Scalars['Float']['input']>;
  /**
   * Defines how 'monthlyRent' should be interpreted.
   * Defaults to MONTHLY to maintain backward compatibility.
   */
  rentType?: InputMaybe<EnumRentType>;
  /**
   * Mortgage tenor in years
   * Example: 20 (DEFAULT)
   */
  tenorYears?: InputMaybe<Scalars['Int']['input']>;
  /**
   * Vacancy rate (percentage)
   * Examples:
   * - 5    means 5% (DEFAULT)
   * - 10   means 10%
   */
  vacancyRate?: InputMaybe<Scalars['Float']['input']>;
};

export type SimulateRentalYieldResponse = {
  __typename?: 'SimulateRentalYieldResponse';
  /**
   * Total mortgage payment per year.
   * 0 / null if purchaseMethod = CASH
   */
  annualMortgagePayment?: Maybe<Scalars['Float']['output']>;
  /** Annual net cashflow before tax */
  annualNetCashflow: Scalars['Float']['output'];
  /** Cash-on-Cash return (percentage) */
  cashOnCashReturn: Scalars['Float']['output'];
  /** Status classification for Cash-on-Cash Return */
  cashOnCashStatus?: Maybe<CashOnCashStatus>;
  /** Total effective rental income after vacancy deduction */
  grossAnnualRentalIncome: Scalars['Float']['output'];
  /** Gross rental yield (percentage) */
  grossRentalYield: Scalars['Float']['output'];
  /** Status classification for Gross Rental Yield */
  grossYieldStatus?: Maybe<GrossYieldStatus>;
  /** Monthly cashflow in IDR (can be negative) */
  monthlyCashflow: Scalars['Float']['output'];
  /** Status classification for Monthly Cashflow */
  monthlyCashflowStatus?: Maybe<MonthlyCashflowStatus>;
  /**
   * Detailed breakdown of the monthly cashflow components, including
   * gross rental income, operating expenses (OPEX), net operating income (NOI),
   * and monthly mortgage payment. This structure provides the core financial
   * components used to calculate monthly cashflow
   */
  monthlyDetail: CashflowDetail;
  /** Net operating income (NOI) */
  netOperatingIncome: Scalars['Float']['output'];
  /** Net rental yield (percentage) */
  netRentalYield: Scalars['Float']['output'];
  /** Status classification for Net Rental Yield */
  netYieldStatus?: Maybe<NetYieldStatus>;
  /** Total initial cash required: DP + initialOtherCosts. */
  totalInitialCashInvestment: Scalars['Float']['output'];
  /** Total operating expenses (maintenance, IPL, PBB). */
  totalOperatingExpenses: Scalars['Float']['output'];
  /** Yearly cashflow (can be negative) */
  yearlyCashflow: Scalars['Float']['output'];
};

export enum SizeUnitType {
  Are = 'ARE',
  Hectare = 'HECTARE',
  Squaremeter = 'SQUAREMETER'
}

export type SmartVideo = {
  __typename?: 'SmartVideo';
  detailQuota?: Maybe<Array<Maybe<DetailQuota>>>;
  isAllowed?: Maybe<Scalars['Boolean']['output']>;
  totalQuota?: Maybe<Scalars['Int']['output']>;
};

export type SmartWebClient = {
  __typename?: 'SmartWebClient';
  uuid: Scalars['String']['output'];
};

export type SmartWebClientMetadataRequest = {
  /** Key-Value is "agent_uuids" | "organization_uuids" | etc */
  key: Scalars['String']['input'];
  /** List of UUIDs or strings as values */
  values: Array<Scalars['String']['input']>;
};

export type SmartWebClientResponse = {
  __typename?: 'SmartWebClientResponse';
  data?: Maybe<SmartWebClient>;
};

export enum SocialMediaPostStatus {
  Active = 'ACTIVE',
  Hidden = 'HIDDEN',
  Removed = 'REMOVED'
}

export enum SocialMediaPostType {
  Image = 'IMAGE',
  Video = 'VIDEO'
}

export enum SocialMediaType {
  Facebook = 'FACEBOOK',
  Instagram = 'INSTAGRAM',
  Linkedin = 'LINKEDIN',
  Tiktok = 'TIKTOK'
}

export enum SortShortList {
  HighestPrice = 'HIGHEST_PRICE',
  ListingNewest = 'LISTING_NEWEST',
  LowestPrice = 'LOWEST_PRICE',
  RecentAdded = 'RECENT_ADDED'
}

export enum SortUserDreamhome {
  LeastLikeCount = 'LEAST_LIKE_COUNT',
  MostLikeCount = 'MOST_LIKE_COUNT',
  RecentAdded = 'RECENT_ADDED',
  RecentUpdated = 'RECENT_UPDATED'
}

export enum SortVenueProvince {
  Alphabet = 'ALPHABET',
  LeastCity = 'LEAST_CITY'
}

export type SpamNumber = {
  __typename?: 'SpamNumber';
  createdTime: Scalars['Int']['output'];
  id: Scalars['Int']['output'];
  isRemoved: Scalars['Boolean']['output'];
  phoneNumber: Scalars['String']['output'];
  removedTime?: Maybe<Scalars['Int']['output']>;
  source?: Maybe<EnumSourceSpamNumbers>;
  updatedTime: Scalars['Int']['output'];
};

export type SpecialFlag = {
  __typename?: 'SpecialFlag';
  canDownloadBrochure?: Maybe<Scalars['Boolean']['output']>;
  hasNoFee?: Maybe<Scalars['Boolean']['output']>;
  isCobroke: Scalars['Boolean']['output'];
  isEnableBrochure?: Maybe<Scalars['Boolean']['output']>;
  isFavorite: Scalars['Boolean']['output'];
  isHave360?: Maybe<Scalars['Boolean']['output']>;
  isHavePromo?: Maybe<Scalars['Boolean']['output']>;
  isHaveVideo?: Maybe<Scalars['Boolean']['output']>;
  isHighlighted: Scalars['Boolean']['output'];
  isNoDownPayment?: Maybe<Scalars['Boolean']['output']>;
  isNoTax: Scalars['Boolean']['output'];
  isNpl: Scalars['Boolean']['output'];
  isOfficialPartner: Scalars['Boolean']['output'];
  isPreview?: Maybe<Scalars['Boolean']['output']>;
  isPrimaryProject: Scalars['Boolean']['output'];
  isSubunit: Scalars['Boolean']['output'];
  isUnderNjop: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
};

export type SpintaxWhitelistAgency = {
  __typename?: 'SpintaxWhitelistAgency';
  agency?: Maybe<Organization>;
  createdAt?: Maybe<Scalars['String']['output']>;
  originID?: Maybe<Scalars['String']['output']>;
  updatedAt?: Maybe<Scalars['String']['output']>;
};

export type StreetAttributesRequest = {
  /**
   * Additional metadata that is not used for filtering logic.
   * This field is intended for descriptive or contextual information only.
   * If the value needs to participate in filtering or search logic,
   * it should not be placed here.
   */
  additionalInfo?: InputMaybe<Scalars['Map']['input']>;
  /**
   * List of districts where this street exists, including the
   * approximate location (latitude/longitude) of the street
   * within each district.
   */
  districtPositions?: InputMaybe<Array<StreetDistrictPositionRequest>>;
  /**
   * Comma-separated list of alternative search terms or aliases
   * associated with this street.
   * Useful when a street is commonly known by shortened or informal names.
   * Example: "soekarno hatta, soeta"
   */
  query?: InputMaybe<Scalars['String']['input']>;
  /**
   * A unique slug representing this street in the URL structure.
   * If not provided, the system will automatically generate one based on
   * the street name, prefixed with the word "jalan".
   * Example:
   * - name: "Soekarno Hatta"
   * - slug (auto): "jalan-soekarno-hatta"
   * The slug must be unique to avoid URL collisions.
   */
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type StreetAttributesResponse = {
  __typename?: 'StreetAttributesResponse';
  additionalInfo?: Maybe<Scalars['Map']['output']>;
  /**
   * List of districts where this street exists, including the
   * approximate location (latitude/longitude) of the street
   * within each district.
   */
  districtPositions?: Maybe<Array<StreetDistrictPositionResponse>>;
  query?: Maybe<Scalars['String']['output']>;
  slug?: Maybe<Scalars['String']['output']>;
};

export type StreetDistrictPositionRequest = {
  /** The UUID of the district that contains this street. */
  districtUUID: Scalars['String']['input'];
  /** Approximate latitude of this street within the specified district. */
  latitude?: InputMaybe<Scalars['Float']['input']>;
  /** Approximate longitude of this street within the specified district. */
  longitude?: InputMaybe<Scalars['Float']['input']>;
};

export type StreetDistrictPositionResponse = {
  __typename?: 'StreetDistrictPositionResponse';
  districtUUID: Scalars['String']['output'];
  latitude?: Maybe<Scalars['Float']['output']>;
  longitude?: Maybe<Scalars['Float']['output']>;
};

export type SubUnit = {
  __typename?: 'SubUnit';
  name: Scalars['String']['output'];
  properties?: Maybe<Array<Maybe<Property>>>;
};

export type SubcriptionType = {
  __typename?: 'SubcriptionType';
  label?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['Int']['output']>;
};

export type SubmitTestimonialRequest = {
  agentUuid: Scalars['String']['input'];
  relationshipType: RelationshipType;
  testimoni: Scalars['String']['input'];
};

export type SubmitTestimonialResponse = {
  __typename?: 'SubmitTestimonialResponse';
  isSuccess: Scalars['Boolean']['output'];
  testifierName?: Maybe<Scalars['String']['output']>;
  testifierPhonenumber?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  testifierUserType: Scalars['Int']['output'];
  testifierUuid: Scalars['String']['output'];
};

export type SubscriptionProperty = {
  __typename?: 'SubscriptionProperty';
  parentSubscription?: Maybe<Scalars['String']['output']>;
  propertyUuid: Scalars['String']['output'];
  status: Scalars['Int']['output'];
  subscriptionTierId: Scalars['Int']['output'];
  time?: Maybe<Time>;
  usageCounter?: Maybe<Scalars['Int']['output']>;
  usageQuota?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
};

export type SuggestionAlias = {
  __typename?: 'SuggestionAlias';
  /** Comma separated value */
  aliases: Scalars['String']['output'];
  createdAt: Scalars['Int']['output'];
  /** Must be filled when type == `GROUPED` */
  labelType?: Maybe<SuggestionAliasLabelType>;
  relatedSuggestions?: Maybe<Array<RelatedSuggestionAlias>>;
  status: SuggestionAliasStatus;
  type: SuggestionAliasType;
  updatedAt: Scalars['Int']['output'];
  uuid: Scalars['String']['output'];
};

export enum SuggestionAliasLabelType {
  /** For showcasing `KOTA` */
  City = 'CITY',
  /** For showcasing `AREA` */
  District = 'DISTRICT',
  /** For showcasing `POI` */
  Poi = 'POI',
  /** For showcasing `WILAYAH` */
  Region = 'REGION'
}

export enum SuggestionAliasStatus {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE'
}

export enum SuggestionAliasType {
  Grouped = 'GROUPED',
  Synonym = 'SYNONYM'
}

export type SuggestionAttributes = {
  __typename?: 'SuggestionAttributes';
  additionalInfo?: Maybe<Scalars['Map']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  /**
   * Attributes specific to the commercial type
   * Present if kind is COMMERCIAL
   */
  commercialAttributes?: Maybe<CommercialAttributes>;
  country?: Maybe<ComplexReferenceLocationType>;
  firstLevel?: Maybe<Scalars['String']['output']>;
  firstOrder?: Maybe<Scalars['Int']['output']>;
  geoLocation?: Maybe<Scalars['String']['output']>;
  group?: Maybe<Scalars['String']['output']>;
  isNjop?: Maybe<Scalars['Boolean']['output']>;
  isPriceDrop?: Maybe<Scalars['Boolean']['output']>;
  /**
   * Toggle to show remaining units.
   * If `isShowRemainingUnit = true,
   * FE should display "Hampir habis terjual"
   */
  isShowRemainingUnit?: Maybe<Scalars['Boolean']['output']>;
  kind?: Maybe<Scalars['String']['output']>;
  poiSubType?: Maybe<PoiSubType>;
  poiType?: Maybe<PoiType>;
  priceListing?: Maybe<PriceListing>;
  propertyType?: Maybe<ComplexReferenceLocationType>;
  propertyTypeGroup?: Maybe<ComplexReferenceLocationType>;
  refId?: Maybe<Scalars['String']['output']>;
  resolution?: Maybe<Scalars['String']['output']>;
  searchRadius?: Maybe<Scalars['Float']['output']>;
  /**
   * Radius for project listings search (PDP).
   * The value is in kilometers.
   * For example, 10 means a 10 km radius.
   */
  searchRadiusPDP?: Maybe<Scalars['Float']['output']>;
  secondLevel?: Maybe<Scalars['String']['output']>;
  secondOrder?: Maybe<Scalars['Int']['output']>;
  slugFirstLevel?: Maybe<Scalars['String']['output']>;
  slugSecondLevel?: Maybe<Scalars['String']['output']>;
  slugThirdLevel?: Maybe<Scalars['String']['output']>;
  thirdLevel?: Maybe<Scalars['String']['output']>;
  thirdOrder?: Maybe<Scalars['String']['output']>;
};

export enum SuggestionKind {
  ApartmentVenue = 'APARTMENT_VENUE',
  Commercial = 'COMMERCIAL',
  Developer = 'DEVELOPER',
  Location = 'LOCATION',
  Poi = 'POI',
  Property = 'PROPERTY',
  Venue = 'VENUE',
  Villa = 'VILLA'
}

export type SuggestionNearestResult = {
  __typename?: 'SuggestionNearestResult';
  count: Scalars['Int']['output'];
  filterEncoded: Scalars['String']['output'];
  location?: Maybe<Location>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
  text: Scalars['String']['output'];
};

export type SuggestionResponse = {
  __typename?: 'SuggestionResponse';
  /**
   * Attributes specific to the commercial type
   * Present if kind is COMMERCIAL
   */
  commercialAttributes?: Maybe<CommercialAttributes>;
  createdTime: Scalars['Int']['output'];
  description?: Maybe<Scalars['String']['output']>;
  kind: SuggestionKind;
  name: Scalars['String']['output'];
  originId?: Maybe<Scalars['String']['output']>;
  poiAttributes?: Maybe<PoiAttributes>;
  status?: Maybe<EnumSuggestionStatus>;
  streetAttributes?: Maybe<StreetAttributesResponse>;
  updatedTime?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
  villaAttributes?: Maybe<VillaAttributes>;
};

export type SuggestionResult = {
  __typename?: 'SuggestionResult';
  additionalFlags?: Maybe<Array<Flag>>;
  /**
   * This field is not really alias per se, but more like a suggestion that is related to the main suggestion
   * Example:
   * - When user search for "tangsel", the main suggestion is "Tangerang Selatan", so every locations and pois that are related to "Tangerang Selatan" will be shown here
   */
  alias_words?: Maybe<Array<Scalars['String']['output']>>;
  attributes?: Maybe<SuggestionAttributes>;
  block?: Maybe<ComplexReferenceLocationType>;
  boundary?: Maybe<Array<LocationMapResult>>;
  building?: Maybe<Basic>;
  buildingV2?: Maybe<ComplexReferenceLocationType>;
  /**
   * Only show when kind = `LOCATION` and location_type as group
   * Example"
   * - When user search for "jabodetabek", the childrens should be "Jakarta", "Bogor", "Depok", "Tangerang", "Bekasi"
   */
  childrens?: Maybe<Array<ChildSuggestionResult>>;
  city?: Maybe<Basic>;
  description?: Maybe<Scalars['String']['output']>;
  district?: Maybe<Basic>;
  estate?: Maybe<Basic>;
  iconId?: Maybe<Scalars['Int']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  /**
   * only for suggestion with kind = PROPERTY
   * if true, the listing is deprioritized in search results
   */
  isDeprioritize?: Maybe<Scalars['Boolean']['output']>;
  isViolated?: Maybe<Scalars['Boolean']['output']>;
  kind: SuggestionKind;
  label: Scalars['String']['output'];
  labels?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  latitude?: Maybe<Scalars['Float']['output']>;
  level?: Maybe<Scalars['Int']['output']>;
  locationType?: Maybe<Scalars['Int']['output']>;
  longitude?: Maybe<Scalars['Float']['output']>;
  /**
   * This field will contains marketer type information for suggestions
   * with kind = PROPERTY and specialFlag.IsPrimaryProject = true
   * refer to MarketerType on Users (Developer)
   */
  marketerType?: Maybe<MarketerType>;
  name?: Maybe<Scalars['String']['output']>;
  originId?: Maybe<Scalars['String']['output']>;
  /**
   * Represents one possible parent hierarchy for this suggestion.
   * Some location types — especially `STREET` — can belong to multiple
   * administrative hierarchies. For example, a street name may exist in
   * more than one district or even in multiple cities. Each entry in this
   * list describes one complete hierarchy path.
   */
  parents?: Maybe<Array<LocationHierarchy>>;
  portalId: Scalars['Int']['output'];
  postalCode?: Maybe<Basic>;
  price?: Maybe<FormattedValue>;
  priceDrop?: Maybe<PriceDropAttributes>;
  primaryPropertyCounts?: Maybe<Scalars['Map']['output']>;
  propertyCounts?: Maybe<Scalars['Map']['output']>;
  propertyType?: Maybe<Scalars['Int']['output']>;
  propertyTypes?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
  province?: Maybe<Basic>;
  /** A slug used as part of the new LDP URL structure. */
  slug?: Maybe<Scalars['String']['output']>;
  specialFlag?: Maybe<SpecialFlag>;
  street?: Maybe<Basic>;
  subTitle: Scalars['String']['output'];
  text?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  unit?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
  village?: Maybe<Basic>;
  weight?: Maybe<Scalars['Int']['output']>;
};

export type SumAggregationRequest = {
  field: EnumAggregationField;
};

export type SumAggregationResponse = {
  __typename?: 'SumAggregationResponse';
  field: EnumAggregationField;
  results: Scalars['Float']['output'];
};

export enum SyncAction {
  CreateOnly = 'CREATE_ONLY',
  CreateUpdateRemove = 'CREATE_UPDATE_REMOVE',
  UpdateRemove = 'UPDATE_REMOVE'
}

export type SyncListingRequest = {
  isPrimary: Scalars['Boolean']['input'];
  portalId: Scalars['Int']['input'];
  propertyOriginIds: Array<Scalars['String']['input']>;
  syncAction: SyncAction;
};

export type SyncListingResponse = {
  __typename?: 'SyncListingResponse';
  failedPropertyIds?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  stacktrace?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  successPropertyIds?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type TermAggregationRequest = {
  excludeKeys?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  field: EnumAggregationField;
  isAscOrder?: InputMaybe<Scalars['Boolean']['input']>;
  nestedFilters?: InputMaybe<Array<InputMaybe<NestedFilterInput>>>;
  nestedPath?: InputMaybe<Scalars['String']['input']>;
  size?: InputMaybe<Scalars['Int']['input']>;
  topHitsConfig?: InputMaybe<TopHitsConfigInput>;
};

export type TermAggregationResponse = {
  __typename?: 'TermAggregationResponse';
  field: EnumAggregationField;
  results?: Maybe<Array<Maybe<TermResult>>>;
};

export type TermResult = {
  __typename?: 'TermResult';
  count: Scalars['Int']['output'];
  key: Scalars['String']['output'];
};

export type Testifier = {
  __typename?: 'Testifier';
  name: Scalars['String']['output'];
  originId?: Maybe<Scalars['String']['output']>;
  photoProfile?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userType: Scalars['Int']['output'];
  uuid: Scalars['String']['output'];
};

export type Testimonial = {
  __typename?: 'Testimonial';
  agentUuid: Scalars['String']['output'];
  createdTime: Scalars['Int']['output'];
  /**
   * Details of the testifier (the person who gave the testimonial).
   * Set as a resolver
   */
  detailTestifier?: Maybe<Testifier>;
  /** Formatted creation time of the testimonial (e.g., "12 December 2024"). */
  formmatedCreatedTime: Scalars['String']['output'];
  /**
   * Read status of the testimonial.
   * Only returned if an Authorization token is provided.
   */
  isRead?: Maybe<Scalars['Boolean']['output']>;
  /**
   * Visibility status of the testimonial.
   * Only returned if an Authorization token is provided.
   */
  isVisible?: Maybe<Scalars['Boolean']['output']>;
  relationshipType: RelationshipType;
  testifierUuid: Scalars['String']['output'];
  testimoni: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type TestimonialProject = {
  __typename?: 'TestimonialProject';
  ctaText?: Maybe<Scalars['String']['output']>;
  ctaType?: Maybe<Scalars['String']['output']>;
  highlightScript?: Maybe<Scalars['String']['output']>;
  profileUrl: Scalars['String']['output'];
  subHeading: Scalars['String']['output'];
  thumbnailUrl: Scalars['String']['output'];
  title: Scalars['String']['output'];
  videoUrl: Scalars['String']['output'];
};

export type TieredPeriod = {
  __typename?: 'TieredPeriod';
  endPeriod: Scalars['Int']['output'];
  order: Scalars['Int']['output'];
  rate: Scalars['Float']['output'];
  startPeriod: Scalars['Int']['output'];
};

export type TieredPeriodInput = {
  endPeriod: Scalars['Int']['input'];
  order: Scalars['Int']['input'];
  rate: Scalars['Float']['input'];
  startPeriod: Scalars['Int']['input'];
};

export type Time = {
  __typename?: 'Time';
  created: Scalars['Int']['output'];
  expire: Scalars['Int']['output'];
  posted: Scalars['Int']['output'];
  published: Scalars['Int']['output'];
  removed: Scalars['Int']['output'];
  soldAt: Scalars['Int']['output'];
  updated: Scalars['Int']['output'];
};

export type TopHitsConfigInput = {
  size?: InputMaybe<Scalars['Int']['input']>;
  sourceExcludes?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  sourceIncludes?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type TranslateShortenedUrlRequest = {
  shortenedURL: Scalars['String']['input'];
};

export type TranslateShortenedUrlResponse = {
  __typename?: 'TranslateShortenedURLResponse';
  fullURL: Scalars['String']['output'];
};

export type TravelEstimationResult = {
  __typename?: 'TravelEstimationResult';
  distance: FormattedValue;
  duration: FormattedValue;
  originId: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type TriangleInput = {
  /** Sisi A dalam meter */
  sideA: Scalars['Float']['input'];
  /** Sisi B dalam meter */
  sideB: Scalars['Float']['input'];
  /** Sisi C dalam meter */
  sideC: Scalars['Float']['input'];
};

/** Error detail untuk validasi triangle */
export type TriangleValidationError = {
  __typename?: 'TriangleValidationError';
  /** Detail error message */
  message: Scalars['String']['output'];
  /** Nomor segitiga yang error (1-based) */
  triangleNumber: Scalars['Int']['output'];
};

export type UnhideListingRequest = {
  propertyOriginId: Scalars['String']['input'];
};

export type UnhideListingResponse = {
  __typename?: 'UnhideListingResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type UniqueFeature = {
  __typename?: 'UniqueFeature';
  featureDescription: Scalars['String']['output'];
  featureImageUrl: Scalars['String']['output'];
  featureTitle: Scalars['String']['output'];
};

export type UnlinkAgentAwardResponse = {
  __typename?: 'UnlinkAgentAwardResponse';
  data?: Maybe<LinkAwardResponse>;
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type UnlinkAwardRequest = {
  removedBy: Scalars['String']['input'];
  uuid: Scalars['String']['input'];
};

export type UnregisterProject = {
  __typename?: 'UnregisterProject';
  developerId?: Maybe<Scalars['Int']['output']>;
  developerName?: Maybe<Scalars['String']['output']>;
  projectName?: Maybe<Scalars['String']['output']>;
};

export type UpdateMortgageByAgentRequest = {
  status?: InputMaybe<EnumStatusConsumerMortgage>;
  userBankAccountUuid: Scalars['String']['input'];
  uuid: Scalars['String']['input'];
};

export type UpdateMortgageByAgentResponse = {
  __typename?: 'UpdateMortgageByAgentResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type UpdatePrimaryAbsoluteSlotConfigRequest = {
  /**
   * The type of page for which the configuration is requested.
   * If not provided, the default is SRP (Search Results Page).
   * Possible values are:
   * - SRP: Search Results Page
   * - POI: Point of Interest Page
   *
   * Others will be ignored and treated as SRP.
   */
  pageType?: InputMaybe<PageType>;
  slots: Array<Scalars['Int']['input']>;
};

export type UpdatePrimaryAbsoluteSlotConfigResponse = {
  __typename?: 'UpdatePrimaryAbsoluteSlotConfigResponse';
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type UpdateSavedSearchRequest = {
  lastVisit: Scalars['Int']['input'];
  /** Whether notifications are enabled for this saved search. */
  notificationEnable?: InputMaybe<Scalars['Boolean']['input']>;
  title: Scalars['String']['input'];
  /**
   * The URL of the Search Results Page (SRP) corresponds to this saved search.
   * This URL represents the specific search criteria, including filters such as location, price range, property type, and other parameters.
   * It allows users to revisit the search results based on their saved preferences.
   * This URL is also used in the "New Alert Listing" email notification.
   * When users receive an email about new listings matching their saved search,
   * clicking the button in the email will redirect them to this SRP page.
   * Example: 'https://www.rumah123.com/jual/cari/?bathroom=1&bedroom=2&location=biak-numfor,biak-barat'
   */
  urlSRP?: InputMaybe<Scalars['String']['input']>;
  uuid: Scalars['String']['input'];
};

export type UpdateSavedSearchResponse = {
  __typename?: 'UpdateSavedSearchResponse';
  isSuccess?: Maybe<Scalars['Boolean']['output']>;
  savedSearch?: Maybe<SavedSearch>;
};

export type UpdateTesimonialVisibility = {
  isVisible: Scalars['Boolean']['input'];
  uuid: Scalars['String']['input'];
};

export type UpdateTestimonialsVisibilityRequest = {
  testimonials?: InputMaybe<Array<InputMaybe<UpdateTesimonialVisibility>>>;
};

export type UpdateTestimonialsVisibilityResponse = {
  __typename?: 'UpdateTestimonialsVisibilityResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type UpdateUserBankAccountRequest = {
  bank?: InputMaybe<Scalars['String']['input']>;
  bankAccountName?: InputMaybe<Scalars['String']['input']>;
  bankAccountNumber?: InputMaybe<Scalars['String']['input']>;
  isDefault: Scalars['Boolean']['input'];
  originId: Scalars['String']['input'];
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateUserBankAccountResponse = {
  __typename?: 'UpdateUserBankAccountResponse';
  isSuccess: Scalars['Boolean']['output'];
};

export type UpdateUserDreamhomeRequest = {
  consent?: InputMaybe<Scalars['Boolean']['input']>;
  data: Scalars['String']['input'];
  uuid: Scalars['String']['input'];
};

export type UpdateUserDreamhomeResponse = {
  __typename?: 'UpdateUserDreamhomeResponse';
  isSuccess: Scalars['Boolean']['output'];
  userDreamhome?: Maybe<UserDreamhome>;
};

export type User = {
  __typename?: 'User';
  address?: Maybe<Scalars['String']['output']>;
  /** The aggregated data of city specialists, resolved based on the user's UUID. */
  aggCitySpecialist?: Maybe<Array<AggCitySpecialist>>;
  /** The aggregated data of property specialists, resolved based on the user's UUID. */
  aggPropertySpecialist?: Maybe<Array<AggPropertySpecialist>>;
  alias: Scalars['String']['output'];
  attributes?: Maybe<UserAttributes>;
  contacts?: Maybe<Array<Maybe<ContactInfo>>>;
  description?: Maybe<Scalars['String']['output']>;
  instanceInfo?: Maybe<InstanceInfo>;
  /** The summary statistics for listings, resolved based on the user's UUID. */
  listingStatsSummary?: Maybe<ListingStatsSummary>;
  marketerType?: Maybe<MarketerType>;
  medias?: Maybe<Array<Maybe<Media>>>;
  name: Scalars['String']['output'];
  organization?: Maybe<Organization>;
  originId: Scalars['String']['output'];
  originUsername?: Maybe<Scalars['String']['output']>;
  portalId: Scalars['Int']['output'];
  properties?: Maybe<Array<PropertyDetail>>;
  subscription?: Maybe<UserSubscription>;
  time?: Maybe<Time>;
  totalListing?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  userType: Scalars['Int']['output'];
  username: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};


export type UserMediasArgs = {
  filter?: InputMaybe<MediaFilter>;
};

export type UserAgentLike = {
  __typename?: 'UserAgentLike';
  agentUuid: Scalars['String']['output'];
  createdTime: Scalars['Int']['output'];
  uuid: Scalars['String']['output'];
  visitorUuid: Scalars['String']['output'];
};

export type UserAttributes = {
  __typename?: 'UserAttributes';
  NIB?: Maybe<FormattedValue>;
  agentAwards?: Maybe<Array<Maybe<AgentAward>>>;
  areaSpecialist?: Maybe<Array<Scalars['String']['output']>>;
  ceaRegNo?: Maybe<FormattedValue>;
  colorId?: Maybe<Scalars['String']['output']>;
  connected3rdPartyAccounts?: Maybe<Connected3rdPartyAccounts>;
  galleries?: Maybe<Array<Maybe<UserGallery>>>;
  handpicked3rdPartyAccountPosts?: Maybe<Array<Maybe<Handpicked3rdPartyAccountPost>>>;
  handpickedListings?: Maybe<Array<Maybe<HandpickedListing>>>;
  isHomeOwner: Scalars['Boolean']['output'];
  isVerified?: Maybe<Scalars['Boolean']['output']>;
  languages?: Maybe<Array<Scalars['String']['output']>>;
  likeStatsSummary?: Maybe<LikeStatsSummary>;
  organizationNIB?: Maybe<FormattedValue>;
  propertySpecialist?: Maybe<Array<Scalars['String']['output']>>;
  socialMedia: AgentSocialMedia;
  templateId?: Maybe<Scalars['String']['output']>;
};

export type UserBankAccountsResponse = {
  __typename?: 'UserBankAccountsResponse';
  bank?: Maybe<Scalars['String']['output']>;
  bankAccountName?: Maybe<Scalars['String']['output']>;
  bankAccountNumber?: Maybe<Scalars['String']['output']>;
  createdDate: Scalars['String']['output'];
  isDefault: Scalars['Boolean']['output'];
  originId: Scalars['String']['output'];
  updatedDate?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export type UserDreamhome = {
  __typename?: 'UserDreamhome';
  consent: Scalars['Boolean']['output'];
  data?: Maybe<Scalars['String']['output']>;
  likeCount: Scalars['Int']['output'];
  likedByMe: Scalars['Boolean']['output'];
  time?: Maybe<Time>;
  userUuid?: Maybe<Scalars['String']['output']>;
  uuid?: Maybe<Scalars['String']['output']>;
};

export type UserGallery = {
  __typename?: 'UserGallery';
  caption?: Maybe<Scalars['String']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  uploadDate?: Maybe<Scalars['String']['output']>;
};

export type UserSubscription = {
  __typename?: 'UserSubscription';
  status: Scalars['Int']['output'];
  subscriptionTierId: Scalars['Int']['output'];
  time?: Maybe<Time>;
  type?: Maybe<SubcriptionType>;
};

export type ValuationData = {
  __typename?: 'ValuationData';
  buildingValuationPerSquareMeter?: Maybe<PriceMini>;
  cityUuid?: Maybe<Scalars['String']['output']>;
  districtUuid?: Maybe<Scalars['String']['output']>;
  landValuationPerSquareMeter?: Maybe<PriceMini>;
  marketPrice?: Maybe<PriceMini>;
  savingsAgainstMarket?: Maybe<PriceMini>;
};

export type VariantBedroomSizeTypeRequest = {
  size: Scalars['Int']['input'];
  values: Array<BedroomType>;
};

export type VariantBuildingSizeTypeRequest = {
  size: Scalars['Int']['input'];
  values: Array<BuildingSizeType>;
};

export type VariantFacilityRequest = {
  enable: Scalars['Boolean']['input'];
  size: Scalars['Int']['input'];
};

export type VariantFurnishTypeRequest = {
  enable: Scalars['Boolean']['input'];
  size: Scalars['Int']['input'];
};

export type VariantKeywordQueryRequest = {
  size: Scalars['Int']['input'];
  values: Array<Scalars['String']['input']>;
};

export type VariantTypeResult = {
  __typename?: 'VariantTypeResult';
  from?: Maybe<Scalars['Int']['output']>;
  key: Scalars['String']['output'];
  locations: Array<ChildLocationWithVariantResult>;
  to?: Maybe<Scalars['Int']['output']>;
};

export type VariantsRequest = {
  bedroomSizeType: VariantBedroomSizeTypeRequest;
  buildingSizeType: VariantBuildingSizeTypeRequest;
  facility: VariantFacilityRequest;
  furnishType: VariantFurnishTypeRequest;
  keywordQuery: VariantKeywordQueryRequest;
};

export type VariantsResponse = {
  __typename?: 'VariantsResponse';
  bedroomSizeType: Array<VariantTypeResult>;
  buildingSizeType: Array<VariantTypeResult>;
  facility: Array<VariantTypeResult>;
  furnishType: Array<VariantTypeResult>;
  keywordQuery: Array<VariantTypeResult>;
};

export type Venue = {
  __typename?: 'Venue';
  address?: Maybe<Scalars['String']['output']>;
  cityId: Scalars['String']['output'];
  districtId: Scalars['String']['output'];
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
  originId: Scalars['String']['output'];
  provinceId: Scalars['String']['output'];
  status: EnumVenueStatus;
  venueName: Scalars['String']['output'];
  venueType: EnumVenueType;
};

export type VenueGroupInLocationWithPropertyRequest = {
  locationType: EnumLocationType;
  locationUuid: Scalars['String']['input'];
  portalID: Scalars['Int']['input'];
  priceType: EnumPriceType;
  propertyType: Scalars['Int']['input'];
};

export type VenueGroupInLocationWithPropertyResponse = {
  __typename?: 'VenueGroupInLocationWithPropertyResponse';
  location?: Maybe<Location>;
  priceType: FormattedValue;
  propertyType: FormattedValue;
  venueGroup?: Maybe<Array<Maybe<VenueGroupResponse>>>;
};

export type VenueGroupResponse = {
  __typename?: 'VenueGroupResponse';
  key?: Maybe<FormattedValue>;
  text: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type VerifyOtpRequest = {
  code: Scalars['String']['input'];
  requestId: Scalars['String']['input'];
  type?: InputMaybe<EnumTypeOtp>;
};

export type VerifyOtpResponse = {
  __typename?: 'VerifyOtpResponse';
  isSuccess: Scalars['Boolean']['output'];
  requestId: Scalars['String']['output'];
};

export type VersionRequest = {
  platform: Scalars['String']['input'];
  portalId: Scalars['Int']['input'];
};

export type VersionResponse = {
  __typename?: 'VersionResponse';
  isForceUpdate: Scalars['Boolean']['output'];
  platform: Scalars['String']['output'];
  portalId: Scalars['Int']['output'];
  version: Scalars['String']['output'];
};

/**
 * Single video highlight item.
 *
 * This type represents metadata only.
 * Actual playback behavior is handled by frontend.
 */
export type VideoHighlight = {
  __typename?: 'VideoHighlight';
  /**
   * Video duration in ISO 8601 duration format.
   *
   * Example:
   * - "PT2M35S"
   */
  duration?: Maybe<Scalars['String']['output']>;
  /**
   * Published time of the video in RFC 3339 format.
   *
   * Example:
   * - "2025-01-10T08:30:00Z"
   */
  publishedAt: Scalars['String']['output'];
  /** Video platform source. */
  sourceType: Scalars['String']['output'];
  /**
   * Thumbnail image URL.
   *
   * Can be displayed directly in UI.
   */
  thumbnailUrl: Scalars['String']['output'];
  /**
   * Video title.
   *
   * This value is provided as-is from the source.
   */
  title: Scalars['String']['output'];
  /**
   * Full URL to open the video on the source platform.
   *
   * Frontend should use this URL for navigation or embed.
   */
  url: Scalars['String']['output'];
  /**
   * Unique video identifier from the source platform.
   *
   * Example (YouTube):
   * - "dQw4w9WgXcQ"
   */
  videoId: Scalars['String']['output'];
};

/**
 * Video highlights section related to the location.
 *
 * This section contains a list of video snapshots
 * and does not include any playback or time-based logic.
 */
export type VideoHighlightsSection = {
  __typename?: 'VideoHighlightsSection';
  /**
   * List of highlighted videos.
   *
   * Ordering is defined by backend snapshot
   * (usually based on recency or relevance).
   */
  items: Array<VideoHighlight>;
  /** Information about the video data source. */
  source: ContentSource;
};

export type VillaAttributes = {
  __typename?: 'VillaAttributes';
  additionalInfo?: Maybe<Scalars['Map']['output']>;
  latitude?: Maybe<Scalars['Float']['output']>;
  locationUUID: Scalars['String']['output'];
  longitude?: Maybe<Scalars['Float']['output']>;
  query?: Maybe<Scalars['String']['output']>;
  slug: Scalars['String']['output'];
};

export type VillaAttributesInput = {
  additionalInfo?: InputMaybe<Scalars['Map']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  locationUUID: Scalars['String']['input'];
  longitude?: InputMaybe<Scalars['Float']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
  slug: Scalars['String']['input'];
};

export type VillaLocation = {
  __typename?: 'VillaLocation';
  name: Scalars['String']['output'];
  originId: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

/** Standardized weather condition enum used for UI icon mapping */
export enum WeatherCondition {
  Clear = 'CLEAR',
  Cloudy = 'CLOUDY',
  Fog = 'FOG',
  Haze = 'HAZE',
  HeavyRain = 'HEAVY_RAIN',
  LightRain = 'LIGHT_RAIN',
  Overcast = 'OVERCAST',
  PartlyCloudy = 'PARTLY_CLOUDY',
  Rain = 'RAIN',
  Thunderstorm = 'THUNDERSTORM'
}

/**
 * Weather forecast data for a single calendar day.
 *
 * IMPORTANT:
 * - This type does NOT contain daily summary fields
 * such as condition or temperature.
 * - Frontend must derive the displayed daily condition
 * from the hourly data.
 */
export type WeatherDailyForecast = {
  __typename?: 'WeatherDailyForecast';
  /**
   * Forecast date in RFC 3339 full-date format.
   *
   * Format: YYYY-MM-DD
   * Example: "2025-11-19"
   */
  date: Scalars['String']['output'];
  /**
   * Hourly weather forecast data for this day.
   *
   * Frontend should select the hourly entry
   * closest to the user's local access time
   * when displaying daily cards or highlights.
   */
  hourly: Array<WeatherHourlyForecast>;
  /** Day of week label for display purposes. */
  label: DayOfWeek;
};

/**
 * Weather forecast section for a specific location.
 *
 * IMPORTANT NOTES FOR FRONTEND:
 * - This section is snapshot-based.
 * - Backend does NOT determine which hour is 'current'.
 * - Backend does NOT aggregate hourly data into daily summaries.
 * - Frontend must decide which hourly data to display
 * based on the user's local time.
 */
export type WeatherForecastSection = {
  __typename?: 'WeatherForecastSection';
  /**
   * List of daily weather forecasts.
   *
   * Each day contains FULL hourly forecast data.
   * There is NO 'daily summary' provided by backend.
   */
  daily: Array<WeatherDailyForecast>;
  /** Data source information. */
  source: ContentSource;
};

/**
 * Hourly weather forecast entry.
 *
 * This is the smallest and most accurate unit of weather data
 * provided by the backend.
 */
export type WeatherHourlyForecast = {
  __typename?: 'WeatherHourlyForecast';
  /**
   * Normalized weather condition at this hour.
   *
   * IMPORTANT:
   * - This enum represents the weather condition ONLY.
   * - Day/night handling must be derived by frontend using time.
   */
  condition: WeatherCondition;
  /** Relative humidity in percentage (%) at this hour. */
  humidity?: Maybe<Scalars['Int']['output']>;
  /** Temperature in Celsius (°C) at this hour. */
  temperature?: Maybe<Scalars['Float']['output']>;
  /**
   * Time label for this hourly forecast.
   *
   * Format:
   * - "HH:mm" (24-hour format), e.g. "16:00"
   */
  time: Scalars['String']['output'];
  /** Visibility in kilometers (km) at this hour. */
  visibility?: Maybe<Scalars['Float']['output']>;
  /** Wind direction in degrees (0-360) at this hour. */
  windDirection?: Maybe<Scalars['Float']['output']>;
  /** Wind speed in kilometers per hour (km/h) at this hour. */
  windSpeed?: Maybe<Scalars['Float']['output']>;
};

export type AttributeResponse = {
  __typename?: 'attributeResponse';
  attributeType: Scalars['String']['output'];
  count: Scalars['Int']['output'];
  label: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type DeleteSpintaxWhitelistAgencyRequest = {
  /** OriginID of Agency is required when deleting an existing award. */
  originID?: InputMaybe<Scalars['String']['input']>;
};

export type DeleteSpintaxWhitelistAgencyResponse = {
  __typename?: 'deleteSpintaxWhitelistAgencyResponse';
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type PrefixProperty = {
  __typename?: 'prefixProperty';
  count: Scalars['Int']['output'];
  name: Scalars['String']['output'];
};
