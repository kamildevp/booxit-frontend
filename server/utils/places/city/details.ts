import type { ZodObject } from 'zod'
import type { CityDetails } from '~~/types/places/city/details'
import detailsCityResponse from '~~/schemas/places/city/detailsResponse'
import type { LanguageCode } from '~~/types/places/shared'
import languageCodeSchema from '~~/schemas/places/languageCode'

const DETAILS_TTL = 60 * 60 * 24 * 120
const UNKNOWN_PLACE_TTL = 60 * 60 * 24
const DEFAULT_LANGUAGE: LanguageCode = 'pl'

const cachePrefixes = {
  cityDetails: 'places:city:details',
  unknownPlace: 'places:city:unknown',
}

function cacheKey(placeId: string, languageCode: LanguageCode) {
  return `${cachePrefixes.cityDetails}:${placeId}:${languageCode}`
}

export const getCityDetailsByPlaceId = async (
  placeId: string,
  sessionToken: string | undefined,
  languageCode: LanguageCode,
) => {
  const storage = useStorage('redis')
  const cache = await storage.getItem<CityDetails>(cacheKey(placeId, languageCode))
  if (cache) {
    return cache
  }

  const unknownPlaceKey = `${cachePrefixes.unknownPlace}:${placeId}`
  if (await storage.hasItem(unknownPlaceKey)) {
    throw unknownPlaceError()
  }

  const responseData = await fetchPlaceDetails(placeId, 'viewport,displayName,addressComponents', detailsCityResponse, sessionToken, languageCode)
    .catch(async (err) => {
      if (err.statusCode === 404) {
        await storage.setItem(unknownPlaceKey, true, { ttl: UNKNOWN_PLACE_TTL })
        throw unknownPlaceError()
      }
      throw err
    })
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
  await storage.setItem<CityDetails>(cacheKey(placeId, languageCode), cityDetails, { ttl: DETAILS_TTL })

  return cityDetails
}

export const getCityDetailsInAnyLanguage = async (placeId: string) => {
  const storage = useStorage('redis')
  for (const languageCode of languageCodeSchema.options) {
    const cache = await storage.getItem<CityDetails>(cacheKey(placeId, languageCode))
    if (cache) {
      return cache
    }
  }

  return getCityDetailsByPlaceId(placeId, undefined, DEFAULT_LANGUAGE)
}

function unknownPlaceError() {
  return createError({
    status: 400,
    message: 'Unknown place ID',
  })
}

const fetchPlaceDetails = async<S extends ZodObject> (
  placeId: string,
  fieldMask: string,
  responseSchema: S,
  sessionToken: string | undefined,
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
        ...(sessionToken ? { 'X-Goog-Session-Token': sessionToken } : {}),
      },
    },
  ).catch((err) => {
    // Google also answers 400 to other problems, such as an invalid API key.
    const invalidPlaceId = err.status === 400 && err.data?.error?.message?.includes('Place ID')
    throw createError({
      status: invalidPlaceId ? 404 : err.status ?? 500,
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
