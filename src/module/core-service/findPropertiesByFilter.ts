import {
  EnumStatusProperty,
  EnumSubChannel,
  FindPropertiesByFiltersRequest,
  PropertySearchSort,
  Query,
} from "../codegen/core-gql";
import { coreQuery } from "./helper";

const defaultQuery = `
fragment attributes on FormattedValue {
        name
        label
        value
        formattedValue
    }

    fragment medias on Media {
        count
        mediaTypeId
        mediaType
        mediaInfo {
            mediaUrl
            order
            title
            thumbnailUrl
            formatUrl
            time {
                created
                updated
                published
                removed
                updated
            }
        }
    }
query
	FindPropertiesByFilters ($request: FindPropertiesByFiltersRequest) {
		FindPropertiesByFilters (request: $request) {
            paginationResponse {
                page
                pageSize
                totalCount
                pageCount
            }
            parsedRequest {
                title
                filterEncoded
            }
			properties {
                slug
                overview
                coBroke {
                    status
                    badge
                    cta
                    subsidiaryStatus
                }
                gtsLabel
                subscriptionTierId
				uuid
                instanceInfo {
                    status
                }
                subscriptionTypeId
                originId {
                    formattedValue
                }
				price {
					display
				}
                propertyType {
                    formattedValue
                    value
                }
                primaryProject {
                    isPrimary
                    originId
                    developerName
                    projectType
                    promotionEndDate
          			promotionStartDate
                    formattedPromotion {
                        iconType
                        text
                        bgColor
                        textColor
                    }
                    bankCampaignCTA {
                        id
                        bankName
                        bankLogo
                        color {
                            main
                            secondary
                        }
                        ctaType
                        redirectUrl
                        textDesktop
                        textMsite
                    }
                    parent {
                        uuid
                        originId
                        medias {
                            mediaInfo {
                                mediaUrl
                                formatUrl
                            }
                            mediaType
                        }
                        title
                        price {
                            display
                        }
                        agent {
                            name
                            marketerType {
                                id
                                value
                            }
                        }
                        url
                    }
                    projectPropertyTypes {
                        ...attributes
                    }
                    keyPoints {
                        title
                        description
                    }
                    uniqueFeatures {
                        featureTitle
                        featureDescription
                        featureImageUrl
                    }
                    isShowAdvertisedInstallmentPerMonth
                    subUnits {
                        name
                        properties {
                            additionalAddress
                            url
                            promotionEndDate
          					promotionStartDate
                            promotion
                            formattedPromotion {
                                bgColor
                                iconType
                                text
                                textColor
                            }
                            agent {
                                marketerType {
                                    id
                                    value
                                }
                                uuid
                                name
                                time {
                                    created
                                    updated
                                    published
                                    removed
                                    updated
                                }
                                contacts {
                                    contactType
                                    value
                                }
                                medias {
                                    ...medias
                                }
                                organization {
                                    originId
                                    name
                                    medias {
                                        ...medias
                                    }
                                }
                            }
                            attributes {
                                hasSharedPromoFromProject {
                                    ...attributes
                                }
                                remainingUnit {
                                    ...attributes
                                }
                                isShowNearbyPoi {
                                    ...attributes
                                }
                                isShowRemainingUnit {
                                    ...attributes
                                }
                                isSubsidy {
                                    ...attributes
                                }
                                isStudioType {
                                    ...attributes
                                }
                                paymentMethod {
                                    ...attributes
                                }
                                bedrooms {
                                    ...attributes
                                }
                                carports {
                                    ...attributes
                                }
                                garages {
                                    ...attributes
                                }
                                bathrooms {
                                    ...attributes
                                }
                                landSize {
                                    ...attributes
                                }
                                buildingSize {
                                    ...attributes
                                }
                                buildingName {
                                    ...attributes
                                }
                                furnishing {
                                    ...attributes
                                }
                                conditions {
                                    ...attributes
                                }
                                floors {
                                    ...attributes
                                }
                                maidBedrooms {
                                    ...attributes
                                }
                                maidBathrooms {
                                    ...attributes
                                }
                                certification {
                                    ...attributes
                                }
                                phoneLines {
                                    ...attributes
                                }
                                electricity {
                                    ...attributes
                                }
                                facilities {
                                    ...attributes
                                }
                                advertisedInstallmentPerMonth {
                                    ...attributes
                                }
                                roomFacilities {
                                    ...attributes
                                }
                                residentialFacilities {
                                    ...attributes
                                }
                                villaFacilitiesGeneral {
                                    ...attributes
                                }
                            }
                            description
                            fullAddress
                            location {
                                uuid
                                level
                                name
                                text
                                locationType
                            }
                            locationPin {
                                latitude
                                longitude
                            }
                            originId {
                                ...attributes
                            }
                            medias {
                                ...medias
                            }
                            price {
                                display
                                offer
                            }
                            priceType {
                                ...attributes
                            }
                            propertyType {
                                ...attributes
                            }
                            rentType
                            subscriptionTierId
                            subscriptionTypeId
                            time {
                                created
                                updated
                                published
                                removed
                                updated
                            }
                            title
                            uuid
                        }
                    }
                }
                priceType {
                    formattedValue
                    value
                }
                projectOriginId
				url
				title
                shortDescription
				locationPin {
					latitude
					longitude
				}
				location {
                    text
                    province {
                        id
                        name
                    }
                    city {
                        id
                        name
                    }
                    district {
                        id
                        name
                    }
                }
				price {
                    display
                    offer
                    minValue
                    maxValue
                    offerLandPerMeter
                    offerPerMeter
                    displayOfferPerMeter
                    totalDisplay
                    marketValuation {
                        district {
                            districtUuid
                            cityUuid
                            marketPrice {
                                currencyType
                                display
                                offer
                            }
                            savingsAgainstMarket {
                                currencyType
                                display
                                offer
                            }
                            landValuationPerSquareMeter {
                                currencyType
                                display
                                offer
                            }
                            buildingValuationPerSquareMeter {
                                currencyType
                                display
                                offer
                            }
                        }
                        city {
                            districtUuid
                            cityUuid
                            marketPrice {
                                currencyType
                                display
                                offer
                            }
                            savingsAgainstMarket {
                                currencyType
                                display
                                offer
                            }
                            landValuationPerSquareMeter {
                                currencyType
                                display
                                offer
                            }
                            buildingValuationPerSquareMeter {
                                currencyType
                                display
                                offer
                            }
                        }
                    }
                }
                attributes {
                    isSubsidy {
                        ...attributes
                    }
                    isStudioType {
                        ...attributes
                    }
                    paymentMethod {
                        ...attributes
                    }
                    bedrooms {
                        ...attributes
                    }
                    carports {
                        ...attributes
                    }
                    garages {
                        ...attributes
                    }
                    bathrooms {
                        ...attributes
                    }
                    landSize {
                        ...attributes
                    }
                    buildingSize {
                        ...attributes
                    }
                    buildingName {
                        ...attributes
                    }
                    furnishing {
                        ...attributes
                    }
                    conditions {
                        ...attributes
                    }
                    floors {
                        ...attributes
                    }
                    maidBedrooms {
                        ...attributes
                    }
                    maidBathrooms {
                        ...attributes
                    }
                    certification {
                        ...attributes
                    }
                    phoneLines {
                        ...attributes
                    }
                    electricity {
                        ...attributes
                    }
                    facilities {
                        ...attributes
                    }
                    advertisedInstallmentPerMonth {
                        ...attributes
                    }
                    roomFacilities {
                        ...attributes
                    }
                    residentialFacilities {
                        ...attributes
                    }
                    villaFacilitiesGeneral {
                        ...attributes
                    }
                    unitSrpTitle {
                        ...attributes
                    }
                }
                attributes {
                    isSubsidy {
                        ...attributes
                    }
                    isStudioType {
                        ...attributes
                    }
                    paymentMethod {
                        ...attributes
                    }
                    bedrooms {
                        ...attributes
                    }
                    carports {
                        ...attributes
                    }
                    garages {
                        ...attributes
                    }
                    bathrooms {
                        ...attributes
                    }
                    landSize {
                        ...attributes
                    }
                    buildingSize {
                        ...attributes
                    }
                    buildingName {
                        ...attributes
                    }
                    furnishing {
                        ...attributes
                    }
                    conditions {
                        ...attributes
                    }
                    floors {
                        ...attributes
                    }
                    maidBedrooms {
                        ...attributes
                    }
                    maidBathrooms {
                        ...attributes
                    }
                    certification {
                        ...attributes
                    }
                    phoneLines {
                        ...attributes
                    }
                    electricity {
                        ...attributes
                    }
                    facilities {
                        ...attributes
                    }
                    advertisedInstallmentPerMonth {
                        ...attributes
                    }
                    roomFacilities {
                        ...attributes
                    }
                    residentialFacilities {
                        ...attributes
                    }
                    villaFacilitiesGeneral {
                        ...attributes
                    }
                }
                installment {
                    value
                    formattedValue
                }
                installments {
                    amount
                    tenor
                    formattedAmount
                    formattedTenor
                }
				originId {
					formattedValue
				}
				medias {
					mediaType
					mediaInfo {
						formatUrl
						title
                        mediaUrl
					}
				}
                priceDrop {
                    percentage {
                        formattedValue
                        name
                        value
                    }
                    shortText
                    oldPrice
                    amountPrice
                }
                specialFlag {
                    isUnderNjop
                    isFavorite
                    isNpl
                    isPrimaryProject
                    isHavePromo
                    isNoDownPayment
                    hasNoFee
                    isSubunit
                }
                time {
                    posted
                    created
                    expire
                    updated
                }
                agent {
                    marketerType {
                        id
                        value
                    }
                    name
                    userType
                    originId
                    uuid
                    medias {
                        mediaTypeId
                        mediaType
                        count
                        mediaInfo {
                            mediaUrl
                            thumbnailUrl
                            formatUrl
                        }
                    }
                    contacts {
                        contactType
                        type
                        value
                    }
                    attributes {
                        isHomeOwner
                    }
                    organization {
                        name
                        medias {
                            mediaTypeId
                            mediaType
                            count
                            mediaInfo {
                                mediaUrl
                                thumbnailUrl
                                formatUrl
                            }
                        }
                    }
                    subscription {
                        subscriptionTierId
                        status
                        time {
                            created
                            posted
                            published
                            removed
                            updated
                            expire
                        }
                        type {
                            name
                            label
                            value
                        }
                    }
                }
                additionalFlags {
                    label
                    active
                    sequence
                    category
                    icon
                    colorized {
                        background
                        text
                    }

                }
                auction {
                    auctionDate
                    auctionStartDate
                    auctionEndDate
                    auctionAdmin
                    auctionLocation
                    minBid
                    auction_starting_price
                    auction_discount_price
                }
                rentType
                additionalRentTypes {
                    key
                    rentType
                    isActive
                }
                propertyPartner {
                    title
                    primaryProject {
                        originId
                    }
                    agent {
                        marketerType {
                            id
                            value
                        }
                        originId
                    }
                    instanceInfo {
                        isRemoved
                        status
                    }
                }
                unregisterProject {
                    projectName
                    developerId
                    developerName
                }
                rentPrices {
                    rentType
                    isBestDeal
                    price {
                        currencyType
                        display
                        offer
                    }
                }
                repost {
                    label
                    isRepostActive
                    pushedRotationDate
                    repostDate
                }
   }
		}
	}
`;

const defaultRequest: Partial<FindPropertiesByFiltersRequest> = {
  maxBathrooms: 0,
  maxBedrooms: 0,
  maxBuildingSize: 0,
  maxLandSize: 0,
  maxMaidBathrooms: 0,
  maxMaidBedrooms: 0,
  maxPrice: 0,
  minBathrooms: 0,
  minBedrooms: 0,
  minBuildingSize: 0,
  minLandSize: 0,
  minMaidBathrooms: 0,
  minMaidBedrooms: 0,
  minPrice: 0,
  paginationRequest: {
    page: 1,
    pageSize: 20,
  },
  portalIds: [1],
  propertySort: PropertySearchSort.Default,
  query: "",
  subChannel: EnumSubChannel.All,
  transactedIncluded: false,
  propertyTypes: [15],
  status: [EnumStatusProperty.Active],
};

export const findPropertiesByFilter = async (
  request: Partial<FindPropertiesByFiltersRequest>,
) => {
  const result = (await coreQuery({
    request: { ...defaultRequest, ...request },
    query: defaultQuery,
  })) as { data: { data: Query } };

  return result.data.data.FindPropertiesByFilters;
};
