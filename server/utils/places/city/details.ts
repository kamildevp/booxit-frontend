import type { ZodObject } from 'zod'
import type { CityDetails } from '~~/types/places/city/details'
import detailsCityResponse from '~~/schemas/places/city/detailsResponse'
import { LanguageCode } from '~~/types/places/shared'

const DETAILS_TTL = 60 * 60 * 24 * 120

const cachePrefixes = {
  cityDetails: 'places:city:details',
}

export const getCityDetailsByPlaceId = async (
  placeId: string,
  sessionToken: string,
  languageCode: LanguageCode,
) => {
  const storage = useStorage('redis')
  const cache = await storage.getItem<CityDetails>(`${cachePrefixes.cityDetails}:${placeId}:${languageCode}`)
  if (cache) {
    return cache
  }

  const responseData = await fetchPlaceDetails(placeId, 'viewport,displayName,addressComponents', detailsCityResponse, sessionToken, languageCode)
  const region = responseData.addressComponents
    ?.find(c => c.types.includes('administrative_area_level_1'))
    ?.longText ?? null

  const cityDetails: CityDetails = {
    placeId,
    region,
    displayName: responseData.displayName.text,
    viewport: {
      sw_lat: responseData.viewport.low.latitude,
      sw_lng: responseData.viewport.low.longitude,
      ne_lat: responseData.viewport.high.latitude,
      ne_lng: responseData.viewport.high.longitude,
    },
  }
  await storage.setItem<CityDetails>(`${cachePrefixes.cityDetails}:${placeId}:${languageCode}`, cityDetails, { ttl: DETAILS_TTL })

  return cityDetails
}

const fetchPlaceDetails = async<S extends ZodObject> (
  placeId: string,
  fieldMask: string,
  responseSchema: S,
  sessionToken: string,
  languageCode?: LanguageCode,
) => {
  const { googleMapsApiKey } = useRuntimeConfig()
  const response = await $fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
    {
      query: {
        languageCode,
      },
      headers: {
        'X-Goog-Api-Key': googleMapsApiKey,
        'X-Goog-FieldMask': fieldMask,
        'X-Goog-Session-Token': sessionToken,
      },
    },
  ).catch((err) => {
    throw createError({
      status: err.status ?? 500,
      message: 'Google Places details fetch failed',
    })
  })

  const parsedResponse = responseSchema.safeParse(response)
  if (!parsedResponse.success) {
    throw createError({
      status: 500,
      message: 'Parsing Google Places details response failed',
    })
  }

  return parsedResponse.data
}