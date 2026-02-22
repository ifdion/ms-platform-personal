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

export type AeContact = {
  __typename?: 'AEContact';
  email: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  whatsapp: Scalars['String']['output'];
};

export type AccountExecutive = {
  __typename?: 'AccountExecutive';
  contact: AeContact;
  fullName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  photo: Scalars['String']['output'];
  type: Scalars['String']['output'];
};

export type ActivateBoosterResponse = {
  __typename?: 'ActivateBoosterResponse';
  code: Scalars['Int']['output'];
  data?: Maybe<Array<Maybe<DepthListingInfo>>>;
  message?: Maybe<Scalars['String']['output']>;
};

export type AdditionalDescription = {
  Atmosphere?: InputMaybe<Array<Scalars['String']['input']>>;
  FinancialAspects?: InputMaybe<Array<Scalars['String']['input']>>;
  LandConditions?: InputMaybe<Array<Scalars['String']['input']>>;
  LocationCharacteristics?: InputMaybe<Array<Scalars['String']['input']>>;
  MostPopular?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type AdsActivationConfig = {
  __typename?: 'AdsActivationConfig';
  autoExtendStatus: Scalars['Boolean']['output'];
  extendAt?: Maybe<Scalars['String']['output']>;
  extendUntil?: Maybe<Scalars['String']['output']>;
  id: Scalars['Int']['output'];
  lastActivation: Scalars['String']['output'];
  reason: Scalars['String']['output'];
};

export type AdsActivationHistory = {
  __typename?: 'AdsActivationHistory';
  activationDate: Scalars['String']['output'];
  expiredDateAfter: Scalars['String']['output'];
  expiredDateBefore: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  type: ListingActivationType;
};

export type AdsImageV2 = {
  imageTagDetail?: InputMaybe<GlobalParam>;
  imageTagId?: InputMaybe<Scalars['Int']['input']>;
  order: Scalars['Int']['input'];
  sourceId: Source;
  url: Scalars['String']['input'];
};

export type AdsImageV2Parsed = {
  __typename?: 'AdsImageV2Parsed';
  imageTagDetail?: Maybe<GlobalParamParsed>;
  imageTagId?: Maybe<Scalars['Int']['output']>;
  order: Scalars['Int']['output'];
  sourceId: Source;
  url: Scalars['String']['output'];
};

export enum AdsRepostBucket {
  Basic = 'BASIC',
  Featured = 'FEATURED',
  Premier = 'PREMIER'
}

export enum AdsRepostStatus {
  Invalid = 'INVALID',
  InBucket = 'IN_BUCKET',
  OutOfBucket = 'OUT_OF_BUCKET'
}

export type AdsVideoV2 = {
  order?: InputMaybe<Scalars['Int']['input']>;
  sourceId?: InputMaybe<Source>;
  tagDetail?: InputMaybe<GlobalParam>;
  tagId?: InputMaybe<Scalars['Int']['input']>;
  url: Scalars['String']['input'];
};

export type AdsVideoV2Parsed = {
  __typename?: 'AdsVideoV2Parsed';
  order?: Maybe<Scalars['Int']['output']>;
  sourceId?: Maybe<Source>;
  tagDetail?: Maybe<GlobalParamParsed>;
  tagId?: Maybe<Scalars['Int']['output']>;
  url: Scalars['String']['output'];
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

export type AgentAwardV2 = {
  __typename?: 'AgentAwardV2';
  awardName: Scalars['String']['output'];
  awardType?: Maybe<EnumAwardType>;
  emblemUrl: Scalars['String']['output'];
  location?: Maybe<AgentAwardLocation>;
  /** The award period in YYYY-MM-DD format, e.g., 2025-01-31. */
  period?: Maybe<Scalars['String']['output']>;
  rank: Scalars['Int']['output'];
};

export type AgentAwards = {
  __typename?: 'AgentAwards';
  other: Array<Scalars['String']['output']>;
  rumah123: Array<Scalars['String']['output']>;
};

export type AgentListingSummary = {
  __typename?: 'AgentListingSummary';
  avgPrice: Scalars['String']['output'];
  latests: Array<Property>;
  rangePrice: RangePrice;
  sold: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export enum AgentType {
  Inhouse = 'INHOUSE',
  NonInhouse = 'NON_INHOUSE'
}

export type Aggregation = {
  __typename?: 'Aggregation';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  value: Scalars['Int']['output'];
};

export type AreaSpecialist = {
  __typename?: 'AreaSpecialist';
  agent: User;
  organization: Organization;
};

export type Article = {
  __typename?: 'Article';
  category: Scalars['String']['output'];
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

export type AutoRepost = {
  __typename?: 'AutoRepost';
  endDate: Scalars['String']['output'];
  groupId: Scalars['Int']['output'];
  groupName: Scalars['String']['output'];
  hasDeductionFail: Scalars['Boolean']['output'];
  label: Scalars['String']['output'];
};

export type AutoRepostConfig = {
  __typename?: 'AutoRepostConfig';
  pagePositionMaxPerDay?: Maybe<Scalars['Int']['output']>;
  pagePositionPage?: Maybe<Scalars['Int']['output']>;
  scheduleDaysOfWeek?: Maybe<Array<DayOfWeek>>;
  type: AutoRepostType;
};

export type AutoRepostFilter = {
  labelName?: InputMaybe<Scalars['String']['input']>;
  pagePositionPage?: InputMaybe<Scalars['Int']['input']>;
  scheduleDayOfWeek?: InputMaybe<Array<DayOfWeek>>;
  type?: InputMaybe<AutoRepostType>;
};

export enum AutoRepostType {
  All = 'ALL',
  ByPagePosition = 'BY_PAGE_POSITION',
  BySchedule = 'BY_SCHEDULE'
}

export type AutoSuggestionRequest = {
  keyword: Scalars['String']['input'];
  projectID: Scalars['Int']['input'];
};

export type AutoSuggestionResponse = {
  __typename?: 'AutoSuggestionResponse';
  icon: Scalars['String']['output'];
  id: Scalars['String']['output'];
  label: Scalars['String']['output'];
  type: AutoSuggestionType;
};

export enum AutoSuggestionType {
  Agent = 'AGENT',
  Brand = 'BRAND',
  Company = 'COMPANY'
}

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

export type BankCampaignCtaInput = {
  bankLogo: Scalars['String']['input'];
  bankName: Scalars['String']['input'];
  /** Branding colors used in the campaign (for background/button theming) */
  color?: InputMaybe<BankColorInput>;
  /** CTA type selection: enquiry form or redirection link */
  ctaType: BankCtaKind;
  /** Optional: the Strapi bank ID */
  id?: InputMaybe<Scalars['String']['input']>;
  /** Optional redirect URL (used only if ctaType = REDIRECTION) */
  redirectUrl?: InputMaybe<Scalars['String']['input']>;
  /** Optional variant texts for desktop and msite */
  textDesktop?: InputMaybe<Scalars['String']['input']>;
  textMsite?: InputMaybe<Scalars['String']['input']>;
};

/** Represents main and secondary brand colors of a bank. */
export type BankColor = {
  __typename?: 'BankColor';
  /** Main branding color, e.g. primary bank color */
  main?: Maybe<Scalars['String']['output']>;
  /** Secondary accent color */
  secondary?: Maybe<Scalars['String']['output']>;
};

/** Input variants for mutation below */
export type BankColorInput = {
  main?: InputMaybe<Scalars['String']['input']>;
  secondary?: InputMaybe<Scalars['String']['input']>;
};

export type Basic = {
  __typename?: 'Basic';
  id: Scalars['String']['output'];
  label: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export enum BathroomType {
  Inside = 'INSIDE',
  Outside = 'OUTSIDE'
}

export enum BedType {
  DoubleBed = 'DOUBLE_BED',
  KingBed = 'KING_BED',
  QueenBed = 'QUEEN_BED',
  SingleBed = 'SINGLE_BED',
  TwinBed = 'TWIN_BED'
}

export enum BoosterFilter {
  Featured = 'FEATURED',
  Premier = 'PREMIER',
  TopProperty = 'TOP_PROPERTY'
}

export type BoosterInfo = {
  __typename?: 'BoosterInfo';
  featured: BoosterTypeInfo;
  premier: BoosterTypeInfo;
};

export type BoosterPrice = {
  __typename?: 'BoosterPrice';
  tier?: Maybe<PriceTier>;
  unit?: Maybe<Scalars['String']['output']>;
};

export type BoosterPurchase = {
  __typename?: 'BoosterPurchase';
  expiredDate: Scalars['String']['output'];
  isNearExpiry: Scalars['Boolean']['output'];
  purchasedDate: Scalars['String']['output'];
  quantity: Scalars['Int']['output'];
};

export type BoosterRecommendation = {
  __typename?: 'BoosterRecommendation';
  depth: DepthRecommendationType;
  depthDuration: DepthDuration;
  depthType: BoosterType;
  isHighPrice: Scalars['Boolean']['output'];
  needsTopUp: Scalars['Boolean']['output'];
  trackerValue: Scalars['String']['output'];
  withAutoRepost: Scalars['Boolean']['output'];
  withRepost: Scalars['Boolean']['output'];
};

export type BoosterRecommendationInfo = {
  __typename?: 'BoosterRecommendationInfo';
  preferred: Channel;
  total: ChannelCounts;
};

export type BoosterRequest = {
  activationSource?: InputMaybe<DepthActivationSource>;
  enableAutoExtension?: InputMaybe<Scalars['Boolean']['input']>;
  externalIdentifier?: InputMaybe<Scalars['String']['input']>;
  isVerified: Scalars['Boolean']['input'];
  propertyID: Scalars['String']['input'];
  type: BoosterType;
};

export enum BoosterType {
  Basic = 'BASIC',
  Featured = 'FEATURED',
  Premier = 'PREMIER'
}

export type BoosterTypeInfo = {
  __typename?: 'BoosterTypeInfo';
  purchases: Array<Maybe<BoosterPurchase>>;
  total: Scalars['Int']['output'];
  type: BoosterType;
};

export enum BreakfastType {
  Included = 'INCLUDED',
  NotIncluded = 'NOT_INCLUDED'
}

export enum BuildingMaterial {
  Concrete = 'CONCRETE',
  ConcreteBricks = 'CONCRETE_BRICKS',
  HebelBricks = 'HEBEL_BRICKS',
  RedBricks = 'RED_BRICKS'
}

export type BulkPriorityScoreProjectsInput = {
  gtsCandidateOriginIdProjects?: InputMaybe<Array<GtsCandidateOriginIdProjectInput>>;
  /** Priority Score for projects in the Absolute Slot in SRP */
  priorityScoreProjects?: InputMaybe<Array<PriortyScoreProjectInput>>;
  /** Priority Score for evergreens in the Recommendation Section */
  priorityScoreRecEvergreens?: InputMaybe<Array<PriorityScoreRecInput>>;
  /** Priority Score for post inquiries in the Recommendation Section */
  priorityScoreRecPostInquiry?: InputMaybe<Array<PriorityScoreRecInput>>;
  /** Priority Score for projects in the Recommendation Section */
  priorityScoreRecProjects?: InputMaybe<Array<PriorityScoreRecInput>>;
};

export type BulkPriorityScoreProjectsResponse = {
  __typename?: 'BulkPriorityScoreProjectsResponse';
  isSuccess: Scalars['Boolean']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export type CalculateLqsData = {
  __typename?: 'CalculateLQSData';
  detail: Scalars['Int']['output'];
  image: Scalars['Int']['output'];
  mandatory: Scalars['Int']['output'];
  optionalDetail: Scalars['Int']['output'];
  title: Scalars['Int']['output'];
};

export type CalculateLqsRequest = {
  appliances?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  bathroom?: InputMaybe<Scalars['Int']['input']>;
  bathroomType?: InputMaybe<Scalars['String']['input']>;
  bedType?: InputMaybe<Scalars['String']['input']>;
  bedroom?: InputMaybe<Scalars['Int']['input']>;
  breakfastType?: InputMaybe<Scalars['String']['input']>;
  buildingLength?: InputMaybe<Scalars['Float']['input']>;
  buildingSize?: InputMaybe<Scalars['Float']['input']>;
  buildingWidth?: InputMaybe<Scalars['Float']['input']>;
  builtYear?: InputMaybe<Scalars['Int']['input']>;
  carport?: InputMaybe<Scalars['Int']['input']>;
  certificate?: InputMaybe<Scalars['String']['input']>;
  channel?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  electricity?: InputMaybe<Scalars['String']['input']>;
  facing?: InputMaybe<Scalars['String']['input']>;
  feeIncludes?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  floor?: InputMaybe<Scalars['Int']['input']>;
  furnishing?: InputMaybe<Scalars['String']['input']>;
  garage?: InputMaybe<Scalars['Int']['input']>;
  images?: InputMaybe<Array<InputMaybe<ImageInput>>>;
  imb?: InputMaybe<Scalars['String']['input']>;
  inFloor?: InputMaybe<Scalars['Int']['input']>;
  inHouseFacility?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  isBankAsset?: InputMaybe<Scalars['Boolean']['input']>;
  isNewProperty?: InputMaybe<Scalars['Boolean']['input']>;
  landLength?: InputMaybe<Scalars['Float']['input']>;
  landSize?: InputMaybe<Scalars['Float']['input']>;
  landSizeType?: InputMaybe<Scalars['String']['input']>;
  landWidth?: InputMaybe<Scalars['Float']['input']>;
  locationAddress?: InputMaybe<Scalars['String']['input']>;
  locationLatitude?: InputMaybe<Scalars['Float']['input']>;
  locationLevel1?: InputMaybe<Scalars['String']['input']>;
  locationLevel2?: InputMaybe<Scalars['String']['input']>;
  locationLevel3?: InputMaybe<Scalars['String']['input']>;
  locationLongitude?: InputMaybe<Scalars['Float']['input']>;
  maidBathroom?: InputMaybe<Scalars['Int']['input']>;
  maidBedroom?: InputMaybe<Scalars['Int']['input']>;
  occupancyType?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  pricePeriod?: InputMaybe<Scalars['String']['input']>;
  priceType?: InputMaybe<Scalars['Int']['input']>;
  propertyCondition?: InputMaybe<Scalars['String']['input']>;
  propertyName?: InputMaybe<Scalars['String']['input']>;
  regulations?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  residentialFacility?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  roadWidth?: InputMaybe<Scalars['String']['input']>;
  roomAllocation?: InputMaybe<Scalars['String']['input']>;
  roomAvailability?: InputMaybe<Scalars['String']['input']>;
  roomFacility?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  roomSize?: InputMaybe<Scalars['Int']['input']>;
  roomType?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  scenery?: InputMaybe<Scalars['String']['input']>;
  title?: InputMaybe<Scalars['String']['input']>;
  totalRoom?: InputMaybe<Scalars['Int']['input']>;
  type?: InputMaybe<Scalars['String']['input']>;
  uniqueSellingPoints?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  version?: InputMaybe<Scalars['String']['input']>;
  videos?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  views?: InputMaybe<Scalars['String']['input']>;
};

export type CalculateLqsResponse = {
  __typename?: 'CalculateLQSResponse';
  code: Scalars['Int']['output'];
  data?: Maybe<CalculateLqsData>;
  message?: Maybe<Scalars['String']['output']>;
};

export type CategorizedToken = {
  __typename?: 'CategorizedToken';
  category: TitleSuggesstionCategory;
  token: Scalars['String']['output'];
};

export enum Certificate {
  Adat = 'ADAT',
  Ajb = 'AJB',
  Girik = 'GIRIK',
  Hgb = 'HGB',
  Hgu = 'HGU',
  Hp = 'HP',
  Hs = 'HS',
  Other = 'OTHER',
  Ppjb = 'PPJB',
  Shm = 'SHM',
  Strata = 'STRATA'
}

export enum Channel {
  Rent = 'RENT',
  Sale = 'SALE'
}

export type ChannelCounts = {
  __typename?: 'ChannelCounts';
  rent: Scalars['Int']['output'];
  sale: Scalars['Int']['output'];
};

export type CityPermission = {
  __typename?: 'CityPermission';
  ids?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
  type: CityPermissionEnum;
};

export enum CityPermissionEnum {
  AllowAll = 'ALLOW_ALL',
  AllowNone = 'ALLOW_NONE',
  DisallowSpecific = 'DISALLOW_SPECIFIC'
}

export type CityRankData = {
  __typename?: 'CityRankData';
  lastUpdatedAt: Scalars['String']['output'];
  name: Scalars['String']['output'];
  pageNumber: Scalars['Int']['output'];
  rank: Scalars['Int']['output'];
};

export enum CoBrokeOwnerStatus {
  Close = 'CLOSE',
  Full = 'FULL',
  Invalid = 'INVALID',
  Open = 'OPEN'
}

export type CoBrokeStatus = {
  __typename?: 'CoBrokeStatus';
  owner?: Maybe<CoBrokeOwnerStatus>;
  subsidiary?: Maybe<CoBrokeSubsidiaryStatus>;
};

export enum CoBrokeSubsidiaryStatus {
  Accepted = 'ACCEPTED',
  CancelRequest = 'CANCEL_REQUEST',
  New = 'NEW',
  Rejected = 'REJECTED',
  Unlinked = 'UNLINKED',
  UnlinkedByOwner = 'UNLINKED_BY_OWNER',
  UnlinkedBySubs = 'UNLINKED_BY_SUBS'
}

export type Cobroke = {
  __typename?: 'Cobroke';
  hasNewParticipant?: Maybe<Scalars['Boolean']['output']>;
  isOwned?: Maybe<Scalars['Boolean']['output']>;
  isSubsidiary?: Maybe<Scalars['Boolean']['output']>;
  notification?: Maybe<CobrokeNotification>;
  status?: Maybe<CoBrokeStatus>;
  v2?: Maybe<CobrokeV2>;
};

export type CobrokeAgent = {
  __typename?: 'CobrokeAgent';
  agentType: Scalars['String']['output'];
  companyName: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  isVerified: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  picture?: Maybe<Scalars['String']['output']>;
};

export type CobrokeListingCount = {
  __typename?: 'CobrokeListingCount';
  dead: Scalars['Int']['output'];
  online: Scalars['Int']['output'];
  sold: Scalars['Int']['output'];
};

export type CobrokeNotification = {
  __typename?: 'CobrokeNotification';
  needAttention: Scalars['Boolean']['output'];
  status?: Maybe<Scalars['String']['output']>;
};

export type CobrokeNotificationV2 = {
  __typename?: 'CobrokeNotificationV2';
  isRead: Scalars['Boolean']['output'];
  text?: Maybe<Scalars['String']['output']>;
  total: Scalars['Int']['output'];
  totalApproved: Scalars['Int']['output'];
  totalCanceled: Scalars['Int']['output'];
};

export enum CobrokeOwnerFilter {
  AsSubsidiary = 'AS_SUBSIDIARY',
  Owned = 'OWNED'
}

export type CobrokeV2 = {
  __typename?: 'CobrokeV2';
  maxSubsidiary: Scalars['Int']['output'];
  notification: CobrokeNotificationV2;
  owner: CobrokeAgent;
  totalActive: Scalars['Int']['output'];
};

export type Comarketing = {
  __typename?: 'Comarketing';
  id: Scalars['Int']['output'];
  isNonActive: Scalars['Boolean']['output'];
  notification?: Maybe<ComarketingNotification>;
  owner: CobrokeAgent;
};

export type ComarketingNotification = {
  __typename?: 'ComarketingNotification';
  color: NotificationColor;
  isRead: Scalars['Boolean']['output'];
  text: Scalars['String']['output'];
};

export type Commercial = {
  __typename?: 'Commercial';
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export type CommercialInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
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

export type ContactInfo = {
  __typename?: 'ContactInfo';
  contactType: Scalars['Int']['output'];
  type: ContactType;
  value: Scalars['String']['output'];
};

export type ContactInfoProfile = {
  __typename?: 'ContactInfoProfile';
  email: FormattedValue;
  phone: FormattedValue;
  whatsapp: FormattedValue;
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

export type CreateDeveloperRequest = {
  developer: DeveloperInput;
};

export type CreateDeveloperResponse = {
  __typename?: 'CreateDeveloperResponse';
  data: Developer;
  result: ExecutionResult;
};

export type CreateListingPermission = {
  __typename?: 'CreateListingPermission';
  cityPermission?: Maybe<ListingTypeCityPermission>;
  default?: Maybe<ListingTypeEnum>;
  postPrimary?: Maybe<Scalars['Boolean']['output']>;
  postSecondary?: Maybe<Scalars['Boolean']['output']>;
};

export type CreateProjectInput = {
  Project: ProjectInput;
};

export type CreateProjectResponse = {
  __typename?: 'CreateProjectResponse';
  data?: Maybe<Project>;
  result: ExecutionResult;
};

export type CreateProjectTypeInput = {
  projectType?: InputMaybe<ProjectTypeInput>;
};

export type CreateProjectTypeResponse = {
  __typename?: 'CreateProjectTypeResponse';
  projectType?: Maybe<ProjectType>;
  result: ExecutionResult;
};

export type CrosspostInfo = {
  __typename?: 'CrosspostInfo';
  expiryTime: Scalars['String']['output'];
  isActive: Scalars['Boolean']['output'];
  showFreePopup: Scalars['Boolean']['output'];
};

export enum Currency {
  Aud = 'AUD',
  Idr = 'IDR',
  Sgd = 'SGD',
  Usd = 'USD'
}

export type DashboardRecommendation = {
  __typename?: 'DashboardRecommendation';
  fmtText: Scalars['String']['output'];
  isReposted: Scalars['Boolean']['output'];
  recommendation?: Maybe<BoosterRecommendation>;
  text: Scalars['String']['output'];
  type: DashboardRecommendationType;
  version: Scalars['String']['output'];
};

export enum DashboardRecommendationType {
  Featured = 'FEATURED',
  Featured7D = 'FEATURED7D',
  Featured7DAutorepost = 'FEATURED7D_AUTOREPOST',
  Featured7DRepost = 'FEATURED7D_REPOST',
  FeaturedAutorepost = 'FEATURED_AUTOREPOST',
  FeaturedRepost = 'FEATURED_REPOST',
  FeaturedRepostTopup = 'FEATURED_REPOST_TOPUP',
  FeaturedTopup = 'FEATURED_TOPUP',
  None = 'NONE',
  Premier = 'PREMIER',
  Premier7D = 'PREMIER7D',
  Premier7DAutorepost = 'PREMIER7D_AUTOREPOST',
  Premier7DRepost = 'PREMIER7D_REPOST',
  PremierAutorepost = 'PREMIER_AUTOREPOST',
  PremierRepost = 'PREMIER_REPOST',
  PremierRepostTopup = 'PREMIER_REPOST_TOPUP',
  PremierTopup = 'PREMIER_TOPUP',
  Repost = 'REPOST'
}

export type DateRange = {
  __typename?: 'DateRange';
  endDate?: Maybe<Scalars['String']['output']>;
  startDate?: Maybe<Scalars['String']['output']>;
};

export enum Day {
  Friday = 'FRIDAY',
  Monday = 'MONDAY',
  Saturday = 'SATURDAY',
  Sunday = 'SUNDAY',
  Thursday = 'THURSDAY',
  Tuesday = 'TUESDAY',
  Wednesday = 'WEDNESDAY'
}

export enum DayOfWeek {
  Friday = 'FRIDAY',
  Monday = 'MONDAY',
  Saturday = 'SATURDAY',
  Sunday = 'SUNDAY',
  Thursday = 'THURSDAY',
  Tuesday = 'TUESDAY',
  Wednesday = 'WEDNESDAY'
}

export type DeleteDeveloperRequest = {
  developerCompanyId: Scalars['Int']['input'];
};

export type DeleteDeveloperResponse = {
  __typename?: 'DeleteDeveloperResponse';
  result: ExecutionResult;
};

export type DeleteProjectInput = {
  adsProjectId: Scalars['Int']['input'];
};

export type DeleteProjectResponse = {
  __typename?: 'DeleteProjectResponse';
  result: ExecutionResult;
};

export type DeleteProjectTypeInput = {
  adsProjectTypeId: Scalars['Int']['input'];
};

export type DeleteProjectTypeResponse = {
  __typename?: 'DeleteProjectTypeResponse';
  result: ExecutionResult;
};

export type DeleteProjectUnitInput = {
  adsGlobalV2Id: Scalars['Int']['input'];
};

export type DeleteProjectUnitResponse = {
  __typename?: 'DeleteProjectUnitResponse';
  result?: Maybe<ExecutionResult>;
};

export enum DepthActivationSource {
  Kredit = 'KREDIT',
  Quota = 'QUOTA',
  QuotaCorporate = 'QUOTA_CORPORATE'
}

export enum DepthDuration {
  D_7D = 'D_7D',
  D_14D = 'D_14D',
  D_21D = 'D_21D',
  D_28D = 'D_28D',
  D_30D = 'D_30D',
  Undefined = 'UNDEFINED'
}

export type DepthListingInfo = {
  __typename?: 'DepthListingInfo';
  activateBy?: Maybe<Scalars['Int']['output']>;
  activateByRole?: Maybe<Scalars['String']['output']>;
  activationSource?: Maybe<Scalars['String']['output']>;
  amount?: Maybe<Scalars['Int']['output']>;
  endDate?: Maybe<Scalars['String']['output']>;
  isAutoRenewal: Scalars['Boolean']['output'];
  isEnoughForNextActivation: Scalars['Boolean']['output'];
  label?: Maybe<Scalars['String']['output']>;
  listing_id?: Maybe<Scalars['String']['output']>;
  repost?: Maybe<DepthRepostInfo>;
  startAutoExtensionDate?: Maybe<Scalars['String']['output']>;
  startDate?: Maybe<Scalars['String']['output']>;
  type?: Maybe<BoosterType>;
};

export enum DepthRecommendationType {
  Featured_7D = 'FEATURED_7D',
  Featured_14D = 'FEATURED_14D',
  Featured_21D = 'FEATURED_21D',
  Featured_28D = 'FEATURED_28D',
  Featured_30D = 'FEATURED_30D',
  None = 'NONE',
  Premier_7D = 'PREMIER_7D',
  Premier_14D = 'PREMIER_14D',
  Premier_21D = 'PREMIER_21D',
  Premier_28D = 'PREMIER_28D',
  Premier_30D = 'PREMIER_30D'
}

export type DepthRepostInfo = {
  __typename?: 'DepthRepostInfo';
  message?: Maybe<Scalars['String']['output']>;
  success: Scalars['Boolean']['output'];
};

export type Developer = {
  __typename?: 'Developer';
  address?: Maybe<Scalars['String']['output']>;
  brandColor?: Maybe<Scalars['String']['output']>;
  companyDescription?: Maybe<Scalars['String']['output']>;
  companyName: Scalars['String']['output'];
  contactNumber?: Maybe<Scalars['String']['output']>;
  contactNumber2?: Maybe<Scalars['String']['output']>;
  createdDate: Scalars['String']['output'];
  developerCompanyId?: Maybe<Scalars['Int']['output']>;
  districtId: Scalars['Int']['output'];
  email: Scalars['String']['output'];
  endedDate?: Maybe<Scalars['String']['output']>;
  fax?: Maybe<Scalars['String']['output']>;
  lastUpdateDate?: Maybe<Scalars['String']['output']>;
  logo: Scalars['String']['output'];
  modifiedDate: Scalars['String']['output'];
  postalCode?: Maybe<Scalars['String']['output']>;
  totalListing: Scalars['Int']['output'];
  website?: Maybe<Scalars['String']['output']>;
};

export type DeveloperCompanyContactProfile = {
  __typename?: 'DeveloperCompanyContactProfile';
  phone: Scalars['String']['output'];
  whatsapp: Scalars['String']['output'];
};

export type DeveloperCompanyProfile = {
  __typename?: 'DeveloperCompanyProfile';
  contacts: DeveloperCompanyContactProfile;
  id: Scalars['ID']['output'];
  logo: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type DeveloperInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  brandColor?: InputMaybe<Scalars['String']['input']>;
  companyDescription?: InputMaybe<Scalars['String']['input']>;
  companyName: Scalars['String']['input'];
  contactNumber?: InputMaybe<Scalars['String']['input']>;
  contactNumber2?: InputMaybe<Scalars['String']['input']>;
  developerCompanyId?: InputMaybe<Scalars['Int']['input']>;
  districtId: Scalars['Int']['input'];
  email: Scalars['String']['input'];
  fax?: InputMaybe<Scalars['String']['input']>;
  logo: Scalars['String']['input'];
  postalCode?: InputMaybe<Scalars['String']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
};

export type DeveloperOptionInput = {
  companyName?: InputMaybe<Scalars['String']['input']>;
  developerCompanyId?: InputMaybe<Scalars['Int']['input']>;
};

export type DeveloperProfile = {
  __typename?: 'DeveloperProfile';
  developer: DeveloperCompanyProfile;
  purchasedProjects: Array<Maybe<DeveloperPurchasedProject>>;
  user: DeveloperUserProfile;
};

export type DeveloperPurchasedProject = {
  __typename?: 'DeveloperPurchasedProject';
  expiredAt: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  logo: Scalars['String']['output'];
  name: Scalars['String']['output'];
  principalAccess: PrincipalAccess;
};

export type DeveloperUserProfile = {
  __typename?: 'DeveloperUserProfile';
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  functionalGroupID: Scalars['Int']['output'];
  id: Scalars['ID']['output'];
  lastName: Scalars['String']['output'];
};

export type Dimension = {
  __typename?: 'Dimension';
  height: Scalars['Float']['output'];
  width: Scalars['Float']['output'];
};

export type DimesionInput = {
  height?: InputMaybe<Scalars['Float']['input']>;
  width?: InputMaybe<Scalars['Float']['input']>;
};

export enum DisplayPage {
  Default = 'DEFAULT',
  DraftListing = 'DRAFT_LISTING',
  OnlineListing = 'ONLINE_LISTING',
  SectionPopupFeatured = 'SECTION_POPUP_FEATURED',
  SectionPopupPremier = 'SECTION_POPUP_PREMIER',
  SectionPopupRepost = 'SECTION_POPUP_REPOST',
  SectionPopupTopProperty = 'SECTION_POPUP_TOP_PROPERTY',
  SoldListing = 'SOLD_LISTING'
}

export type DistrictRankData = {
  __typename?: 'DistrictRankData';
  /** formattedLastUpdatedAt will return formatted lastUpdatedAt, example : "Diupdate 21 Mar, 04:00" */
  formattedLastUpdatedAt: Scalars['String']['output'];
  /** formattedPageNumber will return formatted pageNumber, example : ">20" */
  formattedPageNumber: Scalars['String']['output'];
  lastUpdatedAt: Scalars['String']['output'];
  name: Scalars['String']['output'];
  pageNumber: Scalars['Int']['output'];
  rank: Scalars['Int']['output'];
};

export type EsLocation = {
  __typename?: 'ESLocation';
  additionalAddress?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Basic>;
  district?: Maybe<Basic>;
  province?: Maybe<Basic>;
};

export enum Electricity {
  Others = 'OTHERS',
  W450 = 'W450',
  W900 = 'W900',
  W1300 = 'W1300',
  W2200 = 'W2200',
  W3300 = 'W3300',
  W3500 = 'W3500',
  W4400 = 'W4400',
  W5500 = 'W5500',
  W6600 = 'W6600',
  W7600 = 'W7600',
  W7700 = 'W7700',
  W8000 = 'W8000',
  W9500 = 'W9500',
  W10000 = 'W10000',
  W10600 = 'W10600',
  W11000 = 'W11000',
  W12700 = 'W12700',
  W13200 = 'W13200',
  W13300 = 'W13300',
  W13900 = 'W13900',
  W16500 = 'W16500',
  W17600 = 'W17600',
  W19000 = 'W19000',
  W22000 = 'W22000',
  W23000 = 'W23000',
  W24000 = 'W24000',
  W30500 = 'W30500',
  W33000 = 'W33000',
  W38100 = 'W38100',
  W41500 = 'W41500',
  W47500 = 'W47500',
  W53000 = 'W53000',
  W61000 = 'W61000',
  W66000 = 'W66000',
  W76000 = 'W76000',
  W82500 = 'W82500',
  W85000 = 'W85000',
  W95000 = 'W95000',
  Wothers = 'WOTHERS'
}

export enum ElectricityUnit {
  Kva = 'KVA',
  Mw = 'MW',
  Va = 'VA',
  Watt = 'WATT'
}

export type Enquiry = {
  __typename?: 'Enquiry';
  agentUuid: Scalars['String']['output'];
  messages: Scalars['String']['output'];
  name: Scalars['String']['output'];
  phoneNumber: Scalars['String']['output'];
  propertyUuid: Scalars['String']['output'];
  userUuid: Scalars['String']['output'];
};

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

export enum EnumLocationType {
  Building = 'BUILDING',
  City = 'CITY',
  Country = 'COUNTRY',
  District = 'DISTRICT',
  Estate = 'ESTATE',
  PostalCode = 'POSTAL_CODE',
  Province = 'PROVINCE',
  Street = 'STREET',
  Village = 'VILLAGE'
}

export enum EnumRecommendationCategory {
  BestRepostUsage = 'BEST_REPOST_USAGE',
  BiggestLeap = 'BIGGEST_LEAP',
  HighViews = 'HIGH_VIEWS',
  LowImpression = 'LOW_IMPRESSION',
  LowPrice = 'LOW_PRICE'
}

export type ExecutionResult = {
  __typename?: 'ExecutionResult';
  isSuccess: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
  reason?: Maybe<Scalars['String']['output']>;
};

export type ExpiryBanner = {
  __typename?: 'ExpiryBanner';
  color: Scalars['String']['output'];
  fmtDuration?: Maybe<Scalars['String']['output']>;
  fmtText: Scalars['String']['output'];
  icon: Scalars['String']['output'];
  text: Scalars['String']['output'];
};

export type FacilitiesV2 = {
  __typename?: 'FacilitiesV2';
  homeAppliances?: Maybe<Array<Maybe<HomeAppliance>>>;
  hotelFacilities?: Maybe<HotelFacilities>;
  kostFacilities?: Maybe<KostFacilities>;
  residentialFacilities?: Maybe<Array<Maybe<ResidentialFacilityV2>>>;
  roomFacilities?: Maybe<Array<Maybe<RoomFacility>>>;
  sportFacilities?: Maybe<Array<Maybe<SportFacility>>>;
  v3?: Maybe<FacilitiesV3>;
  villaFacilities?: Maybe<VillaFacilities>;
};

export type FacilitiesV2Input = {
  homeAppliances?: InputMaybe<Array<InputMaybe<HomeAppliance>>>;
  residentialFacilities?: InputMaybe<Array<InputMaybe<ResidentialFacilityV2>>>;
  roomFacilities?: InputMaybe<Array<InputMaybe<RoomFacility>>>;
  sportFacilities?: InputMaybe<Array<InputMaybe<SportFacility>>>;
};

export type FacilitiesV3 = {
  __typename?: 'FacilitiesV3';
  general: Array<FacilityV3>;
  nearby: Array<FacilityV3>;
  room: Array<FacilityV3>;
};

export type Facility = {
  __typename?: 'Facility';
  inHouse?: Maybe<Array<FormattedValue>>;
  residential?: Maybe<Array<FormattedValue>>;
};

export type FacilityInput = {
  inHouse?: InputMaybe<Array<InputMaybe<InHouse>>>;
  residential?: InputMaybe<Array<InputMaybe<Residential>>>;
};

export type FacilityV2 = {
  __typename?: 'FacilityV2';
  all?: Maybe<Array<Scalars['String']['output']>>;
  homeAppliances?: Maybe<Array<Maybe<HomeAppliance>>>;
  inHouse?: Maybe<Array<InHouse>>;
  residential?: Maybe<Array<Residential>>;
  residentialFacilities?: Maybe<Array<Maybe<ResidentialFacilityV2>>>;
  roomFacilities?: Maybe<Array<Maybe<RoomFacility>>>;
  sportFacilities?: Maybe<Array<Maybe<SportFacility>>>;
};

export type FacilityV2Param = {
  __typename?: 'FacilityV2Param';
  homeAppliances: Array<FormattedValue>;
  residentialFacilities: Array<FormattedValue>;
  roomFacilities: Array<FormattedValue>;
  sportFacilities: Array<FormattedValue>;
};

export enum FacilityV3 {
  Ac = 'AC',
  Airport = 'AIRPORT',
  AirportTransport = 'AIRPORT_TRANSPORT',
  AlltimeCheckin = 'ALLTIME_CHECKIN',
  Bar = 'BAR',
  BarAccess = 'BAR_ACCESS',
  BbqArea = 'BBQ_AREA',
  Breakfast = 'BREAKFAST',
  CableTv = 'CABLE_TV',
  Cafe = 'CAFE',
  CafeResto = 'CAFE_RESTO',
  CarRent = 'CAR_RENT',
  Cctv = 'CCTV',
  Chair = 'CHAIR',
  ChildDaycare = 'CHILD_DAYCARE',
  CleaningStaff = 'CLEANING_STAFF',
  CleanWater = 'CLEAN_WATER',
  ClothesLine = 'CLOTHES_LINE',
  DisabilityCare = 'DISABILITY_CARE',
  DressingTable = 'DRESSING_TABLE',
  EarlyCheckin = 'EARLY_CHECKIN',
  Elevator = 'ELEVATOR',
  ExtraBed = 'EXTRA_BED',
  Gymnastics = 'GYMNASTICS',
  HairDryer = 'HAIR_DRYER',
  Hospital = 'HOSPITAL',
  HottubOutdoorPool = 'HOTTUB_OUTDOOR_POOL',
  Jacuzzi = 'JACUZZI',
  JoggingTrack = 'JOGGING_TRACK',
  KidsArea = 'KIDS_AREA',
  KidsPool = 'KIDS_POOL',
  Kitchen = 'KITCHEN',
  KitchenSet = 'KITCHEN_SET',
  LateCheckout = 'LATE_CHECKOUT',
  Laundromat = 'LAUNDROMAT',
  LaundryShop = 'LAUNDRY_SHOP',
  LivingRoom = 'LIVING_ROOM',
  Mattress = 'MATTRESS',
  Microwave = 'MICROWAVE',
  Minibar = 'MINIBAR',
  Mirror = 'MIRROR',
  Park = 'PARK',
  ParkingAccess = 'PARKING_ACCESS',
  ParkingArea = 'PARKING_AREA',
  Phoneline = 'PHONELINE',
  Pillow = 'PILLOW',
  PlaceOfWorship = 'PLACE_OF_WORSHIP',
  Pool = 'POOL',
  PoolAccess = 'POOL_ACCESS',
  Porter = 'PORTER',
  PowerHouse = 'POWER_HOUSE',
  PublicTransport = 'PUBLIC_TRANSPORT',
  Receptionist = 'RECEPTIONIST',
  Refrigerator = 'REFRIGERATOR',
  RollPillow = 'ROLL_PILLOW',
  School = 'SCHOOL',
  SecurityPatrol = 'SECURITY_PATROL',
  SecurityStaff = 'SECURITY_STAFF',
  SharedBathroom = 'SHARED_BATHROOM',
  ShoppingCentre = 'SHOPPING_CENTRE',
  Shower = 'SHOWER',
  SittingToilet = 'SITTING_TOILET',
  SmartTv = 'SMART_TV',
  SquattingToilet = 'SQUATTING_TOILET',
  Stove = 'STOVE',
  Table = 'TABLE',
  Telephone = 'TELEPHONE',
  Television = 'TELEVISION',
  Toiletries = 'TOILETRIES',
  TraditionalMarket = 'TRADITIONAL_MARKET',
  ValletParking = 'VALLET_PARKING',
  Wardrobe = 'WARDROBE',
  WashingMachine = 'WASHING_MACHINE',
  Wastafel = 'WASTAFEL',
  WaterDispensers = 'WATER_DISPENSERS',
  WaterHeater = 'WATER_HEATER',
  Wifi = 'WIFI',
  Window = 'WINDOW',
  Workspace = 'WORKSPACE'
}

export type FacilityV3Input = {
  general: Array<FacilityV3>;
  nearby: Array<FacilityV3>;
  room: Array<FacilityV3>;
};

export enum Facing {
  East = 'EAST',
  North = 'NORTH',
  Northeast = 'NORTHEAST',
  Northwest = 'NORTHWEST',
  South = 'SOUTH',
  Southeast = 'SOUTHEAST',
  Southwest = 'SOUTHWEST',
  West = 'WEST'
}

export type FeaturedOrganization = {
  __typename?: 'FeaturedOrganization';
  featureToggle: Scalars['String']['output'];
  headline?: Maybe<Headline>;
  headquarter?: Maybe<Organization>;
  mode?: Maybe<Scalars['Int']['output']>;
  organization: Organization;
  organizations?: Maybe<Array<Maybe<Organization>>>;
  subHeadline?: Maybe<SubHeadline>;
  users?: Maybe<Array<Maybe<User>>>;
};

export enum FeeIncludes {
  Electricity = 'ELECTRICITY',
  UtilitiesExcluded = 'UTILITIES_EXCLUDED',
  Water = 'WATER',
  Wifi = 'WIFI'
}

export enum FloorMaterial {
  Ceramic = 'CERAMIC',
  Granite = 'GRANITE',
  Marble = 'MARBLE',
  Tile = 'TILE',
  Vinyl = 'VINYL'
}

export type Footer = {
  __typename?: 'Footer';
  footerItems?: Maybe<Array<Maybe<FooterItems>>>;
  title: Scalars['String']['output'];
};

export type FooterItems = {
  __typename?: 'FooterItems';
  subtitle: Scalars['String']['output'];
  url: Scalars['String']['output'];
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
  icon?: Maybe<Scalars['String']['output']>;
  label: Scalars['String']['output'];
  name: Scalars['String']['output'];
  subLabel?: Maybe<Scalars['String']['output']>;
  value: Scalars['String']['output'];
};

export enum Furnising {
  Furnished = 'FURNISHED',
  SemiFurnished = 'SEMI_FURNISHED',
  Unfurnished = 'UNFURNISHED'
}

export type FutureMembership = {
  __typename?: 'FutureMembership';
  membership: Membership;
  refID: Scalars['String']['output'];
};

export type GetDeveloperDetailRequest = {
  developerCompanyId: Scalars['Int']['input'];
};

export type GetDeveloperDetailResponse = {
  __typename?: 'GetDeveloperDetailResponse';
  developer?: Maybe<Developer>;
};

export type GetDevelopersFilter = {
  developerCompanyIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  developerNameKeyword?: InputMaybe<Scalars['String']['input']>;
  developerStatusIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  withDeleted?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GetDevelopersRequest = {
  filter?: InputMaybe<GetDevelopersFilter>;
  paginationRequest?: InputMaybe<TraditionalPaginationRequest>;
};

export type GetDevelopersResponse = {
  __typename?: 'GetDevelopersResponse';
  developers?: Maybe<Array<Maybe<Developer>>>;
  paginationResponse?: Maybe<TraditionalPaginationResponse>;
};

export type GetLastHistoryBulkUpdatePriorityScoreResponse = {
  __typename?: 'GetLastHistoryBulkUpdatePriorityScoreResponse';
  lastSync?: Maybe<Scalars['String']['output']>;
};

export type GetPerformanceByDistrictRequest = {
  districtId: Scalars['Int']['input'];
  endDate?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['String']['input']>;
};

export type GetPerformanceByDistrictResponse = {
  __typename?: 'GetPerformanceByDistrictResponse';
  location: PerformanceLocation;
  performanceData: Array<Scalars['Map']['output']>;
  total: Scalars['Int']['output'];
};

export type GetPerformanceDatasByListingIdRequest = {
  adsId?: InputMaybe<Scalars['String']['input']>;
  adsType?: InputMaybe<Scalars['String']['input']>;
  endDate?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['String']['input']>;
};

export type GetPerformanceSummaryDataRequest = {
  adsId: Scalars['String']['input'];
  adsType: Scalars['String']['input'];
};

export type GetProjectDetailRequest = {
  adsProjectId?: InputMaybe<Scalars['Int']['input']>;
};

export type GetProjectDetailResponse = {
  __typename?: 'GetProjectDetailResponse';
  project?: Maybe<Project>;
};

export type GetProjectFilterRequest = {
  adsProjectIdKeyword?: InputMaybe<Scalars['String']['input']>;
  adsProjectIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  allKeyword?: InputMaybe<Scalars['String']['input']>;
  developerCompanyIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  developerNameKeyword?: InputMaybe<Scalars['String']['input']>;
  projectNameKeyword?: InputMaybe<Scalars['String']['input']>;
  projectStatusIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  withDeleted?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GetProjectLogsByFilterRequest = {
  filter?: InputMaybe<GetProjectFilterRequest>;
  paginationRequest?: InputMaybe<TraditionalPaginationRequest>;
};

export type GetProjectLogsByFilterResponse = {
  __typename?: 'GetProjectLogsByFilterResponse';
  paginationResponse?: Maybe<TraditionalPaginationResponse>;
  projectAuditLogs?: Maybe<Array<Maybe<ProjectAuditLog>>>;
};

export type GetProjectLogsDetailRequest = {
  ads_project_id?: InputMaybe<Scalars['String']['input']>;
  date?: InputMaybe<Scalars['String']['input']>;
  paginationRequest?: InputMaybe<TraditionalPaginationRequest>;
};

export type GetProjectLogsDetailResponse = {
  __typename?: 'GetProjectLogsDetailResponse';
  paginationResponse?: Maybe<TraditionalPaginationResponse>;
  projectLogs?: Maybe<Array<Maybe<ProjectLogsDetail>>>;
};

export type GetProjectTypeDetailRequest = {
  adsProjectTypeId?: InputMaybe<Scalars['Int']['input']>;
};

export type GetProjectTypeDetailResponse = {
  __typename?: 'GetProjectTypeDetailResponse';
  projectType?: Maybe<ProjectType>;
};

export type GetProjectTypesFilterRequest = {
  adsProjectIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  adsProjectTypeIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  withDeleted?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GetProjectTypesRequest = {
  filter?: InputMaybe<GetProjectTypesFilterRequest>;
  paginationRequest?: InputMaybe<TraditionalPaginationRequest>;
};

export type GetProjectTypesResponse = {
  __typename?: 'GetProjectTypesResponse';
  paginationResponse?: Maybe<TraditionalPaginationResponse>;
  projectTypes?: Maybe<Array<Maybe<ProjectType>>>;
};

export type GetProjectUnitDetailRequest = {
  adsProjectGlobalV2Id?: InputMaybe<Scalars['Int']['input']>;
};

export type GetProjectUnitDetailResponse = {
  __typename?: 'GetProjectUnitDetailResponse';
  projectUnit?: Maybe<ProjectUnit>;
};

export type GetProjectUnitFilterRequest = {
  adsProjectIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  adsPropertyStatusIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  adsPropertyTypeIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  adsTaglineKeyword?: InputMaybe<Scalars['String']['input']>;
  propertySubTypes?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  propertyTypes?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  withDeleted?: InputMaybe<Scalars['Boolean']['input']>;
};

export type GetProjectUnitsRequest = {
  filter?: InputMaybe<GetProjectUnitFilterRequest>;
  paginationRequest?: InputMaybe<TraditionalPaginationRequest>;
};

export type GetProjectUnitsResponse = {
  __typename?: 'GetProjectUnitsResponse';
  paginationResponse?: Maybe<TraditionalPaginationResponse>;
  projectUnits?: Maybe<Array<Maybe<ProjectUnit>>>;
};

export type GetProjectsRequest = {
  filter?: InputMaybe<GetProjectFilterRequest>;
  paginationRequest?: InputMaybe<TraditionalPaginationRequest>;
};

export type GetProjectsResponse = {
  __typename?: 'GetProjectsResponse';
  paginationResponse?: Maybe<TraditionalPaginationResponse>;
  projects?: Maybe<Array<Maybe<Project>>>;
};

export type GetSrpRankSummaryRequest = {
  adsId: Scalars['String']['input'];
  adsType: Scalars['String']['input'];
};

export type GlobalParam = {
  additional?: InputMaybe<Scalars['String']['input']>;
  additional2?: InputMaybe<Scalars['String']['input']>;
  charId: Scalars['String']['input'];
  description?: InputMaybe<Scalars['String']['input']>;
  enDescription?: InputMaybe<Scalars['String']['input']>;
  sqId: Scalars['Int']['input'];
  xcond: Scalars['String']['input'];
};

export type GlobalParamParsed = {
  __typename?: 'GlobalParamParsed';
  additional?: Maybe<Scalars['String']['output']>;
  additional2?: Maybe<Scalars['String']['output']>;
  charId: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  enDescription?: Maybe<Scalars['String']['output']>;
  sqId: Scalars['Int']['output'];
  xcond: Scalars['String']['output'];
};

export type GtsCandidateOriginIdProjectInput = {
  districts?: InputMaybe<Array<Scalars['Int']['input']>>;
  endDate?: InputMaybe<Scalars['String']['input']>;
  isActiveCity: Scalars['Boolean']['input'];
  isActiveDistrict: Scalars['Boolean']['input'];
  originalId: Scalars['String']['input'];
  startDate?: InputMaybe<Scalars['String']['input']>;
};

export type Handpicked3rdPartyAccountPost = {
  __typename?: 'Handpicked3rdPartyAccountPost';
  /** The unique identifier of the account */
  originId: Scalars['String']['output'];
  /** The unique identifier of the social media post */
  postId: Scalars['String']['output'];
  /** The type of social media post */
  socmed: SocialMediaType;
};

export type HandpickedListing = {
  __typename?: 'HandpickedListing';
  /** The unique identifier of the listing */
  originId: Scalars['String']['output'];
};

export type Headline = {
  __typename?: 'Headline';
  caption?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export enum HighlightPromotionCategory {
  Bonus = 'BONUS',
  Discount = 'DISCOUNT',
  Free = 'FREE',
  Payment = 'PAYMENT'
}

export type HighlightsPromotion = {
  __typename?: 'HighlightsPromotion';
  category: HighlightPromotionCategory;
  description: Scalars['String']['output'];
};

export type HighlightsPromotionInput = {
  category: HighlightPromotionCategory;
  description: Scalars['String']['input'];
};

export enum HomeAppliance {
  Ac = 'AC',
  Cctv = 'CCTV',
  KitchenSet = 'KITCHEN_SET',
  Refrigerator = 'REFRIGERATOR',
  Sink = 'SINK',
  Stove = 'STOVE',
  WashingMachine = 'WASHING_MACHINE',
  WaterHeater = 'WATER_HEATER'
}

export type HomePageAction = {
  __typename?: 'HomePageAction';
  articles: Array<Maybe<Article>>;
  featuredOrganization: FeaturedOrganization;
  featuredUsers: Array<Maybe<User>>;
  popularLocations: Array<Maybe<PopularLocation>>;
  userAwards: Array<Maybe<User>>;
  userSpecialist: UserSpecialist;
  videos: Array<Video>;
};

export type HotelFacilities = {
  __typename?: 'HotelFacilities';
  general?: Maybe<Array<HotelFacility_General>>;
  nearby?: Maybe<Array<HotelFacility_Nearby>>;
  room?: Maybe<Array<HotelFacility_Room>>;
};

export type HotelFacilitiesInput = {
  general?: InputMaybe<Array<InputMaybe<HotelFacility_General>>>;
  nearby?: InputMaybe<Array<InputMaybe<HotelFacility_Nearby>>>;
  room?: InputMaybe<Array<InputMaybe<HotelFacility_Room>>>;
};

export type HotelFacilitiesParam = {
  __typename?: 'HotelFacilitiesParam';
  general?: Maybe<Array<FormattedValue>>;
  nearby?: Maybe<Array<FormattedValue>>;
  room?: Maybe<Array<FormattedValue>>;
};

export enum HotelFacility_General {
  Ac = 'AC',
  AirportTransport = 'AIRPORT_TRANSPORT',
  AlltimeCheckin = 'ALLTIME_CHECKIN',
  Bar = 'BAR',
  Cafe = 'CAFE',
  CarRent = 'CAR_RENT',
  Cctv = 'CCTV',
  ChildDaycare = 'CHILD_DAYCARE',
  DisabilityCare = 'DISABILITY_CARE',
  EarlyCheckin = 'EARLY_CHECKIN',
  Elevator = 'ELEVATOR',
  Gymnastics = 'GYMNASTICS',
  HottubOutdoorPool = 'HOTTUB_OUTDOOR_POOL',
  JoggingTrack = 'JOGGING_TRACK',
  KidsArea = 'KIDS_AREA',
  KidsPool = 'KIDS_POOL',
  LateCheckout = 'LATE_CHECKOUT',
  Laundromat = 'LAUNDROMAT',
  Park = 'PARK',
  Pool = 'POOL',
  Porter = 'PORTER',
  Receptionist = 'RECEPTIONIST',
  SecurityPatrol = 'SECURITY_PATROL',
  ValletParking = 'VALLET_PARKING',
  Wifi = 'WIFI'
}

export enum HotelFacility_Nearby {
  Airport = 'AIRPORT',
  Cafe = 'CAFE',
  Hospital = 'HOSPITAL',
  PlaceOfWorship = 'PLACE_OF_WORSHIP',
  PublicTransport = 'PUBLIC_TRANSPORT',
  School = 'SCHOOL',
  ShoppingCentre = 'SHOPPING_CENTRE',
  TraditionalMarket = 'TRADITIONAL_MARKET'
}

export enum HotelFacility_Room {
  Ac = 'AC',
  BarAccess = 'BAR_ACCESS',
  CableTv = 'CABLE_TV',
  ExtraBed = 'EXTRA_BED',
  HairDryer = 'HAIR_DRYER',
  Jacuzzi = 'JACUZZI',
  Minibar = 'MINIBAR',
  PoolAccess = 'POOL_ACCESS',
  Refrigerator = 'REFRIGERATOR',
  Telephone = 'TELEPHONE',
  Toiletries = 'TOILETRIES',
  Wastafel = 'WASTAFEL',
  WaterHeater = 'WATER_HEATER',
  Wifi = 'WIFI'
}

export enum IconType {
  Bonus = 'BONUS',
  Default = 'DEFAULT',
  Discount = 'DISCOUNT',
  Free = 'FREE',
  Payment = 'PAYMENT'
}

export type ImageInput = {
  tag?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};

export enum Imb {
  Exists = 'EXISTS',
  NotExists = 'NOT_EXISTS'
}

export enum InHouse {
  Ac = 'AC',
  Cctv = 'CCTV',
  Park = 'PARK',
  PhoneLine = 'PHONE_LINE',
  Pool = 'POOL'
}

export enum InquiryButtonSource {
  Email = 'EMAIL',
  Phone = 'PHONE',
  Whatsapp = 'WHATSAPP'
}

/** Represents a per-unit monthly installment value. */
export type Installment = {
  __typename?: 'Installment';
  /** Monthly installment price in Indonesian Rupiah */
  pricePerMonth: Scalars['Float']['output'];
  /** subunit ID */
  subUnitId: Scalars['String']['output'];
};

export type InstallmentInput = {
  pricePerMonth: Scalars['Float']['input'];
  subUnitId: Scalars['String']['input'];
};

export type InstanceInfo = {
  __typename?: 'InstanceInfo';
  isRemoved: Scalars['Boolean']['output'];
  status: Scalars['Int']['output'];
};

export type JoinOrganizationInput = {
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  phone: Scalars['String']['input'];
};

export type KeyPoint = {
  __typename?: 'KeyPoint';
  description: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type KeyPointV2 = {
  adsProjectId: Scalars['Int']['input'];
  description1?: InputMaybe<Scalars['String']['input']>;
  description2?: InputMaybe<Scalars['String']['input']>;
  description3?: InputMaybe<Scalars['String']['input']>;
  keyPointId?: InputMaybe<Scalars['Int']['input']>;
  keyType?: InputMaybe<Scalars['Int']['input']>;
  keyValue: Scalars['Int']['input'];
  position: Scalars['Int']['input'];
};

export type KeyPointV2Parsed = {
  __typename?: 'KeyPointV2Parsed';
  adsProjectId: Scalars['Int']['output'];
  createdBy?: Maybe<Scalars['Int']['output']>;
  createdDate?: Maybe<Scalars['String']['output']>;
  description1?: Maybe<Scalars['String']['output']>;
  description2?: Maybe<Scalars['String']['output']>;
  description3?: Maybe<Scalars['String']['output']>;
  endedBy?: Maybe<Scalars['Int']['output']>;
  endedDate?: Maybe<Scalars['String']['output']>;
  keyPointId?: Maybe<Scalars['Int']['output']>;
  keyType?: Maybe<Scalars['Int']['output']>;
  keyValue: Scalars['Int']['output'];
  modifiedBy?: Maybe<Scalars['Int']['output']>;
  modifiedDate?: Maybe<Scalars['String']['output']>;
  position: Scalars['Int']['output'];
};

export type KostFacilities = {
  __typename?: 'KostFacilities';
  general?: Maybe<Array<KostFacility_General>>;
  room?: Maybe<Array<KostFacility_Room>>;
};

export type KostFacilitiesInput = {
  general?: InputMaybe<Array<KostFacility_General>>;
  room?: InputMaybe<Array<KostFacility_Room>>;
};

export type KostFacilitiesParam = {
  __typename?: 'KostFacilitiesParam';
  general?: Maybe<Array<FormattedValue>>;
  room?: Maybe<Array<FormattedValue>>;
};

export enum KostFacility_General {
  Cctv = 'CCTV',
  CleaningStaff = 'CLEANING_STAFF',
  ClothesLine = 'CLOTHES_LINE',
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
  WaterDispensers = 'WATER_DISPENSERS',
  Wifi = 'WIFI'
}

export enum KostFacility_Room {
  Ac = 'AC',
  CableTv = 'CABLE_TV',
  CleanWater = 'CLEAN_WATER',
  Mattress = 'MATTRESS',
  Mirror = 'MIRROR',
  Shower = 'SHOWER',
  SittingToilet = 'SITTING_TOILET',
  SquattingToilet = 'SQUATTING_TOILET',
  Table = 'TABLE',
  Television = 'TELEVISION',
  Wardrobe = 'WARDROBE',
  WaterHeater = 'WATER_HEATER',
  Wifi = 'WIFI'
}

export type LqsConfigResponse = {
  __typename?: 'LQSConfigResponse';
  lifetime?: Maybe<Scalars['Int']['output']>;
  propConfigs?: Maybe<PropConfigs>;
  propConfigsV2?: Maybe<PropConfigsV2>;
  version?: Maybe<Scalars['String']['output']>;
};

export type LikeStatsSummary = {
  __typename?: 'LikeStatsSummary';
  /** Total number of likes received */
  totalLikeCount: Scalars['Int']['output'];
};

export enum ListingActivationType {
  Activate = 'ACTIVATE',
  AutoExtend = 'AUTO_EXTEND',
  BoosterExtend = 'BOOSTER_EXTEND',
  ManualExtend = 'MANUAL_EXTEND'
}

export type ListingCount = {
  __typename?: 'ListingCount';
  cobroke: CobrokeListingCount;
  dead: Scalars['Int']['output'];
  nearExpired: NearExpiredListingSummary;
  online: Scalars['Int']['output'];
  rent: Scalars['Int']['output'];
  sale: Scalars['Int']['output'];
  sold: Scalars['Int']['output'];
};

export type ListingPermission = {
  __typename?: 'ListingPermission';
  create?: Maybe<CreateListingPermission>;
  showQuota?: Maybe<ShowQuotaListingInfo>;
};

export type ListingRecommendationCountByChannel = {
  __typename?: 'ListingRecommendationCountByChannel';
  forRent: Scalars['Int']['output'];
  forSale: Scalars['Int']['output'];
};

export type ListingRecommendationCounts = {
  __typename?: 'ListingRecommendationCounts';
  byChannel?: Maybe<ListingRecommendationCountByChannel>;
};

export type ListingRecommendationFilter = {
  channel?: InputMaybe<RecFilterChannel>;
};

export type ListingRecommendationFilterResult = {
  __typename?: 'ListingRecommendationFilterResult';
  channel: RecFilterChannel;
};

export type ListingRecommendationsResponse = {
  __typename?: 'ListingRecommendationsResponse';
  counts: ListingRecommendationCounts;
  filter: ListingRecommendationFilterResult;
  properties: Array<PropertyMini>;
};

export type ListingTypeCityPermission = {
  __typename?: 'ListingTypeCityPermission';
  primary?: Maybe<CityPermission>;
  secondary?: Maybe<CityPermission>;
};

export enum ListingTypeEnum {
  Primary = 'PRIMARY',
  Secondary = 'SECONDARY'
}

export type Location = {
  __typename?: 'Location';
  address?: Maybe<Scalars['String']['output']>;
  block?: Maybe<Basic>;
  building?: Maybe<Basic>;
  city?: Maybe<Basic>;
  country?: Maybe<Basic>;
  district?: Maybe<Basic>;
  estate?: Maybe<Basic>;
  level: EnumLocationType;
  locationType: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  pin: LocationPin;
  postalCode?: Maybe<Basic>;
  province?: Maybe<Basic>;
  street?: Maybe<Basic>;
  text: Scalars['String']['output'];
  uuid: Scalars['ID']['output'];
  village?: Maybe<Basic>;
};

export type LocationInput = {
  locationType: EnumLocationType;
  uuid: Scalars['String']['input'];
};

export type LocationMini = {
  __typename?: 'LocationMini';
  address?: Maybe<Scalars['String']['output']>;
  block?: Maybe<Basic>;
  building?: Maybe<Basic>;
  city?: Maybe<Basic>;
  country?: Maybe<Basic>;
  district?: Maybe<Basic>;
  estate?: Maybe<Basic>;
  level: EnumLocationType;
  locationType: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  pin: LocationPin;
  postalCode?: Maybe<Basic>;
  province?: Maybe<Basic>;
  street?: Maybe<Basic>;
  text: Scalars['String']['output'];
  uuid: Scalars['ID']['output'];
  village?: Maybe<Basic>;
};

export type LocationPin = {
  __typename?: 'LocationPin';
  hideMarker: Scalars['Boolean']['output'];
  latitude: Scalars['Float']['output'];
  longitude: Scalars['Float']['output'];
};

export type LocationPinInput = {
  hideMarker?: InputMaybe<Scalars['Boolean']['input']>;
  latitude?: InputMaybe<Scalars['Float']['input']>;
  longitude?: InputMaybe<Scalars['Float']['input']>;
};

export type LocationRequest = {
  keyword?: InputMaybe<Scalars['String']['input']>;
  locationType?: InputMaybe<EnumLocationType>;
  relationID?: InputMaybe<Scalars['ID']['input']>;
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
  relation?: Maybe<Array<Maybe<Location>>>;
  text: Scalars['String']['output'];
  type: Scalars['Int']['output'];
  uuid: Scalars['String']['output'];
  weight: Scalars['Int']['output'];
};

export type MandatoryFields = {
  __typename?: 'MandatoryFields';
  fields?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  score?: Maybe<Scalars['Int']['output']>;
};

export enum MassUploadStatus {
  Failed = 'FAILED',
  InProgress = 'IN_PROGRESS',
  Success = 'SUCCESS'
}

export type Materials = {
  __typename?: 'Materials';
  buildingMaterials?: Maybe<Array<Maybe<BuildingMaterial>>>;
  floorMaterials?: Maybe<Array<Maybe<FloorMaterial>>>;
};

export type MaterialsInput = {
  buildingMaterials?: InputMaybe<Array<InputMaybe<BuildingMaterial>>>;
  floorMaterials?: InputMaybe<Array<InputMaybe<FloorMaterial>>>;
};

export type MaterialsParam = {
  __typename?: 'MaterialsParam';
  buildingMaterials: Array<FormattedValue>;
  floorMaterials: Array<FormattedValue>;
};

export type Media = {
  __typename?: 'Media';
  count: Scalars['Int']['output'];
  mediaInfo?: Maybe<Array<Maybe<MediaInfo>>>;
  mediaType: MediaType;
  mediaTypeId: Scalars['Int']['output'];
};

export type MediaInfo = {
  __typename?: 'MediaInfo';
  description?: Maybe<Scalars['String']['output']>;
  formatUrl?: Maybe<Scalars['String']['output']>;
  mediaUrl: Scalars['String']['output'];
  order: Scalars['Int']['output'];
  tag?: Maybe<MediaTag>;
  thumbnailUrl?: Maybe<Scalars['String']['output']>;
  time?: Maybe<Time>;
  title?: Maybe<Scalars['String']['output']>;
};

export type MediaInput = {
  lastUrl?: InputMaybe<Scalars['String']['input']>;
  propertyID?: InputMaybe<Scalars['String']['input']>;
  tagID?: InputMaybe<Scalars['ID']['input']>;
  type: MediaType;
  url: Scalars['String']['input'];
};

export type MediaTag = {
  __typename?: 'MediaTag';
  id: Scalars['ID']['output'];
  tagName: Scalars['String']['output'];
};

export enum MediaType {
  Background = 'BACKGROUND',
  Brochure = 'BROCHURE',
  Cover = 'COVER',
  Facility = 'FACILITY',
  Logo = 'LOGO',
  Regular = 'REGULAR',
  Siteplan = 'SITEPLAN',
  Toc = 'TOC',
  Vr360 = 'VR360',
  Youtube = 'YOUTUBE'
}

export type Membership = {
  __typename?: 'Membership';
  areaSpecialist: Scalars['Int']['output'];
  cityQuota?: Maybe<PkgCityQuota>;
  endDate: Scalars['Int']['output'];
  icon: Scalars['String']['output'];
  inHouseMarketingPackageID?: Maybe<Scalars['Int']['output']>;
  isDeveloperPackage?: Maybe<Scalars['Boolean']['output']>;
  isPrimaryPackage?: Maybe<Scalars['Boolean']['output']>;
  membershipPackagesID: Scalars['Int']['output'];
  packageName: Scalars['String']['output'];
  packageType?: Maybe<PackageTypeEnum>;
  packagesListID: Scalars['Int']['output'];
  price: Scalars['Float']['output'];
  quota: Quota;
  quotaDepth: Scalars['Int']['output'];
  quotaPrimary: Scalars['Int']['output'];
  quotaRegular: Scalars['Int']['output'];
  regionName?: Maybe<Scalars['String']['output']>;
  salesRegionID: Scalars['Int']['output'];
  startDate: Scalars['Int']['output'];
  subscribeDate: Scalars['String']['output'];
  upgradeable?: Maybe<Scalars['Boolean']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  ActivateBooster: ActivateBoosterResponse;
  BulkPriorityScoreProjects: BulkPriorityScoreProjectsResponse;
  CreateDeveloper?: Maybe<CreateDeveloperResponse>;
  CreateProject: CreateProjectResponse;
  CreateProjectType: CreateProjectTypeResponse;
  DeleteDeveloper?: Maybe<DeleteDeveloperResponse>;
  DeleteProject: DeleteProjectResponse;
  DeleteProjectType: DeleteProjectTypeResponse;
  DeleteProjectUnit: DeleteProjectUnitResponse;
  JoinOrganization: Scalars['Boolean']['output'];
  SaveProjectUnit: SaveProjectUnitResponse;
  SaveProperty: Property;
  UpdateDefaultImage?: Maybe<Scalars['Boolean']['output']>;
  UpdateDeveloper?: Maybe<UpdateDeveloperResponse>;
  UpdateMedia: MediaInfo;
  UpdateProject: UpdateProjectResponse;
  UpdateProjectType: UpdateProjectTypeResponse;
  UpdateRentAvailability: UpdateRentAvailabilityResponse;
  UpdateStatus: Scalars['Boolean']['output'];
  nndAruok: Scalars['String']['output'];
};


export type MutationActivateBoosterArgs = {
  request: BoosterRequest;
};


export type MutationBulkPriorityScoreProjectsArgs = {
  request?: InputMaybe<BulkPriorityScoreProjectsInput>;
};


export type MutationCreateDeveloperArgs = {
  request?: InputMaybe<CreateDeveloperRequest>;
};


export type MutationCreateProjectArgs = {
  request?: InputMaybe<CreateProjectInput>;
};


export type MutationCreateProjectTypeArgs = {
  request?: InputMaybe<CreateProjectTypeInput>;
};


export type MutationDeleteDeveloperArgs = {
  request?: InputMaybe<DeleteDeveloperRequest>;
};


export type MutationDeleteProjectArgs = {
  request?: InputMaybe<DeleteProjectInput>;
};


export type MutationDeleteProjectTypeArgs = {
  request?: InputMaybe<DeleteProjectTypeInput>;
};


export type MutationDeleteProjectUnitArgs = {
  request?: InputMaybe<DeleteProjectUnitInput>;
};


export type MutationJoinOrganizationArgs = {
  orgID: Scalars['ID']['input'];
  request: JoinOrganizationInput;
};


export type MutationSaveProjectUnitArgs = {
  request?: InputMaybe<SaveProjectUnitInput>;
};


export type MutationSavePropertyArgs = {
  request: PropertyInput;
};


export type MutationUpdateDefaultImageArgs = {
  propertyID?: InputMaybe<Scalars['String']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
};


export type MutationUpdateDeveloperArgs = {
  request?: InputMaybe<UpdateDeveloperRequest>;
};


export type MutationUpdateMediaArgs = {
  request: MediaInput;
};


export type MutationUpdateProjectArgs = {
  request?: InputMaybe<UpdateProjectInput>;
};


export type MutationUpdateProjectTypeArgs = {
  request?: InputMaybe<UpdateProjectTypeInput>;
};


export type MutationUpdateRentAvailabilityArgs = {
  availabilityDate?: InputMaybe<Scalars['String']['input']>;
  propertyID: Scalars['String']['input'];
};


export type MutationUpdateStatusArgs = {
  propertyIDs?: InputMaybe<Array<Scalars['String']['input']>>;
  status: PropertyStatus;
};


export type MutationNndAruokArgs = {
  input: Scalars['String']['input'];
};

export type MyListingRecommendation = {
  __typename?: 'MyListingRecommendation';
  fmtShortText: Scalars['String']['output'];
  fmtText: Scalars['String']['output'];
  recommendation?: Maybe<BoosterRecommendation>;
  shortText: Scalars['String']['output'];
  text: Scalars['String']['output'];
  type: MyListingRecommendationType;
  version: Scalars['String']['output'];
};

export enum MyListingRecommendationType {
  AutoRepost = 'AUTO_REPOST',
  Featured = 'FEATURED',
  Featured7D = 'FEATURED7D',
  Featured7DAutorepost = 'FEATURED7D_AUTOREPOST',
  Featured7DRepost = 'FEATURED7D_REPOST',
  FeaturedAutorepost = 'FEATURED_AUTOREPOST',
  FeaturedRepost = 'FEATURED_REPOST',
  FeaturedRepostTopup = 'FEATURED_REPOST_TOPUP',
  FeaturedTopup = 'FEATURED_TOPUP',
  Highprice = 'HIGHPRICE',
  None = 'NONE',
  Premier = 'PREMIER',
  Premier7D = 'PREMIER7D',
  Premier7DAutorepost = 'PREMIER7D_AUTOREPOST',
  Premier7DRepost = 'PREMIER7D_REPOST',
  PremierAutorepost = 'PREMIER_AUTOREPOST',
  PremierRepost = 'PREMIER_REPOST',
  PremierRepostTopup = 'PREMIER_REPOST_TOPUP',
  PremierTopup = 'PREMIER_TOPUP',
  Repost = 'REPOST'
}

export type NearExpiredListingSummary = {
  __typename?: 'NearExpiredListingSummary';
  label: Scalars['String']['output'];
  online: Scalars['Int']['output'];
  pending: Scalars['Int']['output'];
  sold: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export type NotificationColor = {
  __typename?: 'NotificationColor';
  background: Scalars['String']['output'];
  icon: Scalars['String']['output'];
};

export enum NotificationMessageType {
  LowFeatured = 'LOW_FEATURED',
  LowKredit = 'LOW_KREDIT',
  LowKreditPremier = 'LOW_KREDIT_PREMIER',
  LowPremier = 'LOW_PREMIER'
}

export enum NotificationStatus {
  Read = 'READ',
  Unread = 'UNREAD'
}

export enum OccupancyType {
  PrivateRoom = 'PRIVATE_ROOM',
  SharedRoom = 'SHARED_ROOM',
  WholeVilla = 'WHOLE_VILLA'
}

export type OnlineListingSummary = {
  __typename?: 'OnlineListingSummary';
  label: Scalars['String']['output'];
  total: Scalars['Int']['output'];
  totalApartment: Scalars['Int']['output'];
  totalCommercial: Scalars['Int']['output'];
  totalCommercialSpace: Scalars['Int']['output'];
  totalFactory: Scalars['Int']['output'];
  totalHotel: Scalars['Int']['output'];
  totalHouse: Scalars['Int']['output'];
  totalKost: Scalars['Int']['output'];
  totalLand: Scalars['Int']['output'];
  totalOffice: Scalars['Int']['output'];
  totalShophouse: Scalars['Int']['output'];
  totalVilla: Scalars['Int']['output'];
  totalWarehouse: Scalars['Int']['output'];
};

export enum OpenCobrokeFilter {
  Exclude = 'EXCLUDE',
  Open = 'OPEN'
}

export enum OrgTypeFilter {
  Corporate = 'CORPORATE',
  Homeowner = 'HOMEOWNER',
  Independent = 'INDEPENDENT'
}

export type Organization = {
  __typename?: 'Organization';
  area: Scalars['String']['output'];
  areaSpecialist?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  attributes?: Maybe<OrganizationAttributes>;
  awards?: Maybe<AgentAwards>;
  contacts?: Maybe<Array<Maybe<ContactInfo>>>;
  description: Scalars['String']['output'];
  esLocation?: Maybe<EsLocation>;
  heroMessage?: Maybe<Scalars['String']['output']>;
  instanceInfo?: Maybe<InstanceInfo>;
  languages?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  listingSummary?: Maybe<AgentListingSummary>;
  location?: Maybe<Location>;
  logo: Scalars['String']['output'];
  medias?: Maybe<Array<Maybe<Media>>>;
  name: Scalars['String']['output'];
  organizationType: Scalars['Int']['output'];
  originId: Scalars['String']['output'];
  portalId: Scalars['Int']['output'];
  propertyDistribution?: Maybe<PropertyDistribution>;
  propertySpecialist?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  slug: Scalars['String']['output'];
  socialMedia?: Maybe<SocialMedia>;
  status: Scalars['Int']['output'];
  time?: Maybe<Time>;
  totalListing?: Maybe<TotalListing>;
  totalUser: Scalars['Int']['output'];
  type: FormattedValue;
  url?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export type OrganizationAttributes = {
  __typename?: 'OrganizationAttributes';
  licenseNo?: Maybe<FormattedValue>;
  nib?: Maybe<Scalars['String']['output']>;
  paidStatus?: Maybe<PaidStatus>;
};

export type OtherMedia = {
  __typename?: 'OtherMedia';
  /** List of images within this source group. */
  images: Array<AdsImageV2Parsed>;
  /** The media source category for this group */
  source: OtherMediaSource;
};

/**
 * Input type for other media source groups.
 * Each group represents a media source (e.g., Facebook, Instagram) containing multiple images.
 */
export type OtherMediaInput = {
  /** List of images within this source group. */
  images: Array<AdsImageV2>;
  /** The media source category for this group */
  source: OtherMediaSource;
};

export enum OtherMediaSource {
  Facebook = 'FACEBOOK',
  Google = 'GOOGLE',
  Instagram = 'INSTAGRAM',
  Other = 'OTHER',
  Rumah123 = 'RUMAH123'
}

export type OtherPropertyMedia = {
  __typename?: 'OtherPropertyMedia';
  media?: Maybe<Array<Media>>;
  source?: Maybe<OtherMediaSource>;
};

export type OtherPropertymediaInput = {
  media?: InputMaybe<Array<MediaInput>>;
  source: OtherMediaSource;
};

export enum PackageTypeEnum {
  Inhouse = 'INHOUSE',
  Primary = 'PRIMARY',
  Standard = 'STANDARD'
}

export type PageInfo = {
  __typename?: 'PageInfo';
  hasNextPage: Scalars['Boolean']['output'];
  page: Scalars['Int']['output'];
  perPage: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export type PagePrediction = {
  __typename?: 'PagePrediction';
  buckets?: Maybe<PagePredictionBuckets>;
};

export type PagePredictionBuckets = {
  __typename?: 'PagePredictionBuckets';
  basic?: Maybe<PagePredictionPredictions>;
  basicPulldown?: Maybe<PagePredictionPredictions>;
  basicRepost?: Maybe<PagePredictionPredictions>;
  featured?: Maybe<PagePredictionPredictions>;
  featuredPulldown?: Maybe<PagePredictionPredictions>;
  featuredRepost?: Maybe<PagePredictionPredictions>;
  gts?: Maybe<PagePredictionPredictions>;
  premier?: Maybe<PagePredictionPredictions>;
  premierPulldown?: Maybe<PagePredictionPredictions>;
  premierRepost?: Maybe<PagePredictionPredictions>;
};

export type PagePredictionPredictions = {
  __typename?: 'PagePredictionPredictions';
  count: Scalars['Int']['output'];
  pageFrom: Scalars['Int']['output'];
  pageTo: Scalars['Int']['output'];
};

export enum PageType {
  Nsrp = 'NSRP',
  Srp = 'SRP'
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

export type PaginationResponse = {
  __typename?: 'PaginationResponse';
  page: Scalars['Int']['output'];
  pageCount: Scalars['Int']['output'];
  pageSize: Scalars['Int']['output'];
  totalCount: Scalars['Int']['output'];
};

export type PaidStatus = {
  __typename?: 'PaidStatus';
  expired?: Maybe<Time>;
  isPaid?: Maybe<Scalars['Boolean']['output']>;
};

/**
 * Highlight Partnering Bank information shown under a Project.
 * This section allows project owners to display monthly installment plans (KPR)
 * from one or more partner banks.
 */
export type PartneringBankHighlight = {
  __typename?: 'PartneringBankHighlight';
  /** Logo URL to be shown in the UI */
  bankLogo: Scalars['String']['output'];
  /** Display name of the bank (e.g. "Bank ABC" or "Bank DEF") */
  bankName: Scalars['String']['output'];
  /** Branding color configuration (used for UI theming) */
  color?: Maybe<BankColor>;
  /** the Strapi bank ID (null if manually entered bank) */
  id?: Maybe<Scalars['String']['output']>;
  /** Monthly installment values mapped per housing unit */
  installments?: Maybe<Array<Maybe<Installment>>>;
  /** Indicates whether this is a Syariah (Islamic finance) program */
  isSyariah: Scalars['Boolean']['output'];
  /** Optional program name, e.g., "KPR Fixed 3 Tahun" */
  programName?: Maybe<Scalars['String']['output']>;
};

export type PartneringBankHighlightInput = {
  bankLogo: Scalars['String']['input'];
  bankName: Scalars['String']['input'];
  color?: InputMaybe<BankColorInput>;
  /** Optional: the Strapi bank ID (null if manually entered bank) */
  id?: InputMaybe<Scalars['String']['input']>;
  installments?: InputMaybe<Array<InputMaybe<InstallmentInput>>>;
  isSyariah: Scalars['Boolean']['input'];
  programName?: InputMaybe<Scalars['String']['input']>;
};

export type PatchDeveloperInput = {
  address?: InputMaybe<Scalars['String']['input']>;
  brandColor?: InputMaybe<Scalars['String']['input']>;
  companyDescription?: InputMaybe<Scalars['String']['input']>;
  companyName?: InputMaybe<Scalars['String']['input']>;
  contactNumber?: InputMaybe<Scalars['String']['input']>;
  contactNumber2?: InputMaybe<Scalars['String']['input']>;
  districtId?: InputMaybe<Scalars['Int']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  fax?: InputMaybe<Scalars['String']['input']>;
  logo?: InputMaybe<Scalars['String']['input']>;
  postalCode?: InputMaybe<Scalars['String']['input']>;
  reconcileTotalListing?: InputMaybe<Scalars['Boolean']['input']>;
  website?: InputMaybe<Scalars['String']['input']>;
};

export type PatchProjectInput = {
  activeDate?: InputMaybe<Scalars['String']['input']>;
  ads360?: InputMaybe<Array<InputMaybe<AdsVideoV2>>>;
  adsActive?: InputMaybe<Scalars['String']['input']>;
  adsAddress?: InputMaybe<Scalars['String']['input']>;
  adsAddressNo?: InputMaybe<Scalars['String']['input']>;
  adsBackgroundImage?: InputMaybe<Scalars['String']['input']>;
  adsBrandcolor?: InputMaybe<Scalars['String']['input']>;
  adsContact?: InputMaybe<Scalars['String']['input']>;
  adsContact2?: InputMaybe<Scalars['String']['input']>;
  adsDefaultImage?: InputMaybe<Scalars['String']['input']>;
  adsDescription?: InputMaybe<Scalars['String']['input']>;
  adsEmail?: InputMaybe<Scalars['String']['input']>;
  adsEmail2?: InputMaybe<Scalars['String']['input']>;
  adsEnableGmaps?: InputMaybe<Scalars['Int']['input']>;
  adsExpired?: InputMaybe<Scalars['String']['input']>;
  adsImages?: InputMaybe<Scalars['String']['input']>;
  adsImagesV2?: InputMaybe<Array<InputMaybe<AdsImageV2>>>;
  adsLatitude?: InputMaybe<Scalars['Float']['input']>;
  adsLogo?: InputMaybe<Scalars['String']['input']>;
  adsLongitude?: InputMaybe<Scalars['Float']['input']>;
  adsName?: InputMaybe<Scalars['String']['input']>;
  adsPostcode?: InputMaybe<Scalars['Int']['input']>;
  adsPriceMax?: InputMaybe<Scalars['Float']['input']>;
  adsPriceMin?: InputMaybe<Scalars['Float']['input']>;
  adsProjectId?: InputMaybe<Scalars['Int']['input']>;
  adsPromotion?: InputMaybe<Scalars['String']['input']>;
  adsQuote?: InputMaybe<Scalars['String']['input']>;
  adsStat?: InputMaybe<Scalars['Int']['input']>;
  adsTagline?: InputMaybe<Scalars['String']['input']>;
  adsType?: InputMaybe<Scalars['String']['input']>;
  adsUrlVideo?: InputMaybe<Scalars['String']['input']>;
  adsVideoV2?: InputMaybe<Array<InputMaybe<AdsVideoV2>>>;
  adsWebsite?: InputMaybe<Scalars['String']['input']>;
  adsWhatsapp?: InputMaybe<Scalars['String']['input']>;
  attachment?: InputMaybe<Scalars['String']['input']>;
  attachments?: InputMaybe<Scalars['String']['input']>;
  /**
   * Configuration for Bank & Media campaign CTA (distinct from partneringBanks).
   * Contains information about partner bank, CTA type, and optional redirect URL.
   */
  bankCampaignCTA?: InputMaybe<BankCampaignCtaInput>;
  canDownloadBrochure?: InputMaybe<Scalars['Boolean']['input']>;
  completionDate?: InputMaybe<Scalars['String']['input']>;
  crmId?: InputMaybe<Scalars['String']['input']>;
  developerCompanyId?: InputMaybe<Scalars['Int']['input']>;
  directoryArchitectId?: InputMaybe<Scalars['Int']['input']>;
  directoryContractorId?: InputMaybe<Scalars['Int']['input']>;
  districtId?: InputMaybe<Scalars['Int']['input']>;
  enableBrochure?: InputMaybe<Scalars['Boolean']['input']>;
  expiredDate?: InputMaybe<Scalars['String']['input']>;
  flushAdsImageV2?: InputMaybe<Scalars['Boolean']['input']>;
  flushKeyPointFacilty?: InputMaybe<Scalars['Boolean']['input']>;
  flushKeyPointLocation?: InputMaybe<Scalars['Boolean']['input']>;
  flushKeyPointNeighborhood?: InputMaybe<Scalars['Boolean']['input']>;
  highlightsPromotion?: InputMaybe<Array<InputMaybe<HighlightsPromotionInput>>>;
  imageSiteplan?: InputMaybe<Scalars['String']['input']>;
  isAttachment?: InputMaybe<Scalars['Int']['input']>;
  isInternetAffordable?: InputMaybe<Scalars['Boolean']['input']>;
  isPaid?: InputMaybe<Scalars['Int']['input']>;
  isPremium?: InputMaybe<Scalars['Int']['input']>;
  isReferral?: InputMaybe<Scalars['Int']['input']>;
  isShowAdvertisedInstallmentPerMonth?: InputMaybe<Scalars['Boolean']['input']>;
  isShowCompletedDevelopmentTime?: InputMaybe<Scalars['Boolean']['input']>;
  isShowCompletedYearOnly?: InputMaybe<Scalars['Boolean']['input']>;
  isShowNearbyPoi?: InputMaybe<Scalars['Boolean']['input']>;
  isShowVATExemptLabel?: InputMaybe<Scalars['Boolean']['input']>;
  isTypeOrdered?: InputMaybe<Scalars['String']['input']>;
  isUserAllowSearchMap?: InputMaybe<Scalars['Boolean']['input']>;
  keyPointFacility?: InputMaybe<Array<InputMaybe<KeyPointV2>>>;
  keyPointLocation?: InputMaybe<Array<InputMaybe<KeyPointV2>>>;
  keyPointNeighborhood?: InputMaybe<Array<InputMaybe<KeyPointV2>>>;
  marketingGalleryAddress?: InputMaybe<Scalars['String']['input']>;
  /**
   * List of other media sources (e.g., Rumah123, Facebook, Instagram, Google, Other).
   * The order of this array determines the display order of source groups in the UI.
   * Each source group contains its own set of images.
   */
  otherMedia?: InputMaybe<Array<OtherMediaInput>>;
  /**
   * List of partner banks displayed.
   * The order of this array determines the display order in the UI,
   * from first (top/leftmost) to last (bottom/rightmost).
   */
  partneringBanks?: InputMaybe<Array<InputMaybe<PartneringBankHighlightInput>>>;
  priorityScore?: InputMaybe<Scalars['Int']['input']>;
  priorityScoreRec?: InputMaybe<Scalars['Int']['input']>;
  priorityScoreRecEvergreen?: InputMaybe<Scalars['Int']['input']>;
  priorityScoreRecPostInquiry?: InputMaybe<Scalars['Int']['input']>;
  progressInfo?: InputMaybe<ProgressInfoInput>;
  projectTypeId?: InputMaybe<Scalars['Int']['input']>;
  /** Date when the promotion ends */
  promotionEndDate?: InputMaybe<Scalars['String']['input']>;
  /** Date when the promotion becomes active */
  promotionStartDate?: InputMaybe<Scalars['String']['input']>;
  propertyStatus?: InputMaybe<Scalars['Int']['input']>;
  roadWidth?: InputMaybe<RoadWidth>;
  scenery?: InputMaybe<Scenery>;
  /**
   * Indicates whether the project's promotion should be shared with all subunits.
   * If true, all subunits under this project will automatically inherit the same promotion.
   */
  sharePromoWithAllSubUnits?: InputMaybe<Scalars['Boolean']['input']>;
  /**
   * List of specific subunit IDs that share the project's promotion.
   * This field is only used when `sharePromoWithAllSubUnits` is false.
   * Each listed subunit will inherit the project's promotion settings.
   */
  sharedPromoSubUnitIds?: InputMaybe<Array<Scalars['String']['input']>>;
  siteplanDescription?: InputMaybe<Scalars['String']['input']>;
  testimonial?: InputMaybe<Array<InputMaybe<TestimonialInput>>>;
};

export type PatchProjectTypeInput = {
  description?: InputMaybe<Scalars['String']['input']>;
  isGlobalOrdered?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  projectCategory?: InputMaybe<Scalars['Int']['input']>;
  projectSubCategory?: InputMaybe<Scalars['Int']['input']>;
  projectTypeOrder?: InputMaybe<Scalars['Int']['input']>;
  status?: InputMaybe<Scalars['String']['input']>;
};

export enum PaymentMethod {
  BankTransfer = 'BANK_TRANSFER',
  CreditCard = 'CREDIT_CARD',
  GradualCash = 'GRADUAL_CASH',
  HardCash = 'HARD_CASH',
  Kpa = 'KPA',
  Kpr = 'KPR',
  Kpt = 'KPT',
  Kredit = 'KREDIT',
  Paylater = 'PAYLATER'
}

export type PendingListingSummary = {
  __typename?: 'PendingListingSummary';
  label: Scalars['String']['output'];
  total: Scalars['Int']['output'];
  totalRejected: Scalars['Int']['output'];
};

export type PerformanceData = {
  __typename?: 'PerformanceData';
  PerformanceData?: Maybe<Scalars['Map']['output']>;
  adsId: Scalars['String']['output'];
  adsType: Scalars['String']['output'];
};

export type PerformanceLocation = {
  __typename?: 'PerformanceLocation';
  cityName: Scalars['String']['output'];
  districtName: Scalars['String']['output'];
  provinceName: Scalars['String']['output'];
};

export type PerformanceSummaryData = {
  __typename?: 'PerformanceSummaryData';
  adsId: Scalars['String']['output'];
  adsType: Scalars['String']['output'];
  performanceSummaryData?: Maybe<Scalars['Map']['output']>;
};

export enum Period {
  Daily = 'DAILY',
  Monthly = 'MONTHLY',
  Nightly = 'NIGHTLY',
  Yearly = 'YEARLY'
}

export type PkgCityQuota = {
  __typename?: 'PkgCityQuota';
  primary?: Maybe<Array<Maybe<TotalCityQuota>>>;
  secondary?: Maybe<Array<Maybe<TotalCityQuota>>>;
};

export type PointOfInterest = {
  __typename?: 'PointOfInterest';
  distance: Scalars['String']['output'];
  name: Scalars['String']['output'];
  poiCategoryName: Scalars['String']['output'];
};

export type PopularLocation = {
  __typename?: 'PopularLocation';
  imageURL?: Maybe<Scalars['String']['output']>;
  locationName?: Maybe<Scalars['String']['output']>;
  locationUUIDs?: Maybe<Array<Scalars['String']['output']>>;
  srpUrl?: Maybe<Scalars['String']['output']>;
  totalUser?: Maybe<Scalars['Int']['output']>;
};

export enum PortalId {
  Ipropertysg = 'IPROPERTYSG',
  Nnid = 'NNID',
  Nnsg = 'NNSG',
  Rumah123 = 'RUMAH123'
}

export type PremiumV2 = {
  __typename?: 'PremiumV2';
  adsId?: Maybe<Scalars['Int']['output']>;
  createdBy: Scalars['Int']['output'];
  createdClientType: Scalars['Int']['output'];
  createdDate: Scalars['String']['output'];
  isPremiumBill: Scalars['Int']['output'];
  lastupdatedBy?: Maybe<Scalars['Int']['output']>;
  lastupdatedClientType?: Maybe<Scalars['Int']['output']>;
  lastupdatedDate?: Maybe<Scalars['String']['output']>;
  lastupdatedIp?: Maybe<Scalars['String']['output']>;
  modifiedDate: Scalars['String']['output'];
  premiumActiveDate?: Maybe<Scalars['String']['output']>;
  premiumExpiredDate?: Maybe<Scalars['String']['output']>;
  premiumRenewTime: Scalars['Int']['output'];
  propertyCategory: Scalars['String']['output'];
  propertySubtype: Scalars['String']['output'];
  propertyType: Scalars['String']['output'];
};

export type Price = {
  __typename?: 'Price';
  currency?: Maybe<Currency>;
  currencyType: Scalars['Int']['output'];
  display: Scalars['String']['output'];
  isNegotiable?: Maybe<Scalars['Boolean']['output']>;
  maxValue?: Maybe<Scalars['Float']['output']>;
  minValue?: Maybe<Scalars['Float']['output']>;
  offer: Scalars['Float']['output'];
  paymentMethods?: Maybe<Array<Maybe<PaymentMethod>>>;
  period?: Maybe<Period>;
  rentAvailabilityDate?: Maybe<Scalars['String']['output']>;
  rentPrices?: Maybe<Array<Maybe<RentPrice>>>;
  subDisplay?: Maybe<Scalars['String']['output']>;
  unit?: Maybe<PriceUnit>;
  unitType: Scalars['Int']['output'];
};

export type PriceBoosterPermission = {
  __typename?: 'PriceBoosterPermission';
  crosspost?: Maybe<ProductPrice>;
  repost?: Maybe<BoosterPrice>;
};

export type PriceInput = {
  currency?: InputMaybe<Currency>;
  isNegotiable?: InputMaybe<Scalars['Boolean']['input']>;
  paymentMethods?: InputMaybe<Array<InputMaybe<PaymentMethod>>>;
  period?: InputMaybe<Period>;
  rentAvailabilityDate?: InputMaybe<Scalars['String']['input']>;
  rentPrices?: InputMaybe<Array<RentPriceInput>>;
  unit?: InputMaybe<PriceUnit>;
  value?: InputMaybe<Scalars['Float']['input']>;
  warning: Scalars['Boolean']['input'];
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

export type PriceTier = {
  __typename?: 'PriceTier';
  basic?: Maybe<Scalars['Int']['output']>;
  featured?: Maybe<Scalars['Int']['output']>;
  premier?: Maybe<Scalars['Int']['output']>;
};

export enum PriceUnit {
  PerAre = 'PER_ARE',
  PerHectare = 'PER_HECTARE',
  PerSquaremeter = 'PER_SQUAREMETER',
  Total = 'TOTAL'
}

export type PriceValidationRequest = {
  buildingSize?: InputMaybe<Scalars['Float']['input']>;
  channel: Channel;
  landSize: Scalars['Float']['input'];
  locationUuid: Scalars['String']['input'];
  price?: InputMaybe<Scalars['Float']['input']>;
  propertyType?: InputMaybe<PropertyType>;
  rentPeriod?: InputMaybe<Period>;
};

export type PrimaryListing = {
  __typename?: 'PrimaryListing';
  isViolated: Scalars['Boolean']['output'];
  reasons: Array<Scalars['String']['output']>;
};

export type PrimaryProject = {
  __typename?: 'PrimaryProject';
  articles?: Maybe<Array<Maybe<Article>>>;
  keyPoints?: Maybe<Array<Maybe<KeyPoint>>>;
  pointsOfInterest?: Maybe<Array<Maybe<PointOfInterest>>>;
  projectPropertyTypes?: Maybe<Array<Maybe<FormattedValue>>>;
  promotion?: Maybe<Scalars['String']['output']>;
  promotionEndDate?: Maybe<Scalars['String']['output']>;
  promotionStartDate?: Maybe<Scalars['String']['output']>;
  subUnits?: Maybe<Array<Maybe<SubUnit>>>;
  uniqueFeatures?: Maybe<Array<Maybe<UniqueFeature>>>;
};

export type PrincipalAccess = {
  __typename?: 'PrincipalAccess';
  agentEmail?: Maybe<Scalars['String']['output']>;
  agentID?: Maybe<Scalars['Int']['output']>;
  hasAccess: Scalars['Boolean']['output'];
};

export type PriorityScoreRecInput = {
  isActive: Scalars['Boolean']['input'];
  originalId: Scalars['String']['input'];
  priorityScore?: InputMaybe<Scalars['Int']['input']>;
};

export type PriortyScoreProjectInput = {
  originalId: Scalars['String']['input'];
  priorityScore: Scalars['Int']['input'];
};

export enum ProductBoosterEnum {
  Featured = 'FEATURED',
  Premier = 'PREMIER',
  Repost = 'REPOST',
  TopProperti = 'TOP_PROPERTI'
}

export type ProductBoosterListingPermission = {
  __typename?: 'ProductBoosterListingPermission';
  primary?: Maybe<Array<Maybe<ProductBoosterEnum>>>;
  secondary?: Maybe<Array<Maybe<ProductBoosterEnum>>>;
};

export type ProductBoosterPermission = {
  __typename?: 'ProductBoosterPermission';
  cityPermission?: Maybe<ListingTypeCityPermission>;
  listing?: Maybe<ProductBoosterListingPermission>;
  price?: Maybe<PriceBoosterPermission>;
};

export type ProductPrice = {
  __typename?: 'ProductPrice';
  total?: Maybe<Scalars['Int']['output']>;
  unit?: Maybe<Scalars['String']['output']>;
};

export enum ProductType {
  Cart = 'CART',
  Crosspost = 'CROSSPOST',
  DepthListing = 'DEPTH_LISTING',
  FeaturedListing = 'FEATURED_LISTING',
  Kredit = 'KREDIT',
  Membership = 'MEMBERSHIP',
  PremierListing = 'PREMIER_LISTING',
  Repost = 'REPOST',
  SmartVideo = 'SMART_VIDEO',
  TopProperty = 'TOP_PROPERTY'
}

export type Profile = {
  __typename?: 'Profile';
  adminContact?: Maybe<Scalars['String']['output']>;
  agentType: Scalars['String']['output'];
  boosterInfo: BoosterInfo;
  boosterRecommendation: BoosterRecommendationInfo;
  canCreateCobroke: Scalars['Boolean']['output'];
  companyContract?: Maybe<DateRange>;
  companyId: Scalars['ID']['output'];
  companyName: Scalars['String']['output'];
  contact: ContactInfoProfile;
  crosspost?: Maybe<CrosspostInfo>;
  email: Scalars['String']['output'];
  firstName: Scalars['String']['output'];
  futureMembership?: Maybe<Array<FutureMembership>>;
  hasFreezeListing: Scalars['Boolean']['output'];
  headline: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isHomeowner: Scalars['Boolean']['output'];
  isHomeownerPackage?: Maybe<Scalars['Boolean']['output']>;
  isPrincipal: Scalars['Boolean']['output'];
  lastName: Scalars['String']['output'];
  listingCount: ListingCount;
  locations: Array<Maybe<UserLocation>>;
  membership: Membership;
  nib: Scalars['String']['output'];
  permissions?: Maybe<UserPermission>;
  personalWebFullURL: Scalars['String']['output'];
  picture: Scalars['String']['output'];
  remainingQuota: Scalars['Int']['output'];
  selfPurchaseNumber: Scalars['Int']['output'];
  socialMedia: SocialMedia;
  specialKredits?: Maybe<Array<Maybe<SpecialKredit>>>;
  status: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type ProgressInfo = {
  __typename?: 'ProgressInfo';
  showIndent: Scalars['Boolean']['output'];
  showOnlyYearFinished: Scalars['Boolean']['output'];
};

export type ProgressInfoInput = {
  showIndent: Scalars['Boolean']['input'];
  showOnlyYearFinished: Scalars['Boolean']['input'];
};

export type Project = {
  __typename?: 'Project';
  activeDate?: Maybe<Scalars['String']['output']>;
  ads360?: Maybe<Array<Maybe<AdsVideoV2Parsed>>>;
  adsActive: Scalars['String']['output'];
  adsAddress: Scalars['String']['output'];
  adsAddressNo?: Maybe<Scalars['String']['output']>;
  adsBackgroundImage?: Maybe<Scalars['String']['output']>;
  adsBrandcolor?: Maybe<Scalars['String']['output']>;
  adsContact?: Maybe<Scalars['String']['output']>;
  adsContact2?: Maybe<Scalars['String']['output']>;
  adsDefaultImage: Scalars['String']['output'];
  adsDescription: Scalars['String']['output'];
  adsEmail?: Maybe<Scalars['String']['output']>;
  adsEmail2?: Maybe<Scalars['String']['output']>;
  adsEnableGmaps?: Maybe<Scalars['Int']['output']>;
  adsExpired: Scalars['String']['output'];
  adsImages?: Maybe<Scalars['String']['output']>;
  adsImagesV2?: Maybe<Array<Maybe<AdsImageV2Parsed>>>;
  adsLatitude?: Maybe<Scalars['Float']['output']>;
  adsLogo?: Maybe<Scalars['String']['output']>;
  adsLongitude?: Maybe<Scalars['Float']['output']>;
  adsName: Scalars['String']['output'];
  adsPostcode?: Maybe<Scalars['Int']['output']>;
  adsPriceMax?: Maybe<Scalars['Float']['output']>;
  adsPriceMin?: Maybe<Scalars['Float']['output']>;
  adsProjectId?: Maybe<Scalars['Int']['output']>;
  adsPromotion: Scalars['String']['output'];
  adsQuote: Scalars['String']['output'];
  adsStat: Scalars['Int']['output'];
  adsTagline: Scalars['String']['output'];
  adsType: Scalars['String']['output'];
  adsUrlVideo?: Maybe<Scalars['String']['output']>;
  adsVideoV2?: Maybe<Array<Maybe<AdsVideoV2Parsed>>>;
  adsWebsite?: Maybe<Scalars['String']['output']>;
  adsWhatsapp?: Maybe<Scalars['String']['output']>;
  attachment?: Maybe<Scalars['String']['output']>;
  attachments?: Maybe<Scalars['String']['output']>;
  bankCampaignCTA?: Maybe<BankCampaignCta>;
  canDownloadBrochure?: Maybe<Scalars['Boolean']['output']>;
  completionDate?: Maybe<Scalars['String']['output']>;
  createdBy: Scalars['Int']['output'];
  createdDate: Scalars['String']['output'];
  crmId?: Maybe<Scalars['String']['output']>;
  developer: Developer;
  developerCompanyId: Scalars['Int']['output'];
  directoryArchitectId?: Maybe<Scalars['Int']['output']>;
  directoryContractorId?: Maybe<Scalars['Int']['output']>;
  districtId: Scalars['Int']['output'];
  enableBrochure?: Maybe<Scalars['Boolean']['output']>;
  endedBy?: Maybe<Scalars['Int']['output']>;
  endedDate?: Maybe<Scalars['String']['output']>;
  expiredDate?: Maybe<Scalars['String']['output']>;
  firstActiveDate?: Maybe<Scalars['String']['output']>;
  highlightsPromotion?: Maybe<Array<Maybe<HighlightsPromotion>>>;
  imageSiteplan: Scalars['String']['output'];
  isAttachment: Scalars['Int']['output'];
  isInternetAffordable?: Maybe<Scalars['Boolean']['output']>;
  isPaid: Scalars['Int']['output'];
  isPremium?: Maybe<Scalars['Int']['output']>;
  isReferral: Scalars['Int']['output'];
  isShowAdvertisedInstallmentPerMonth?: Maybe<Scalars['Boolean']['output']>;
  isShowCompletedDevelopmentTime?: Maybe<Scalars['Boolean']['output']>;
  isShowCompletedYearOnly?: Maybe<Scalars['Boolean']['output']>;
  isShowNearbyPoi?: Maybe<Scalars['Boolean']['output']>;
  isShowVATExemptLabel?: Maybe<Scalars['Boolean']['output']>;
  isTypeOrdered: Scalars['String']['output'];
  isUserAllowSearchMap?: Maybe<Scalars['Boolean']['output']>;
  isVerified?: Maybe<Scalars['Boolean']['output']>;
  keyPointFacility?: Maybe<Array<Maybe<KeyPointV2Parsed>>>;
  keyPointLocation?: Maybe<Array<Maybe<KeyPointV2Parsed>>>;
  keyPointNeighborhood?: Maybe<Array<Maybe<KeyPointV2Parsed>>>;
  lastUpdatedBy?: Maybe<Scalars['Int']['output']>;
  lastUpdatedDate?: Maybe<Scalars['String']['output']>;
  location?: Maybe<Array<Maybe<ProjectLocation>>>;
  marketingGalleryAddress?: Maybe<Scalars['String']['output']>;
  modifiedDate: Scalars['String']['output'];
  modifiedDate2?: Maybe<Scalars['String']['output']>;
  otherMedia?: Maybe<Array<OtherMedia>>;
  /** List of partner banks displayed */
  partneringBanks?: Maybe<Array<Maybe<PartneringBankHighlight>>>;
  priorityScore?: Maybe<Scalars['Int']['output']>;
  priorityScoreRec?: Maybe<Scalars['Int']['output']>;
  priorityScoreRecEvergreen?: Maybe<Scalars['Int']['output']>;
  priorityScoreRecPostInquiry?: Maybe<Scalars['Int']['output']>;
  progressInfo?: Maybe<ProgressInfo>;
  projectTypeId?: Maybe<Scalars['Int']['output']>;
  promotionEndDate?: Maybe<Scalars['String']['output']>;
  /** Promotion fields */
  promotionStartDate?: Maybe<Scalars['String']['output']>;
  propertyStatus: Scalars['Int']['output'];
  roadWidth?: Maybe<RoadWidth>;
  scenery?: Maybe<Scenery>;
  sharePromoWithAllSubUnits?: Maybe<Scalars['Boolean']['output']>;
  sharedPromoSubUnitIds?: Maybe<Array<Scalars['String']['output']>>;
  siteplanDescription: Scalars['String']['output'];
  testimonial?: Maybe<Array<Maybe<Testimonial>>>;
};

export type ProjectAuditLog = {
  __typename?: 'ProjectAuditLog';
  lastUpdatedBy: Scalars['String']['output'];
  lastUpdatedDateTime: Scalars['String']['output'];
  project: Project;
};

export type ProjectInput = {
  activeDate?: InputMaybe<Scalars['String']['input']>;
  adsActive: Scalars['String']['input'];
  adsAddress: Scalars['String']['input'];
  adsContact?: InputMaybe<Scalars['String']['input']>;
  adsContact2?: InputMaybe<Scalars['String']['input']>;
  adsDescription: Scalars['String']['input'];
  adsEmail: Scalars['String']['input'];
  adsEmail2?: InputMaybe<Scalars['String']['input']>;
  adsExpired: Scalars['String']['input'];
  adsName: Scalars['String']['input'];
  adsPromotion?: InputMaybe<Scalars['String']['input']>;
  adsTagline: Scalars['String']['input'];
  adsType: Scalars['String']['input'];
  adsWhatsapp: Scalars['String']['input'];
  /**
   * Configuration for Bank & Media campaign CTA (distinct from partneringBanks).
   * Contains information about partner bank, CTA type, and optional redirect URL.
   */
  bankCampaignCTA?: InputMaybe<BankCampaignCtaInput>;
  completionDate: Scalars['String']['input'];
  crmId?: InputMaybe<Scalars['String']['input']>;
  developerCompanyId: Scalars['Int']['input'];
  expiredDate?: InputMaybe<Scalars['String']['input']>;
  highlightsPromotion?: InputMaybe<Array<InputMaybe<HighlightsPromotionInput>>>;
  isPaid: Scalars['Int']['input'];
  isPremium: Scalars['Int']['input'];
  isShowAdvertisedInstallmentPerMonth?: InputMaybe<Scalars['Boolean']['input']>;
  isShowCompletedDevelopmentTime?: InputMaybe<Scalars['Boolean']['input']>;
  isShowCompletedYearOnly?: InputMaybe<Scalars['Boolean']['input']>;
  isShowNearbyPoi?: InputMaybe<Scalars['Boolean']['input']>;
  isShowVATExemptLabel?: InputMaybe<Scalars['Boolean']['input']>;
  isUserAllowSearchMap?: InputMaybe<Scalars['Boolean']['input']>;
  /**
   * List of partner banks displayed.
   * The order of this array determines the display order in the UI,
   * from first (top/leftmost) to last (bottom/rightmost).
   */
  partneringBanks?: InputMaybe<Array<InputMaybe<PartneringBankHighlightInput>>>;
  priorityScore?: InputMaybe<Scalars['Int']['input']>;
  priorityScoreRec?: InputMaybe<Scalars['Int']['input']>;
  priorityScoreRecEvergreen?: InputMaybe<Scalars['Int']['input']>;
  priorityScoreRecPostInquiry?: InputMaybe<Scalars['Int']['input']>;
  progressInfo?: InputMaybe<ProgressInfoInput>;
  projectTypeId: Scalars['Int']['input'];
  /** Date when the promotion ends */
  promotionEndDate?: InputMaybe<Scalars['String']['input']>;
  /** Date when the promotion becomes active */
  promotionStartDate?: InputMaybe<Scalars['String']['input']>;
  /**
   * Indicates whether the project's promotion should be shared with all subunits.
   * If true, all subunits under this project will automatically inherit the same promotion.
   */
  sharePromoWithAllSubUnits?: InputMaybe<Scalars['Boolean']['input']>;
  /**
   * List of specific subunit IDs that share the project's promotion.
   * This field is only used when `sharePromoWithAllSubUnits` is false.
   * Each listed subunit will inherit the project's promotion settings.
   */
  sharedPromoSubUnitIds?: InputMaybe<Array<Scalars['String']['input']>>;
  testimonial?: InputMaybe<Array<InputMaybe<TestimonialInput>>>;
};

export type ProjectLocation = {
  __typename?: 'ProjectLocation';
  level: EnumLocationType;
  name: Scalars['String']['output'];
  uuid: Scalars['ID']['output'];
};

export type ProjectLogsDetail = {
  __typename?: 'ProjectLogsDetail';
  adsProjectId: Scalars['String']['output'];
  changesAt: Scalars['String']['output'];
  eventType: Scalars['String']['output'];
  new?: Maybe<Scalars['Map']['output']>;
  old?: Maybe<Scalars['Map']['output']>;
};

export type ProjectOptionInput = {
  adsName?: InputMaybe<Scalars['String']['input']>;
  adsProjectId?: InputMaybe<Scalars['Int']['input']>;
};

export type ProjectType = {
  __typename?: 'ProjectType';
  adsProjectId: Scalars['Int']['output'];
  adsProjectTypeId?: Maybe<Scalars['Int']['output']>;
  createdBy: Scalars['Int']['output'];
  createdDate: Scalars['String']['output'];
  description: Scalars['String']['output'];
  endedBy?: Maybe<Scalars['Int']['output']>;
  endedDate?: Maybe<Scalars['String']['output']>;
  isGlobalOrdered?: Maybe<Scalars['Boolean']['output']>;
  lastModifiedBy: Scalars['String']['output'];
  modifiedDate?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  projectCategory: Scalars['Int']['output'];
  projectSubcategory: Scalars['Int']['output'];
  projectTypeOrder: Scalars['Int']['output'];
  status: Scalars['String']['output'];
};

export type ProjectTypeInput = {
  adsProjectId: Scalars['Int']['input'];
  adsProjectTypeId?: InputMaybe<Scalars['Int']['input']>;
  description: Scalars['String']['input'];
  isGlobalOrdered?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  projectCategory: Scalars['Int']['input'];
  projectSubcategory: Scalars['Int']['input'];
  projectTypeOrder: Scalars['Int']['input'];
  status: Scalars['String']['input'];
};

export type ProjectUnit = {
  __typename?: 'ProjectUnit';
  advertisedInstallmentPerMonth?: Maybe<Scalars['Float']['output']>;
  completionDate?: Maybe<Scalars['String']['output']>;
  globalOrder: Scalars['Int']['output'];
  highlightsPromotion?: Maybe<Array<Maybe<HighlightsPromotion>>>;
  isReadyToOccupy: Scalars['Boolean']['output'];
  isShowCompletedDevelopmentTime?: Maybe<Scalars['Boolean']['output']>;
  isShowCompletedYearOnly?: Maybe<Scalars['Boolean']['output']>;
  /** Toggle to show remaining units */
  isShowRemainingUnit?: Maybe<Scalars['Boolean']['output']>;
  isSubsidy: Scalars['Boolean']['output'];
  progressInfo?: Maybe<ProgressInfo>;
  projectTypeId: Scalars['Int']['output'];
  /** Promotion Fields */
  promotion?: Maybe<Scalars['String']['output']>;
  promotionEndDate?: Maybe<Scalars['String']['output']>;
  promotionStartDate?: Maybe<Scalars['String']['output']>;
  property: Property;
  /** Remaining unit count */
  remainingUnit?: Maybe<Scalars['Int']['output']>;
};

export type ProjectUnitInput = {
  advertisedInstallmentPerMonth?: InputMaybe<Scalars['Float']['input']>;
  completionDate?: InputMaybe<Scalars['String']['input']>;
  globalOrder: Scalars['Int']['input'];
  isReadyToOccupy: Scalars['Boolean']['input'];
  isShowCompletedDevelopmentTime?: InputMaybe<Scalars['Boolean']['input']>;
  isShowCompletedYearOnly?: InputMaybe<Scalars['Boolean']['input']>;
  /** Toggle to show remaining units */
  isShowRemainingUnit?: InputMaybe<Scalars['Boolean']['input']>;
  isSubsidy: Scalars['Boolean']['input'];
  progressInfo?: InputMaybe<ProgressInfoInput>;
  projectTypeId: Scalars['Int']['input'];
  property: PropertyInput;
  /** Remaining unit count */
  remainingUnit?: InputMaybe<Scalars['Int']['input']>;
};

export type PropConfig = {
  __typename?: 'PropConfig';
  mandatory?: Maybe<MandatoryFields>;
  max?: Maybe<PropertyScore>;
  scoring?: Maybe<Array<Maybe<ScoredFields>>>;
};

export type PropConfigs = {
  __typename?: 'PropConfigs';
  configs?: Maybe<Array<Maybe<PropertyTypeMap>>>;
};

export type PropConfigsV2 = {
  __typename?: 'PropConfigsV2';
  channels?: Maybe<Array<Maybe<PropertyChannelMap>>>;
};

export type Property = {
  __typename?: 'Property';
  additionalAddress: Scalars['String']['output'];
  agent?: Maybe<User>;
  attributes?: Maybe<PropertyAttributes>;
  autoExtendActivePeriod?: Maybe<Scalars['Boolean']['output']>;
  cobroke?: Maybe<Cobroke>;
  depthListing?: Maybe<DepthListingInfo>;
  description: Scalars['String']['output'];
  developer?: Maybe<Developer>;
  formattedPromotion?: Maybe<Array<Maybe<FormattedPromotion>>>;
  installment?: Maybe<FormattedValue>;
  instanceInfo?: Maybe<InstanceInfo>;
  location: Location;
  locationPin?: Maybe<LocationPin>;
  medias: Array<Media>;
  myListingRecommendation?: Maybe<MyListingRecommendation>;
  openCobroke?: Maybe<Scalars['Boolean']['output']>;
  originId?: Maybe<FormattedValue>;
  otherMedia?: Maybe<Array<OtherMedia>>;
  portalId: Scalars['Int']['output'];
  price: Price;
  priceType: FormattedValue;
  primaryListing: PrimaryListing;
  primaryProject?: Maybe<PrimaryProject>;
  project?: Maybe<Project>;
  promotion?: Maybe<Scalars['String']['output']>;
  promotionEndDate?: Maybe<Scalars['String']['output']>;
  promotionStartDate?: Maybe<Scalars['String']['output']>;
  propertyType: FormattedValue;
  rentType: Scalars['Int']['output'];
  repostCreditAmount?: Maybe<Scalars['Int']['output']>;
  repostedDate?: Maybe<Scalars['String']['output']>;
  rotation?: Maybe<RotationDate>;
  score?: Maybe<Scalars['Int']['output']>;
  simpleLocation: SimpleLocation;
  slug: Scalars['String']['output'];
  specialFlag?: Maybe<SpecialFlag>;
  srpUrl: Scalars['String']['output'];
  status: ReaderPropertyStatus;
  subscriptionTierId: Scalars['Int']['output'];
  subscriptionTypeId: Scalars['Int']['output'];
  subscriptions: SubscriptionProperty;
  subtitle: Scalars['String']['output'];
  time: Time;
  title: Scalars['String']['output'];
  topProperty?: Maybe<TopProperty>;
  url?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};


export type PropertyMyListingRecommendationArgs = {
  version?: InputMaybe<RecommendationVersion>;
};

export type PropertyAttributeInput = {
  bathroom?: InputMaybe<Scalars['Int']['input']>;
  bathroomType?: InputMaybe<BathroomType>;
  bedType?: InputMaybe<BedType>;
  bedroom?: InputMaybe<Scalars['Int']['input']>;
  breakfastType?: InputMaybe<BreakfastType>;
  buildingDimension?: InputMaybe<DimesionInput>;
  buildingName?: InputMaybe<Scalars['String']['input']>;
  buildingSize?: InputMaybe<Scalars['Float']['input']>;
  buildingSizeUnit?: InputMaybe<SizeUnit>;
  builtYear?: InputMaybe<Scalars['Int']['input']>;
  carport?: InputMaybe<Scalars['Int']['input']>;
  certification?: InputMaybe<Certificate>;
  commercial?: InputMaybe<CommercialInput>;
  condition?: InputMaybe<PropertyCondition>;
  diningRoom?: InputMaybe<Scalars['Boolean']['input']>;
  electricity?: InputMaybe<Electricity>;
  electricityUnit?: InputMaybe<ElectricityUnit>;
  electricityValue?: InputMaybe<Scalars['Int']['input']>;
  employeeCapacities?: InputMaybe<Scalars['Int']['input']>;
  facilities?: InputMaybe<FacilityV3Input>;
  facilitiesV2?: InputMaybe<FacilitiesV2Input>;
  facility?: InputMaybe<FacilityInput>;
  facing?: InputMaybe<Facing>;
  feeIncludes?: InputMaybe<Array<InputMaybe<FeeIncludes>>>;
  floor?: InputMaybe<Scalars['Int']['input']>;
  furnishing?: InputMaybe<Furnising>;
  garage?: InputMaybe<Scalars['Int']['input']>;
  hasAmdal?: InputMaybe<Scalars['Boolean']['input']>;
  hasAtticRoom?: InputMaybe<Scalars['Boolean']['input']>;
  hasBuildingPermit?: InputMaybe<Scalars['Boolean']['input']>;
  hasIndustrialPermits?: InputMaybe<Scalars['Boolean']['input']>;
  hasMezanin?: InputMaybe<Scalars['Boolean']['input']>;
  hasSharedPromoFromProject?: InputMaybe<Scalars['Boolean']['input']>;
  hasSlf?: InputMaybe<Scalars['Boolean']['input']>;
  hotelFacilities?: InputMaybe<HotelFacilitiesInput>;
  isAssetBank?: InputMaybe<Scalars['Boolean']['input']>;
  isHook?: InputMaybe<Scalars['Boolean']['input']>;
  isInternetAffordable?: InputMaybe<Scalars['Boolean']['input']>;
  isStudioType?: InputMaybe<Scalars['Boolean']['input']>;
  kitchen?: InputMaybe<Scalars['Int']['input']>;
  kostFacilities?: InputMaybe<KostFacilitiesInput>;
  landDimension?: InputMaybe<DimesionInput>;
  landSize?: InputMaybe<Scalars['Float']['input']>;
  maidBathroom?: InputMaybe<Scalars['Int']['input']>;
  maidBedroom?: InputMaybe<Scalars['Int']['input']>;
  materials?: InputMaybe<MaterialsInput>;
  occupancyType?: InputMaybe<OccupancyType>;
  occupants?: InputMaybe<Scalars['Int']['input']>;
  phoneLine?: InputMaybe<Scalars['Int']['input']>;
  propertyConceptAndStyles?: InputMaybe<PropertyConceptAndStyle>;
  propertyLocation?: InputMaybe<PropertyLocationEnum>;
  regulations?: InputMaybe<Array<InputMaybe<Regulations>>>;
  renovationYear?: InputMaybe<Scalars['Int']['input']>;
  roadWidth?: InputMaybe<RoadWidth>;
  roomAllocation?: InputMaybe<RoomAllocation>;
  roomAvailability?: InputMaybe<RoomAvailability>;
  roomSize?: InputMaybe<Scalars['Float']['input']>;
  roomType?: InputMaybe<RoomType>;
  scenery?: InputMaybe<Scenery>;
  sittingRoom?: InputMaybe<Scalars['Boolean']['input']>;
  sizeUnit?: InputMaybe<SizeUnit>;
  storey?: InputMaybe<Scalars['Int']['input']>;
  towerName?: InputMaybe<Scalars['String']['input']>;
  uniqueSellingPoints?: InputMaybe<Array<Scalars['String']['input']>>;
  unitSrpTitle?: InputMaybe<Scalars['String']['input']>;
  venue?: InputMaybe<VenueInput>;
  views?: InputMaybe<Scalars['String']['input']>;
  villa?: InputMaybe<VillaInput>;
  villaFacilities?: InputMaybe<VillaFacilitiesInput>;
  waterSource?: InputMaybe<WaterSource>;
};

export type PropertyAttributes = {
  __typename?: 'PropertyAttributes';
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
  buildingDimension?: Maybe<Dimension>;
  buildingName?: Maybe<FormattedValue>;
  buildingOrientation?: Maybe<FormattedValue>;
  buildingSize?: Maybe<FormattedValue>;
  buildingSizeMax?: Maybe<FormattedValue>;
  buildingSizeMin?: Maybe<FormattedValue>;
  buildingSizeUnit?: Maybe<FormattedValue>;
  buildingYear?: Maybe<FormattedValue>;
  carParkType?: Maybe<FormattedValue>;
  carports?: Maybe<FormattedValue>;
  certification?: Maybe<FormattedValue>;
  code?: Maybe<FormattedValue>;
  commercial?: Maybe<Commercial>;
  completionDate?: Maybe<FormattedValue>;
  conditions?: Maybe<FormattedValue>;
  country?: Maybe<FormattedValue>;
  diningRoom?: Maybe<Scalars['Boolean']['output']>;
  districtCode?: Maybe<FormattedValue>;
  districtName?: Maybe<FormattedValue>;
  electricity?: Maybe<FormattedValue>;
  electricityUnit?: Maybe<FormattedValue>;
  employeeCapacities?: Maybe<Scalars['Int']['output']>;
  estate?: Maybe<FormattedValue>;
  expire?: Maybe<FormattedValue>;
  facilities?: Maybe<FormattedValue>;
  facilitiesV2: FacilityV2;
  facilityV2?: Maybe<FacilitiesV2>;
  facing?: Maybe<FormattedValue>;
  family?: Maybe<FormattedValue>;
  feeIncludes?: Maybe<Array<FormattedValue>>;
  fixtures?: Maybe<FormattedValue>;
  fixtures2?: Maybe<FormattedValue>;
  floors?: Maybe<FormattedValue>;
  furnishing?: Maybe<FormattedValue>;
  garages?: Maybe<FormattedValue>;
  guests?: Maybe<FormattedValue>;
  hasAmdal: Scalars['Boolean']['output'];
  hasAtticRoom: Scalars['Boolean']['output'];
  hasBreakfast?: Maybe<FormattedValue>;
  hasBuildingPermit: Scalars['Boolean']['output'];
  hasIndustrialPermits?: Maybe<Scalars['Boolean']['output']>;
  hasMezanin: Scalars['Boolean']['output'];
  hasSharedProjectPromotion?: Maybe<FormattedValue>;
  hasSlf: Scalars['Boolean']['output'];
  isAssetBank: Scalars['Boolean']['output'];
  isHook?: Maybe<Scalars['Boolean']['output']>;
  isInternetAffordable?: Maybe<Scalars['Boolean']['output']>;
  isPremium?: Maybe<FormattedValue>;
  isRent?: Maybe<FormattedValue>;
  isSale?: Maybe<FormattedValue>;
  isStudioType: Scalars['Boolean']['output'];
  kitchen?: Maybe<FormattedValue>;
  landDimension?: Maybe<Dimension>;
  landSize?: Maybe<FormattedValue>;
  landSizeMax?: Maybe<FormattedValue>;
  landSizeMin?: Maybe<FormattedValue>;
  landSizePSF?: Maybe<FormattedValue>;
  lang?: Maybe<FormattedValue>;
  layDesc?: Maybe<FormattedValue>;
  level?: Maybe<FormattedValue>;
  listingPhoto?: Maybe<FormattedValue>;
  maidBathrooms?: Maybe<FormattedValue>;
  maidBedrooms?: Maybe<FormattedValue>;
  maintain?: Maybe<FormattedValue>;
  maintenanceFee?: Maybe<FormattedValue>;
  materials?: Maybe<Materials>;
  occupancyType?: Maybe<FormattedValue>;
  occupants: Scalars['Int']['output'];
  panolehURL?: Maybe<FormattedValue>;
  phoneLines?: Maybe<FormattedValue>;
  phoneOff?: Maybe<FormattedValue>;
  postalCode?: Maybe<FormattedValue>;
  postedDate?: Maybe<FormattedValue>;
  propertyConceptAndStyles?: Maybe<PropertyConceptAndStyle>;
  propertyGroupTypeCode?: Maybe<FormattedValue>;
  propertyGroupTypeDesc?: Maybe<FormattedValue>;
  propertyLocation?: Maybe<FormattedValue>;
  propertyTypeCode?: Maybe<FormattedValue>;
  propertyTypeDesc?: Maybe<FormattedValue>;
  regulations?: Maybe<Array<FormattedValue>>;
  remarks?: Maybe<FormattedValue>;
  renovationYear?: Maybe<FormattedValue>;
  rentalPSF?: Maybe<FormattedValue>;
  rentalPrice?: Maybe<FormattedValue>;
  roadWidth?: Maybe<FormattedValue>;
  roomAllocation?: Maybe<FormattedValue>;
  roomAvailability?: Maybe<FormattedValue>;
  roomSize: Scalars['Float']['output'];
  roomType?: Maybe<FormattedValue>;
  scenery?: Maybe<FormattedValue>;
  sittingRoom?: Maybe<Scalars['Boolean']['output']>;
  sizeMeasureCode?: Maybe<FormattedValue>;
  sizeUnit?: Maybe<FormattedValue>;
  source?: Maybe<FormattedValue>;
  status?: Maybe<FormattedValue>;
  storey?: Maybe<FormattedValue>;
  street?: Maybe<FormattedValue>;
  temporaryOccupationPermit?: Maybe<FormattedValue>;
  tenureDesc?: Maybe<FormattedValue>;
  tenureID?: Maybe<FormattedValue>;
  totalUnits?: Maybe<FormattedValue>;
  towerName?: Maybe<Scalars['String']['output']>;
  uniqueSellingPoints?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  unit?: Maybe<FormattedValue>;
  unitSrpTitle?: Maybe<FormattedValue>;
  utilities?: Maybe<FormattedValue>;
  venue?: Maybe<Venue>;
  views?: Maybe<FormattedValue>;
  villa?: Maybe<Villa>;
  waterSource?: Maybe<FormattedValue>;
  youtubeID?: Maybe<FormattedValue>;
};

export type PropertyChannelMap = {
  __typename?: 'PropertyChannelMap';
  channel?: Maybe<Channel>;
  types?: Maybe<Array<Maybe<PropertyTypeMap>>>;
};

export enum PropertyConceptAndStyle {
  AmericanClassic = 'AMERICAN_CLASSIC',
  Contemporary = 'CONTEMPORARY',
  Industrial = 'INDUSTRIAL',
  MinimalistModern = 'MINIMALIST_MODERN',
  MinimalistOrSimple = 'MINIMALIST_OR_SIMPLE',
  Modern = 'MODERN',
  ModernGlassHouse = 'MODERN_GLASS_HOUSE',
  Pavilion = 'PAVILION',
  Scandinavian = 'SCANDINAVIAN',
  Townhouse = 'TOWNHOUSE'
}

export enum PropertyCondition {
  Good = 'GOOD',
  MinimumRenovation = 'MINIMUM_RENOVATION',
  NeedRenovation = 'NEED_RENOVATION',
  New = 'NEW',
  Renovated = 'RENOVATED',
  TotalRenovation = 'TOTAL_RENOVATION'
}

export type PropertyDetailParamResponse = {
  __typename?: 'PropertyDetailParamResponse';
  bathroomType?: Maybe<Array<FormattedValue>>;
  bedType?: Maybe<Array<FormattedValue>>;
  breakfastType?: Maybe<Array<FormattedValue>>;
  buildingSize: Array<FormattedValue>;
  certificate?: Maybe<Array<Maybe<FormattedValue>>>;
  electricity?: Maybe<Array<Maybe<FormattedValue>>>;
  electricityUnit?: Maybe<Array<FormattedValue>>;
  face?: Maybe<Array<Maybe<FormattedValue>>>;
  facilitiesV2?: Maybe<FacilityV2Param>;
  facility?: Maybe<Facility>;
  feeIncludes?: Maybe<Array<FormattedValue>>;
  furnitureCondition?: Maybe<Array<Maybe<FormattedValue>>>;
  hotelFacilities: HotelFacilitiesParam;
  imb?: Maybe<Array<Maybe<FormattedValue>>>;
  kostFacilities: KostFacilitiesParam;
  landSize: Array<FormattedValue>;
  materials?: Maybe<MaterialsParam>;
  mediaTags: Array<FormattedValue>;
  occupancyType?: Maybe<Array<FormattedValue>>;
  paymentMethods?: Maybe<Array<FormattedValue>>;
  priceUnit?: Maybe<Array<Maybe<FormattedValue>>>;
  propertyConceptAndStyles?: Maybe<Array<FormattedValue>>;
  propertyCondition?: Maybe<Array<Maybe<FormattedValue>>>;
  propertyLocations?: Maybe<Array<FormattedValue>>;
  regulations?: Maybe<Array<FormattedValue>>;
  roadWidth?: Maybe<Array<FormattedValue>>;
  roomAllocation?: Maybe<Array<FormattedValue>>;
  roomAvailability?: Maybe<Array<FormattedValue>>;
  roomType?: Maybe<Array<FormattedValue>>;
  sceneries?: Maybe<Array<FormattedValue>>;
  sizeUnit?: Maybe<Array<Maybe<FormattedValue>>>;
  villaFacilities: VillaFacilitiesParam;
  waterSources?: Maybe<Array<FormattedValue>>;
};

export type PropertyDistribution = {
  __typename?: 'PropertyDistribution';
  locations?: Maybe<Array<Maybe<Statistic>>>;
  propertyTypes?: Maybe<Array<Maybe<Statistic>>>;
};

export type PropertyFilter = {
  agentIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  agentType?: InputMaybe<AgentType>;
  autoRepostFilter?: InputMaybe<AutoRepostFilter>;
  booster?: InputMaybe<Array<BoosterFilter>>;
  channel?: InputMaybe<Channel>;
  cityIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  cityUuids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  cobroke?: InputMaybe<CobrokeOwnerFilter>;
  companyIds?: InputMaybe<Array<InputMaybe<Scalars['Int']['input']>>>;
  daysToExpired?: InputMaybe<Scalars['Int']['input']>;
  districtIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  excludeDepthListings?: InputMaybe<Scalars['Boolean']['input']>;
  ids?: InputMaybe<Array<Scalars['ID']['input']>>;
  isPriorityListing?: InputMaybe<Scalars['Boolean']['input']>;
  keyword?: InputMaybe<Scalars['String']['input']>;
  keywords?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  listingTypes?: InputMaybe<Array<InputMaybe<ListingTypeEnum>>>;
  minScore?: InputMaybe<Scalars['Int']['input']>;
  openCobroke?: InputMaybe<OpenCobrokeFilter>;
  organizationOriginID?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Range>;
  propertyTypes?: InputMaybe<Array<InputMaybe<PropertyType>>>;
  provinceIds?: InputMaybe<Array<Scalars['ID']['input']>>;
  recommendationVersion?: InputMaybe<RecommendationVersion>;
  status?: InputMaybe<PropertyStatus>;
  userOriginID?: InputMaybe<Scalars['String']['input']>;
  userType?: InputMaybe<Scalars['Int']['input']>;
};

export type PropertyFlags = {
  __typename?: 'PropertyFlags';
  enableBoosterCorrection: Scalars['Boolean']['output'];
};

export type PropertyInput = {
  additionalAddress?: InputMaybe<Scalars['String']['input']>;
  attribute: PropertyAttributeInput;
  autoExtendActivePeriod?: InputMaybe<Scalars['Boolean']['input']>;
  channel: Channel;
  copyToUserId?: InputMaybe<Scalars['Int']['input']>;
  description: Scalars['String']['input'];
  developerOption?: InputMaybe<DeveloperOptionInput>;
  highlightsPromotion?: InputMaybe<Array<InputMaybe<HighlightsPromotionInput>>>;
  isPrimaryProperty?: InputMaybe<Scalars['Boolean']['input']>;
  locationPin?: InputMaybe<LocationPinInput>;
  locations: Array<InputMaybe<LocationInput>>;
  medias: Array<InputMaybe<MediaInput>>;
  openCoBroke?: InputMaybe<Scalars['Boolean']['input']>;
  otherMedia?: InputMaybe<Array<OtherPropertymediaInput>>;
  price: PriceInput;
  projectOption?: InputMaybe<ProjectOptionInput>;
  promotion?: InputMaybe<Scalars['String']['input']>;
  /**
   * Date when the promotion ends.
   * In format RFC3339
   */
  promotionEndDate?: InputMaybe<Scalars['String']['input']>;
  /**
   * Date when the promotion becomes active.
   * In format RFC3339
   */
  promotionStartDate?: InputMaybe<Scalars['String']['input']>;
  propertyID?: InputMaybe<Scalars['String']['input']>;
  score?: InputMaybe<Scalars['Int']['input']>;
  status: PropertyStatus;
  title: Scalars['String']['input'];
  type: PropertyType;
};

export type PropertyLocation = {
  __typename?: 'PropertyLocation';
  name?: Maybe<Scalars['String']['output']>;
  originID?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
};

export enum PropertyLocationEnum {
  Alley = 'ALLEY',
  Country = 'COUNTRY',
  Housing = 'HOUSING',
  Roadside = 'ROADSIDE'
}

export type PropertyLocationFacet = {
  __typename?: 'PropertyLocationFacet';
  facets: Array<Maybe<Aggregation>>;
};

export type PropertyMini = {
  __typename?: 'PropertyMini';
  adsActivationConfig?: Maybe<AdsActivationConfig>;
  adsActivationHistory?: Maybe<Array<AdsActivationHistory>>;
  agent?: Maybe<User>;
  attributes?: Maybe<PropertyAttributes>;
  autoRepost?: Maybe<Array<AutoRepost>>;
  autoRepostConfig?: Maybe<AutoRepostConfig>;
  channel: FormattedValue;
  cobroke?: Maybe<Cobroke>;
  comarketing?: Maybe<Comarketing>;
  createdDate?: Maybe<Scalars['String']['output']>;
  crosspostUrl?: Maybe<Scalars['String']['output']>;
  dashboardRecommendation?: Maybe<DashboardRecommendation>;
  depthListing?: Maybe<DepthListingInfo>;
  description: Scalars['String']['output'];
  expiredCountdown?: Maybe<Scalars['String']['output']>;
  expiredDate?: Maybe<Scalars['String']['output']>;
  expiryBanner?: Maybe<ExpiryBanner>;
  firstActiveDate?: Maybe<Scalars['String']['output']>;
  flags?: Maybe<PropertyFlags>;
  hasCrosspost: Scalars['Boolean']['output'];
  hasSmartVideo: Scalars['Boolean']['output'];
  hasTopProperty: Scalars['Boolean']['output'];
  isPriorityListing?: Maybe<Scalars['Boolean']['output']>;
  listingType?: Maybe<ListingTypeEnum>;
  location: LocationMini;
  locationPin?: Maybe<LocationPin>;
  medias: Array<Media>;
  myListingRecommendation?: Maybe<MyListingRecommendation>;
  onlineDate?: Maybe<Scalars['String']['output']>;
  openCobroke?: Maybe<Scalars['Boolean']['output']>;
  originId: FormattedValue;
  pagePrediction?: Maybe<PagePrediction>;
  performanceSummaryData?: Maybe<Scalars['Map']['output']>;
  price: Price;
  priceType: FormattedValue;
  project?: Maybe<Project>;
  propertyType: FormattedValue;
  recommendation: PropertyRecommendation;
  repostCreditAmount?: Maybe<Scalars['Int']['output']>;
  repostedDate?: Maybe<Scalars['String']['output']>;
  rotation?: Maybe<RotationDate>;
  score: Scalars['Int']['output'];
  showConnectToProjectBadge: Scalars['Boolean']['output'];
  soldDate?: Maybe<Scalars['String']['output']>;
  specialFlag?: Maybe<SpecialFlag>;
  srpPage: SrpRankSummaryData;
  srpUrl: Scalars['String']['output'];
  status: ReaderPropertyStatus;
  subscriptions: SubscriptionProperty;
  time: Time;
  title: Scalars['String']['output'];
  topProperty?: Maybe<TopProperty>;
  url?: Maybe<Scalars['String']['output']>;
};

export type PropertyPage = {
  __typename?: 'PropertyPage';
  pageInfo: PageInfo;
  properties: Array<Maybe<Property>>;
  srpTitle: Scalars['String']['output'];
};

export type PropertyRecommendation = {
  __typename?: 'PropertyRecommendation';
  category: EnumRecommendationCategory;
  message: Scalars['String']['output'];
  percentImpressionIncrease: Scalars['Float']['output'];
  tooltip: PropertyRecommendationTooltip;
};

export type PropertyRecommendationTooltip = {
  __typename?: 'PropertyRecommendationTooltip';
  description: Scalars['String']['output'];
  icon: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type PropertyScore = {
  __typename?: 'PropertyScore';
  scoreValue?: Maybe<Scalars['Int']['output']>;
};

export type PropertySearchRequest = {
  agentOriginIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  agentUUIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  channel?: InputMaybe<Channel>;
  companyOriginIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  companyUUIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  locationIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  originIDs?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  pagination: PaginationRequest;
  propertyStatuses?: InputMaybe<Array<InputMaybe<PropertyStatus>>>;
  propertyTypes?: InputMaybe<Array<InputMaybe<PropertyType>>>;
  sort: PropertySearchSort;
};

export type PropertySearchResponse = {
  __typename?: 'PropertySearchResponse';
  pagination: PaginationResponse;
  properties: Array<Maybe<Property>>;
};

export enum PropertySearchSort {
  Newest = 'NEWEST',
  PriceAsc = 'PRICE_ASC',
  PriceDesc = 'PRICE_DESC'
}

export type PropertySearchSuggestion = {
  __typename?: 'PropertySearchSuggestion';
  boosterType?: Maybe<Scalars['String']['output']>;
  channel?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  cityId?: Maybe<Scalars['Int']['output']>;
  district?: Maybe<Scalars['String']['output']>;
  districtId?: Maybe<Scalars['Int']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  listingType?: Maybe<Scalars['String']['output']>;
  mediaUrl?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['String']['output']>;
  province?: Maybe<Scalars['String']['output']>;
  provinceId?: Maybe<Scalars['Int']['output']>;
  score?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<PropertyStatus>;
  title?: Maybe<Scalars['String']['output']>;
};

export type PropertySearchSuggestionRequest = {
  keyword: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  propertySearchStatus?: InputMaybe<Array<InputMaybe<PropertyStatus>>>;
  propertyTypes?: InputMaybe<Array<InputMaybe<PropertyType>>>;
};

export type PropertySearchSuggestionResponse = {
  __typename?: 'PropertySearchSuggestionResponse';
  highestViews?: Maybe<Array<Maybe<PropertySearchSuggestion>>>;
  latestReposts?: Maybe<Array<Maybe<PropertySearchSuggestion>>>;
  locations?: Maybe<Array<Maybe<PropertySearchSuggestion>>>;
  properties?: Maybe<Array<Maybe<PropertySearchSuggestion>>>;
};

export enum PropertySort {
  AscCreated = 'ASC_CREATED',
  AscModified = 'ASC_MODIFIED',
  BoosterRecommendation = 'BOOSTER_RECOMMENDATION',
  CobrokeDateAsc = 'COBROKE_DATE_ASC',
  CobrokeDateDesc = 'COBROKE_DATE_DESC',
  ComarketingDateAsc = 'COMARKETING_DATE_ASC',
  ComarketingDateDesc = 'COMARKETING_DATE_DESC',
  Created = 'CREATED',
  HighestPrice = 'HIGHEST_PRICE',
  HighestScore = 'HIGHEST_SCORE',
  LowestPrice = 'LOWEST_PRICE',
  LowestScore = 'LOWEST_SCORE',
  Modified = 'MODIFIED',
  MostComarketingAsc = 'MOST_COMARKETING_ASC',
  MostComarketingDesc = 'MOST_COMARKETING_DESC',
  OnlineDateDesc = 'ONLINE_DATE_DESC',
  PageImpressionAsc = 'PAGE_IMPRESSION_ASC',
  PageImpressionDesc = 'PAGE_IMPRESSION_DESC',
  PageRankAsc = 'PAGE_RANK_ASC',
  PageRankDesc = 'PAGE_RANK_DESC',
  PageViewAsc = 'PAGE_VIEW_ASC',
  PageViewDesc = 'PAGE_VIEW_DESC',
  PriorityListingAsc = 'PRIORITY_LISTING_ASC',
  PriorityListingDesc = 'PRIORITY_LISTING_DESC',
  RepostedDateAsc = 'REPOSTED_DATE_ASC',
  RepostedDateDesc = 'REPOSTED_DATE_DESC',
  RepostRecommendation = 'REPOST_RECOMMENDATION'
}

export enum PropertyStatus {
  Deleted = 'DELETED',
  Draft = 'DRAFT',
  Offline = 'OFFLINE',
  Online = 'ONLINE',
  Reject = 'REJECT',
  Rented = 'RENTED',
  Sold = 'SOLD'
}

export enum PropertyType {
  Apartment = 'APARTMENT',
  CommercialSpace = 'COMMERCIAL_SPACE',
  Factory = 'FACTORY',
  Hotel = 'HOTEL',
  House = 'HOUSE',
  Kost = 'KOST',
  Land = 'LAND',
  Office = 'OFFICE',
  ShopHouse = 'SHOP_HOUSE',
  Villa = 'VILLA',
  Warehouse = 'WAREHOUSE'
}

export type PropertyTypeMap = {
  __typename?: 'PropertyTypeMap';
  config?: Maybe<PropConfig>;
  type?: Maybe<PropertyType>;
};

export type Query = {
  __typename?: 'Query';
  AccountExecutive: AccountExecutive;
  Apartments: Array<Basic>;
  Auth: TokenInfo;
  AutoSuggestion?: Maybe<Array<Maybe<AutoSuggestionResponse>>>;
  BoosterInfo: BoosterInfo;
  CalculateLQS: CalculateLqsResponse;
  FilteredListingRecommendations: ListingRecommendationsResponse;
  GetDeveloperDetail?: Maybe<GetDeveloperDetailResponse>;
  GetDevelopers?: Maybe<GetDevelopersResponse>;
  GetLQSConfig?: Maybe<LqsConfigResponse>;
  GetLastHistoryBulkUpdatePriorityScore?: Maybe<GetLastHistoryBulkUpdatePriorityScoreResponse>;
  GetListingSummary: SummaryListingResponse;
  GetPerformanceByDistrict?: Maybe<GetPerformanceByDistrictResponse>;
  GetPerformanceDatasByListingID?: Maybe<Array<Maybe<PerformanceData>>>;
  GetPerformanceSummaryData?: Maybe<PerformanceSummaryData>;
  GetProjectDetail?: Maybe<GetProjectDetailResponse>;
  GetProjectLogsByFilter?: Maybe<GetProjectLogsByFilterResponse>;
  GetProjectLogsDetail?: Maybe<GetProjectLogsDetailResponse>;
  GetProjectTypeDetail?: Maybe<GetProjectTypeDetailResponse>;
  GetProjectTypes?: Maybe<GetProjectTypesResponse>;
  GetProjectUnitDetail?: Maybe<GetProjectUnitDetailResponse>;
  GetProjectUnits?: Maybe<GetProjectUnitsResponse>;
  GetProjects?: Maybe<GetProjectsResponse>;
  GetSRPRankSummary?: Maybe<SrpRankSummaryData>;
  Homepage: HomePageAction;
  HotProperties: Array<Maybe<Property>>;
  ListingBestRepost: Array<PropertyMini>;
  ListingLeapRecommendations: Array<PropertyMini>;
  ListingRecommendations: Array<PropertyMini>;
  ListingTitleSuggestion: ResTitleSuggestion;
  Location?: Maybe<Array<Location>>;
  LocationSuggestion?: Maybe<Array<Location>>;
  Organization: Organization;
  OrganizationByCity: Organization;
  PriceValidation: RestResponse;
  Profile: Profile;
  Properties: PropertyPage;
  Property: Property;
  PropertyDetailParam?: Maybe<PropertyDetailParamResponse>;
  PropertyLocationFacet: PropertyLocationFacet;
  PropertyName?: Maybe<Array<Maybe<Basic>>>;
  PropertySearch: PropertySearchResponse;
  Recommendation: RecommendationResponse;
  RepostManagement: ResRepostManagement;
  SearchSuggestion: PropertySearchSuggestionResponse;
  SecondaryListingLinkedProjects: SecondaryListingsResponse;
  SecondaryListings: SecondaryListingsResponse;
  SmartDescription?: Maybe<Scalars['String']['output']>;
  Suggestions: Array<Maybe<SuggestionResult>>;
  User: User;
  Users: UserPage;
  nndAruok: Scalars['String']['output'];
};


export type QueryApartmentsArgs = {
  first?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
};


export type QueryAutoSuggestionArgs = {
  request: AutoSuggestionRequest;
};


export type QueryCalculateLqsArgs = {
  request: CalculateLqsRequest;
};


export type QueryFilteredListingRecommendationsArgs = {
  filter?: InputMaybe<ListingRecommendationFilter>;
  version?: InputMaybe<RecommendationVersion>;
};


export type QueryGetDeveloperDetailArgs = {
  request?: InputMaybe<GetDeveloperDetailRequest>;
};


export type QueryGetDevelopersArgs = {
  request?: InputMaybe<GetDevelopersRequest>;
};


export type QueryGetLqsConfigArgs = {
  version?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetPerformanceByDistrictArgs = {
  request: GetPerformanceByDistrictRequest;
};


export type QueryGetPerformanceDatasByListingIdArgs = {
  request: GetPerformanceDatasByListingIdRequest;
};


export type QueryGetPerformanceSummaryDataArgs = {
  request: GetPerformanceSummaryDataRequest;
};


export type QueryGetProjectDetailArgs = {
  request?: InputMaybe<GetProjectDetailRequest>;
};


export type QueryGetProjectLogsByFilterArgs = {
  request?: InputMaybe<GetProjectLogsByFilterRequest>;
};


export type QueryGetProjectLogsDetailArgs = {
  request?: InputMaybe<GetProjectLogsDetailRequest>;
};


export type QueryGetProjectTypeDetailArgs = {
  request?: InputMaybe<GetProjectTypeDetailRequest>;
};


export type QueryGetProjectTypesArgs = {
  request?: InputMaybe<GetProjectTypesRequest>;
};


export type QueryGetProjectUnitDetailArgs = {
  request?: InputMaybe<GetProjectUnitDetailRequest>;
};


export type QueryGetProjectUnitsArgs = {
  request?: InputMaybe<GetProjectUnitsRequest>;
};


export type QueryGetProjectsArgs = {
  request?: InputMaybe<GetProjectsRequest>;
};


export type QueryGetSrpRankSummaryArgs = {
  request: GetSrpRankSummaryRequest;
};


export type QueryListingRecommendationsArgs = {
  filter?: InputMaybe<ListingRecommendationFilter>;
  version?: InputMaybe<RecommendationVersion>;
};


export type QueryListingTitleSuggestionArgs = {
  input: PropertyInput;
};


export type QueryLocationArgs = {
  request: LocationRequest;
};


export type QueryLocationSuggestionArgs = {
  keyword: Scalars['String']['input'];
};


export type QueryOrganizationArgs = {
  ID: Scalars['String']['input'];
};


export type QueryOrganizationByCityArgs = {
  cityUUID: Scalars['String']['input'];
};


export type QueryPriceValidationArgs = {
  request: PriceValidationRequest;
};


export type QueryPropertiesArgs = {
  filter?: InputMaybe<PropertyFilter>;
  page: Scalars['Int']['input'];
  perPage: Scalars['Int']['input'];
  sort?: InputMaybe<PropertySort>;
};


export type QueryPropertyArgs = {
  ID: Scalars['ID']['input'];
};


export type QueryPropertyDetailParamArgs = {
  channel?: InputMaybe<Channel>;
  propertyType: PropertyType;
};


export type QueryPropertyLocationFacetArgs = {
  request: PropertySearchRequest;
};


export type QueryPropertyNameArgs = {
  propertyType: PropertyType;
};


export type QueryPropertySearchArgs = {
  request: PropertySearchRequest;
};


export type QueryRecommendationArgs = {
  request: RecommendationRequest;
};


export type QueryRepostManagementArgs = {
  filter?: InputMaybe<RepostManagementFilter>;
  sort?: InputMaybe<PropertySort>;
};


export type QuerySearchSuggestionArgs = {
  request?: InputMaybe<PropertySearchSuggestionRequest>;
};


export type QuerySecondaryListingLinkedProjectsArgs = {
  filter?: InputMaybe<PropertyFilter>;
  multiSort?: InputMaybe<Array<PropertySort>>;
  page: Scalars['Int']['input'];
  perPage: Scalars['Int']['input'];
  projectID: Scalars['Int']['input'];
  sort?: InputMaybe<PropertySort>;
};


export type QuerySecondaryListingsArgs = {
  filter?: InputMaybe<PropertyFilter>;
  multiSort?: InputMaybe<Array<PropertySort>>;
  page: Scalars['Int']['input'];
  perPage: Scalars['Int']['input'];
  sort?: InputMaybe<PropertySort>;
};


export type QuerySmartDescriptionArgs = {
  additionalDesc?: InputMaybe<AdditionalDescription>;
  inp: PropertyInput;
  seed: Scalars['String']['input'];
  tseed: Scalars['String']['input'];
};


export type QuerySuggestionsArgs = {
  keyword: Scalars['String']['input'];
  limitPerType: Scalars['Int']['input'];
};


export type QueryUserArgs = {
  ID: Scalars['String']['input'];
};


export type QueryUsersArgs = {
  filter: UserFilter;
  page?: Scalars['Int']['input'];
  perPage?: Scalars['Int']['input'];
  sort?: InputMaybe<UserSort>;
};


export type QueryNndAruokArgs = {
  input: Scalars['String']['input'];
  limit: Scalars['Int']['input'];
};

export type Quota = {
  __typename?: 'Quota';
  remaining: Scalars['Int']['output'];
  total: Scalars['Int']['output'];
};

export enum RealSubsSort {
  DeveloperNameAsc = 'DEVELOPER_NAME_ASC',
  DeveloperNameDesc = 'DEVELOPER_NAME_DESC',
  EmailAsc = 'EMAIL_ASC',
  EmailDesc = 'EMAIL_DESC',
  ExpiredDateAsc = 'EXPIRED_DATE_ASC',
  ExpiredDateDesc = 'EXPIRED_DATE_DESC',
  HasPrincipalDashboardAsc = 'HAS_PRINCIPAL_DASHBOARD_ASC',
  HasPrincipalDashboardDesc = 'HAS_PRINCIPAL_DASHBOARD_DESC',
  ProjectNameAsc = 'PROJECT_NAME_ASC',
  ProjectNameDesc = 'PROJECT_NAME_DESC'
}

export type Range = {
  from: Scalars['Float']['input'];
  to: Scalars['Float']['input'];
};

export type RangePrice = {
  __typename?: 'RangePrice';
  maxPrice: Scalars['String']['output'];
  minPrice: Scalars['String']['output'];
};

export type RankSummaryData = {
  __typename?: 'RankSummaryData';
  city?: Maybe<CityRankData>;
  district?: Maybe<DistrictRankData>;
};

export enum ReaderPropertyStatus {
  Deleted = 'DELETED',
  Draft = 'DRAFT',
  Online = 'ONLINE',
  Rent = 'RENT',
  Sale = 'SALE',
  Sold = 'SOLD'
}

export enum RecFilterChannel {
  ForRent = 'FOR_RENT',
  ForSale = 'FOR_SALE',
  Recommended = 'RECOMMENDED'
}

export type RecommendationRequest = {
  buildingSize?: InputMaybe<Scalars['Float']['input']>;
  channel: Channel;
  floors?: InputMaybe<Scalars['Int']['input']>;
  landSize?: InputMaybe<Scalars['Float']['input']>;
  locationUuid: Scalars['String']['input'];
  propertyType: PropertyType;
};

export type RecommendationResponse = {
  __typename?: 'RecommendationResponse';
  avg?: Maybe<FormattedValue>;
  max?: Maybe<FormattedValue>;
  min?: Maybe<FormattedValue>;
};

export enum RecommendationType {
  Price = 'PRICE'
}

export enum RecommendationVersion {
  Version_1 = 'VERSION_1',
  Version_2 = 'VERSION_2',
  Version_3 = 'VERSION_3'
}

export enum Regulations {
  Access_24Hr = 'ACCESS_24HR',
  GuestStaying = 'GUEST_STAYING',
  NoRoomEntryForOpposex = 'NO_ROOM_ENTRY_FOR_OPPOSEX',
  NoSmokingArea = 'NO_SMOKING_AREA',
  PetFriendly = 'PET_FRIENDLY'
}

export type RentPrice = {
  __typename?: 'RentPrice';
  isMainPrice: Scalars['Boolean']['output'];
  period: Period;
  price: Scalars['Float']['output'];
};

export type RentPriceInput = {
  isMainPrice: Scalars['Boolean']['input'];
  period: Period;
  price: Scalars['Float']['input'];
};

export type RepostManagementFilter = {
  districtIds?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  keyword?: InputMaybe<Scalars['String']['input']>;
  listingIds?: InputMaybe<Array<InputMaybe<Scalars['ID']['input']>>>;
  page: Scalars['Int']['input'];
  perPage: Scalars['Int']['input'];
  price?: InputMaybe<Range>;
};

export type ResGroup = {
  __typename?: 'ResGroup';
  cover: Scalars['String']['output'];
  endDate: Scalars['String']['output'];
  hasFailStatus?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  schedules?: Maybe<Array<ResSchedule>>;
  totalProperties: Scalars['Int']['output'];
};

export type ResRepostManagement = {
  __typename?: 'ResRepostManagement';
  groups?: Maybe<Array<Maybe<ResGroup>>>;
  page: Scalars['Int']['output'];
  perPage: Scalars['Int']['output'];
  totalCount: Scalars['Int']['output'];
  totalPage: Scalars['Int']['output'];
};

export type ResSchedule = {
  __typename?: 'ResSchedule';
  formatted?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  raw?: Maybe<Array<Maybe<Schedule>>>;
};

export type ResTitleSuggestion = {
  __typename?: 'ResTitleSuggestion';
  suggesstions: Array<CategorizedToken>;
};

export enum Residential {
  JoggingTrack = 'JOGGING_TRACK',
  Mosque = 'MOSQUE',
  Park = 'PARK',
  Pool = 'POOL',
  Security = 'SECURITY'
}

export enum ResidentialFacilityV2 {
  BbqSpot = 'BBQ_SPOT',
  Cctv = 'CCTV',
  JoggingTrack = 'JOGGING_TRACK',
  KidsPlayground = 'KIDS_PLAYGROUND',
  Laundromat = 'LAUNDROMAT',
  MiniMarket = 'MINI_MARKET',
  Mosque = 'MOSQUE',
  OneGateSystem = 'ONE_GATE_SYSTEM',
  Park = 'PARK',
  ParkingAccess = 'PARKING_ACCESS',
  ParkingArea = 'PARKING_AREA',
  Playground = 'PLAYGROUND',
  Restaurant = 'RESTAURANT',
  Rooftop = 'ROOFTOP',
  Security = 'SECURITY',
  Security_24Hours = 'SECURITY_24_HOURS',
  SportClub = 'SPORT_CLUB',
  SwimmingPool = 'SWIMMING_POOL'
}

export type RestResponse = {
  __typename?: 'RestResponse';
  code: Scalars['Int']['output'];
  message?: Maybe<Scalars['String']['output']>;
};

export enum RoadWidth {
  FourCar = 'FOUR_CAR',
  OneCar = 'ONE_CAR',
  ThreeCar = 'THREE_CAR',
  TwoCar = 'TWO_CAR'
}

export enum RoomAllocation {
  KostForAll = 'KOST_FOR_ALL',
  KostForMarriage = 'KOST_FOR_MARRIAGE',
  KostForMen = 'KOST_FOR_MEN',
  KostForWomen = 'KOST_FOR_WOMEN'
}

export enum RoomAvailability {
  In_1Month = 'IN_1_MONTH',
  In_2Months = 'IN_2_MONTHS',
  In_2Weeks = 'IN_2_WEEKS',
  MoreThan_2Months = 'MORE_THAN_2_MONTHS',
  Now = 'NOW'
}

export enum RoomFacility {
  Ac = 'AC',
  Backyard = 'BACKYARD',
  BoxTruckAccess = 'BOX_TRUCK_ACCESS',
  Cctv = 'CCTV',
  ClothesLine = 'CLOTHES_LINE',
  ContainerAccess = 'CONTAINER_ACCESS',
  Elevator = 'ELEVATOR',
  EmployeesMess = 'EMPLOYEES_MESS',
  EmployeeCanteen = 'EMPLOYEE_CANTEEN',
  FishPond = 'FISH_POND',
  FussoAccess = 'FUSSO_ACCESS',
  Genset = 'GENSET',
  Laundromat = 'LAUNDROMAT',
  LoadingDock = 'LOADING_DOCK',
  MeetingRoom = 'MEETING_ROOM',
  MiniMarket = 'MINI_MARKET',
  OfficeRoom = 'OFFICE_ROOM',
  Park = 'PARK',
  ParkingArea = 'PARKING_AREA',
  Phoneline = 'PHONELINE',
  Pool = 'POOL',
  PowerHouse = 'POWER_HOUSE',
  Rooftop = 'ROOFTOP',
  Security = 'SECURITY',
  SmallMosque = 'SMALL_MOSQUE',
  Terrace = 'TERRACE',
  WasteDisposal = 'WASTE_DISPOSAL',
  Wifi = 'WIFI'
}

export enum RoomType {
  Connecting = 'CONNECTING',
  Deluxe = 'DELUXE',
  Disabled = 'DISABLED',
  Double = 'DOUBLE',
  Family = 'FAMILY',
  JuniorSuite = 'JUNIOR_SUITE',
  PresidentialSuite = 'PRESIDENTIAL_SUITE',
  Single = 'SINGLE',
  Smoking = 'SMOKING',
  Standard = 'STANDARD',
  Suite = 'SUITE',
  Superior = 'SUPERIOR',
  Twin = 'TWIN'
}

export type RotationDate = {
  __typename?: 'RotationDate';
  lastRotationDate?: Maybe<Scalars['String']['output']>;
  nextRotationDate?: Maybe<Scalars['String']['output']>;
};

export type Rule = {
  __typename?: 'Rule';
  params?: Maybe<Array<Maybe<RuleParams>>>;
  score?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<RuleType>;
};

export type RuleParams = {
  __typename?: 'RuleParams';
  key?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export enum RuleType {
  AdditionalImage = 'ADDITIONAL_IMAGE',
  CharacterLength = 'CHARACTER_LENGTH',
  Default = 'DEFAULT',
  InitialCaseNonSymbol = 'INITIAL_CASE_NON_SYMBOL',
  InitialImage = 'INITIAL_IMAGE',
  TaggedImage = 'TAGGED_IMAGE'
}

export type SrpRankSummaryData = {
  __typename?: 'SRPRankSummaryData';
  adsId: Scalars['String']['output'];
  adsType: Scalars['String']['output'];
  data?: Maybe<RankSummaryData>;
};

export type SaveProjectUnitInput = {
  projectUnit: ProjectUnitInput;
};

export type SaveProjectUnitResponse = {
  __typename?: 'SaveProjectUnitResponse';
  projectUnit?: Maybe<ProjectUnit>;
  result: ExecutionResult;
};

export enum Scenery {
  Beach = 'BEACH',
  CityPark = 'CITY_PARK',
  Country = 'COUNTRY',
  Mountains = 'MOUNTAINS',
  ResidentialAreas = 'RESIDENTIAL_AREAS',
  Urban = 'URBAN'
}

export type Schedule = {
  __typename?: 'Schedule';
  days?: Maybe<Array<Maybe<Day>>>;
  times?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type ScoredField = {
  __typename?: 'ScoredField';
  rules?: Maybe<Array<Maybe<Rule>>>;
  scoreField?: Maybe<Scalars['String']['output']>;
  totalScore?: Maybe<Scalars['Int']['output']>;
};

export type ScoredFields = {
  __typename?: 'ScoredFields';
  fieldName?: Maybe<Scalars['String']['output']>;
  scoredField?: Maybe<ScoredField>;
};

export type SecondaryListingsResponse = {
  __typename?: 'SecondaryListingsResponse';
  pagination: PaginationResponse;
  properties: Array<PropertyMini>;
  srpTitle: Scalars['String']['output'];
  summary: ListingCount;
};

export type ShowQuotaListingInfo = {
  __typename?: 'ShowQuotaListingInfo';
  primary?: Maybe<Scalars['Boolean']['output']>;
  secondary?: Maybe<Scalars['Boolean']['output']>;
  tooltip?: Maybe<Scalars['Boolean']['output']>;
};

export type SimpleLocation = {
  __typename?: 'SimpleLocation';
  level1Name?: Maybe<Scalars['String']['output']>;
  level2Name?: Maybe<Scalars['String']['output']>;
  level3Name?: Maybe<Scalars['String']['output']>;
  level4Name?: Maybe<Scalars['String']['output']>;
  type: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export enum SizeUnit {
  Are = 'ARE',
  Hectare = 'HECTARE',
  Squaremeter = 'SQUAREMETER'
}

export type SocialMedia = {
  __typename?: 'SocialMedia';
  facebook: Scalars['String']['output'];
  instagram: Scalars['String']['output'];
  link: Scalars['String']['output'];
  linkedin: Scalars['String']['output'];
  twitter: Scalars['String']['output'];
  youtube: Scalars['String']['output'];
};

export enum SocialMediaType {
  Facebook = 'FACEBOOK',
  Instagram = 'INSTAGRAM',
  Linkedin = 'LINKEDIN',
  Tiktok = 'TIKTOK'
}

export type SoldLingListingSummary = {
  __typename?: 'SoldLingListingSummary';
  label: Scalars['String']['output'];
  total: Scalars['Int']['output'];
  totalExpired: Scalars['Int']['output'];
};

export type SortRequest = {
  identifier: Scalars['String']['input'];
  isReversed: Scalars['Boolean']['input'];
};

export type SortRequestParsed = {
  __typename?: 'SortRequestParsed';
  identifier: Scalars['String']['output'];
  isReversed: Scalars['Boolean']['output'];
};

export enum Source {
  AwsSource = 'AWS_SOURCE',
  GcsSource = 'GCS_SOURCE',
  UnknownSource = 'UNKNOWN_SOURCE'
}

export type SpecialFlag = {
  __typename?: 'SpecialFlag';
  hasBoosterButton: Scalars['Boolean']['output'];
  isFavorite: Scalars['Boolean']['output'];
  isHighlighted: Scalars['Boolean']['output'];
  isNpl: Scalars['Boolean']['output'];
  isPrimaryProject: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
};

export type SpecialKredit = {
  __typename?: 'SpecialKredit';
  endDate?: Maybe<Scalars['String']['output']>;
  startDate?: Maybe<Scalars['String']['output']>;
  totalAmount?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export enum SportFacility {
  BadmintonCourt = 'BADMINTON_COURT',
  BasketballCourt = 'BASKETBALL_COURT',
  Gymnastics = 'GYMNASTICS',
  JoggingTrack = 'JOGGING_TRACK',
  SoccerField = 'SOCCER_FIELD',
  TennisCourt = 'TENNIS_COURT',
  VolleyballCourt = 'VOLLEYBALL_COURT'
}

export type Statistic = {
  __typename?: 'Statistic';
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  total?: Maybe<Scalars['Int']['output']>;
};

export type SubHeadline = {
  __typename?: 'SubHeadline';
  caption?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type SubUnit = {
  __typename?: 'SubUnit';
  name: Scalars['String']['output'];
  properties?: Maybe<Array<Maybe<Property>>>;
};

export type SubscriptionProperty = {
  __typename?: 'SubscriptionProperty';
  isNotificationRead?: Maybe<Scalars['Boolean']['output']>;
  parentSubscription?: Maybe<Scalars['String']['output']>;
  productDisplayId?: Maybe<Scalars['Int']['output']>;
  propertyUuid: Scalars['String']['output'];
  status: Scalars['Int']['output'];
  subscriptionTierId: Scalars['Int']['output'];
  time: Time;
  type: FormattedValue;
  usageCounter?: Maybe<Scalars['Int']['output']>;
  usageQuota?: Maybe<Scalars['Int']['output']>;
  uuid: Scalars['String']['output'];
};

export enum SuggestionKind {
  Developer = 'DEVELOPER',
  Location = 'LOCATION',
  Organization = 'ORGANIZATION',
  Property = 'PROPERTY',
  User = 'USER'
}

export type SuggestionResult = {
  __typename?: 'SuggestionResult';
  building?: Maybe<Basic>;
  city?: Maybe<Basic>;
  district?: Maybe<Basic>;
  estate?: Maybe<Basic>;
  image?: Maybe<Scalars['String']['output']>;
  kind: SuggestionKind;
  label: Scalars['String']['output'];
  level?: Maybe<Scalars['Int']['output']>;
  locationType?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  originId?: Maybe<Scalars['String']['output']>;
  portalId: Scalars['Int']['output'];
  postalCode?: Maybe<Basic>;
  price?: Maybe<FormattedValue>;
  propertyType?: Maybe<Scalars['Int']['output']>;
  province?: Maybe<Basic>;
  street?: Maybe<Basic>;
  subTitle: Scalars['String']['output'];
  text?: Maybe<Scalars['String']['output']>;
  title: Scalars['String']['output'];
  url?: Maybe<Scalars['String']['output']>;
  uuid: Scalars['String']['output'];
  village?: Maybe<Basic>;
  weight?: Maybe<Scalars['Int']['output']>;
};

export type SummaryListingResponse = {
  __typename?: 'SummaryListingResponse';
  nearExpired: NearExpiredListingSummary;
  online: OnlineListingSummary;
  pending: PendingListingSummary;
  sold: SoldLingListingSummary;
};

export type Testimonial = {
  __typename?: 'Testimonial';
  ctaText?: Maybe<Scalars['String']['output']>;
  ctaType?: Maybe<Scalars['String']['output']>;
  hightlightScript: Scalars['String']['output'];
  profileUrl: Scalars['String']['output'];
  subHeading: Scalars['String']['output'];
  thumbnailUrl: Scalars['String']['output'];
  title: Scalars['String']['output'];
  videoUrl: Scalars['String']['output'];
};

export type TestimonialInput = {
  ctaText?: InputMaybe<Scalars['String']['input']>;
  ctaType?: InputMaybe<Scalars['String']['input']>;
  hightlightScript: Scalars['String']['input'];
  profileUrl: Scalars['String']['input'];
  subHeading: Scalars['String']['input'];
  thumbnailUrl: Scalars['String']['input'];
  title: Scalars['String']['input'];
  videoUrl: Scalars['String']['input'];
};

export type Time = {
  __typename?: 'Time';
  created: Scalars['Int']['output'];
  expired: Scalars['Int']['output'];
  posted: Scalars['Int']['output'];
  published: Scalars['Int']['output'];
  removed: Scalars['Int']['output'];
  reposted?: Maybe<Scalars['Int']['output']>;
  sold?: Maybe<Scalars['Int']['output']>;
  updated: Scalars['Int']['output'];
};

export enum TitleSuggesstionCategory {
  Accessibility = 'ACCESSIBILITY',
  AttrCertificate = 'ATTR_CERTIFICATE',
  AttrFloor = 'ATTR_FLOOR',
  Location = 'LOCATION',
  PropertyType = 'PROPERTY_TYPE',
  SellingPoint = 'SELLING_POINT'
}

export type TokenInfo = {
  __typename?: 'TokenInfo';
  accessToken: Scalars['String']['output'];
  issuedAt: Scalars['Int']['output'];
  marketAccessToken: Scalars['String']['output'];
  profile: Profile;
  userID: Scalars['Int']['output'];
  userRole: Scalars['String']['output'];
};

export type TopProperty = {
  __typename?: 'TopProperty';
  endCountDown?: Maybe<Scalars['String']['output']>;
  endDate?: Maybe<Scalars['String']['output']>;
  isActive?: Maybe<Scalars['Boolean']['output']>;
  isBooked?: Maybe<Scalars['Boolean']['output']>;
  startDate?: Maybe<Scalars['String']['output']>;
};

export type TotalCityQuota = {
  __typename?: 'TotalCityQuota';
  cityIDs?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
  total?: Maybe<Scalars['Int']['output']>;
};

export type TotalListing = {
  __typename?: 'TotalListing';
  online: Scalars['Int']['output'];
  rented: Scalars['Int']['output'];
  sold: Scalars['Int']['output'];
};

export type TraditionalPaginationRequest = {
  countTotal?: InputMaybe<Scalars['Boolean']['input']>;
  limit: Scalars['Int']['input'];
  offset: Scalars['Int']['input'];
  sort?: InputMaybe<Array<InputMaybe<SortRequest>>>;
};

export type TraditionalPaginationRequestParsed = {
  __typename?: 'TraditionalPaginationRequestParsed';
  countTotal?: Maybe<Scalars['Boolean']['output']>;
  limit: Scalars['Int']['output'];
  offset: Scalars['Int']['output'];
  sort?: Maybe<Array<Maybe<SortRequestParsed>>>;
};

export type TraditionalPaginationResponse = {
  __typename?: 'TraditionalPaginationResponse';
  count?: Maybe<Scalars['Int']['output']>;
  paginationRequest?: Maybe<TraditionalPaginationRequestParsed>;
};

export type UniqueFeature = {
  __typename?: 'UniqueFeature';
  featureDescription: Scalars['String']['output'];
  featureImageUrl: Scalars['String']['output'];
  featureTitle: Scalars['String']['output'];
};

export type UpdateDeveloperRequest = {
  developer: PatchDeveloperInput;
  developerCompanyId: Scalars['Int']['input'];
};

export type UpdateDeveloperResponse = {
  __typename?: 'UpdateDeveloperResponse';
  data: Developer;
  result: ExecutionResult;
};

export type UpdateProjectInput = {
  adsProjectId: Scalars['Int']['input'];
  project: PatchProjectInput;
};

export type UpdateProjectResponse = {
  __typename?: 'UpdateProjectResponse';
  data?: Maybe<Project>;
  result: ExecutionResult;
};

export type UpdateProjectTypeInput = {
  adsProjectTypeId: Scalars['Int']['input'];
  patchProjectType: PatchProjectTypeInput;
};

export type UpdateProjectTypeResponse = {
  __typename?: 'UpdateProjectTypeResponse';
  projectType?: Maybe<ProjectType>;
  result: ExecutionResult;
};

export type UpdateRentAvailabilityResponse = {
  __typename?: 'UpdateRentAvailabilityResponse';
  rentAvailabilityDate?: Maybe<Scalars['String']['output']>;
};

export type User = {
  __typename?: 'User';
  address: Scalars['String']['output'];
  agentAwards?: Maybe<Array<Maybe<AgentAwardV2>>>;
  alias: Scalars['String']['output'];
  areaSpecialist: Array<Scalars['String']['output']>;
  attributes?: Maybe<UserAttributes>;
  awards?: Maybe<AgentAwards>;
  contacts?: Maybe<Array<Maybe<ContactInfo>>>;
  description: Scalars['String']['output'];
  instanceInfo?: Maybe<InstanceInfo>;
  languages: Array<Scalars['String']['output']>;
  listingSummary?: Maybe<AgentListingSummary>;
  medias?: Maybe<Array<Maybe<Media>>>;
  name: Scalars['String']['output'];
  organization?: Maybe<Organization>;
  originId: Scalars['String']['output'];
  picture: Scalars['String']['output'];
  portalId: Scalars['Int']['output'];
  propertyDistribution?: Maybe<PropertyDistribution>;
  propertySpecialist: Array<Scalars['String']['output']>;
  socialMedia?: Maybe<SocialMedia>;
  time?: Maybe<Time>;
  totalListing?: Maybe<TotalListing>;
  url?: Maybe<Scalars['String']['output']>;
  userType: Scalars['Int']['output'];
  username: Scalars['String']['output'];
  uuid: Scalars['String']['output'];
};

export type UserAttributes = {
  __typename?: 'UserAttributes';
  ceaRegNo?: Maybe<FormattedValue>;
  colorId?: Maybe<Scalars['String']['output']>;
  connected3rdPartyAccounts?: Maybe<Connected3rdPartyAccounts>;
  galleries?: Maybe<Array<UserGallery>>;
  handpicked3rdPartyAccountPosts?: Maybe<Array<Handpicked3rdPartyAccountPost>>;
  handpickedListings?: Maybe<Array<HandpickedListing>>;
  isHomeOwner: Scalars['Boolean']['output'];
  isVerified?: Maybe<Scalars['Boolean']['output']>;
  likeStatsSummary?: Maybe<LikeStatsSummary>;
  nib?: Maybe<Scalars['String']['output']>;
  organizationNib?: Maybe<Scalars['String']['output']>;
  templateId?: Maybe<Scalars['String']['output']>;
};

export type UserFilter = {
  /**
   * If set to `true`, only agent with at least one active award (valid period)
   * will be included in the results.
   */
  hasAward?: InputMaybe<Scalars['Boolean']['input']>;
  /** If set to `true`, deduplicate users by phone number. */
  isNeedDeduplicate?: InputMaybe<Scalars['Boolean']['input']>;
  keyword?: InputMaybe<Scalars['String']['input']>;
  languages: Array<Scalars['String']['input']>;
  locations: Array<UserLocationFilter>;
  orgType?: InputMaybe<OrgTypeFilter>;
  orgTypes?: InputMaybe<Array<OrgTypeFilter>>;
  organizationUuid?: InputMaybe<Scalars['String']['input']>;
  specialists: Array<Scalars['String']['input']>;
  uuid?: InputMaybe<Scalars['String']['input']>;
};

export type UserGallery = {
  __typename?: 'UserGallery';
  /** Caption text for the gallery image */
  caption?: Maybe<Scalars['String']['output']>;
  /** URL of the gallery image */
  imageUrl: Scalars['String']['output'];
  /** Date when the image was uploaded */
  uploadDate?: Maybe<Scalars['String']['output']>;
};

export type UserLocation = {
  __typename?: 'UserLocation';
  id: Scalars['Int']['output'];
  level: Scalars['Int']['output'];
  name: Scalars['String']['output'];
};

export type UserLocationFilter = {
  level: EnumLocationType;
  uuid: Scalars['ID']['input'];
};

export type UserPage = {
  __typename?: 'UserPage';
  pageInfo: PageInfo;
  users: Array<User>;
};

export type UserPermission = {
  __typename?: 'UserPermission';
  booster?: Maybe<ProductBoosterPermission>;
  listing?: Maybe<ListingPermission>;
};

export enum UserSort {
  AwardRankHighest = 'AWARD_RANK_HIGHEST',
  MostLikes = 'MOST_LIKES',
  MostListing = 'MOST_LISTING',
  MostRented = 'MOST_RENTED',
  MostSold = 'MOST_SOLD',
  Newest = 'NEWEST',
  NewListing = 'NEW_LISTING',
  Oldest = 'OLDEST',
  Recommendation = 'RECOMMENDATION'
}

export type UserSpecialist = {
  __typename?: 'UserSpecialist';
  apartments: Array<Maybe<User>>;
  commercials: Array<Maybe<User>>;
  expatriats: Array<Maybe<User>>;
  recommendations: Array<Maybe<User>>;
  villas: Array<Maybe<User>>;
};

export type Venue = {
  __typename?: 'Venue';
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export type VenueInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type Video = {
  __typename?: 'Video';
  date: Scalars['String']['output'];
  thumbnailUrl: Scalars['String']['output'];
  title: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type Villa = {
  __typename?: 'Villa';
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export type VillaFacilities = {
  __typename?: 'VillaFacilities';
  general?: Maybe<Array<VillaFacility_General>>;
  room?: Maybe<Array<VillaFacility_Room>>;
};

export type VillaFacilitiesInput = {
  general?: InputMaybe<Array<InputMaybe<VillaFacility_General>>>;
  room?: InputMaybe<Array<InputMaybe<VillaFacility_Room>>>;
};

export type VillaFacilitiesParam = {
  __typename?: 'VillaFacilitiesParam';
  general?: Maybe<Array<FormattedValue>>;
  room?: Maybe<Array<FormattedValue>>;
};

export enum VillaFacility_General {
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
  Wifi = 'WIFI',
  Workspace = 'WORKSPACE'
}

export enum VillaFacility_Room {
  Ac = 'AC',
  CableTv = 'CABLE_TV',
  ExtraBed = 'EXTRA_BED',
  HairDryer = 'HAIR_DRYER',
  Refrigerator = 'REFRIGERATOR',
  Telephone = 'TELEPHONE',
  Toiletries = 'TOILETRIES',
  Wastafel = 'WASTAFEL',
  WaterHeater = 'WATER_HEATER',
  Wifi = 'WIFI'
}

export type VillaInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export enum WaterSource {
  Drill = 'DRILL',
  Excavation = 'EXCAVATION',
  Infiltration = 'INFILTRATION',
  PamOrPdam = 'PAM_OR_PDAM',
  Pump = 'PUMP'
}
