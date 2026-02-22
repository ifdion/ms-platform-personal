import { GetPropertyByOriginIdRequest, Query } from "../codegen/core-gql";
import { PORTAL_ID } from "./constant";
import { coreQuery } from "./helper";

const defaultQuery = `
query GetPropertyByOriginID($request: GetPropertyByOriginIDRequest) {
  GetPropertyByOriginID(request: $request) {
    property {
      uuid
      url
      title
      shortDescription
      rentType
      priceType {
        formattedValue
        value
      }
      price {
        display
        offer
        offerPerMeter
        displayOfferPerMeter
        totalDisplay
      }
      location {
        text
        province { id name }
        city { id name }
        district { id name }
      }
      locationPin {
        latitude
        longitude
      }
      propertyType {
        formattedValue
        value
      }
      attributes {
        bedrooms { formattedValue value }
        bathrooms { formattedValue value }
        buildingSize { formattedValue value }
        landSize { formattedValue value }
        certification { formattedValue value }
        furnishing { formattedValue value }
        floors { formattedValue value }
        carports { formattedValue value }
        garages { formattedValue value }
        electricity { formattedValue value }
        facilities { formattedValue value }
      }
      medias {
        mediaType
        mediaTypeId
        count
        mediaInfo {
          mediaUrl
          thumbnailUrl
          formatUrl
          title
        }
      }
      agent {
        uuid
        name
        originId
        contacts {
          contactType
          value
        }
        medias {
          mediaType
          count
          mediaInfo {
            mediaUrl
            thumbnailUrl
            formatUrl
          }
        }
        organization {
          uuid
          name
          originId
          medias {
            mediaType
            count
            mediaInfo {
              mediaUrl
              thumbnailUrl
              formatUrl
            }
          }
        }
      }
      primaryProject {
        isPrimary
        originId
        developerName
        subUnits {
          name
          properties {
            uuid
            title
            url
            price { display offer }
            priceType { formattedValue value }
            attributes {
              bedrooms { formattedValue value }
              bathrooms { formattedValue value }
              buildingSize { formattedValue value }
            }
            medias {
              mediaType
              count
              mediaInfo {
                mediaUrl
                thumbnailUrl
                formatUrl
              }
            }
          }
        }
      }
      specialFlag {
        isPrimaryProject
        isSubunit
      }
      time {
        created
        updated
        expire
      }
    }
    nearbyPois {
      name
      type
      distance {
        formattedValue value
      }
      latitude
      longitude
    }
  }
}
`;

const defaultRequest: Partial<GetPropertyByOriginIdRequest> = {
  portalId: PORTAL_ID,
};

export const getPropertyByOriginId = async (
  request: Partial<GetPropertyByOriginIdRequest> & { id: string },
) => {
  const result = (await coreQuery({
    request: { ...defaultRequest, ...request },
    query: defaultQuery,
  })) as { data: { data: Query } };

  return result.data.data.GetPropertyByOriginID;
};
