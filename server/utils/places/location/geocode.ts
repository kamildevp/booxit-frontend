import reverseGeocodeResponse from '~~/schemas/places/location/geocode/reverseGeocodeResponse'
import type { LanguageCode } from '~~/types/places/shared'
import type { LocationGeocodingDetails } from '~~/types/places/location/geocode'
import type { ZodObject } from 'zod'

const LOCATION_GEOCODING_TTL = 60 * 60 * 24 * 120

const cachePrefixes = {
  locationGeocoding: 'places:location:geocode',
}

export const getLocationGeocodingDetails = async (
  lat: number,
  lng: number,
  languageCode: LanguageCode,
) => {
  const storage = useStorage('redis')
  const cacheKey = `${cachePrefixes.locationGeocoding}:${lat.toFixed(4)},${lng.toFixed(4)}:${languageCode}`
  const cacheExists = await storage.has(cacheKey)
  if (cacheExists) {
    return storage.getItem<LocationGeocodingDetails | null>(cacheKey)
  }

  const responseData = await reverseGeocodeLocation(
    lat,
    lng,
    'results.placeId,results.formattedAddress,results.types',
    reverseGeocodeResponse,
    languageCode,
  )

  const result = responseData.results && responseData.results[0] ? responseData.results[0] : null

  await storage.setItem<LocationGeocodingDetails | null>(cacheKey, result, { ttl: LOCATION_GEOCODING_TTL })
  return result
}

const reverseGeocodeLocation = async<S extends ZodObject>(
  lat: number,
  lng: number,
  fieldMask: string,
  responseSchema: S,
  languageCode?: LanguageCode,
) => {
  const { googleMapsApiKey } = useRuntimeConfig()
  const response = await $fetch(
    `https://geocode.googleapis.com/v4/geocode/location/${encodeURIComponent(lat.toFixed(4))},${encodeURIComponent(lng.toFixed(4))}`,
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': googleMapsApiKey,
        'X-Goog-FieldMask': fieldMask,
      },
      query: {
        languageCode,
      },
    },
  ).catch((err) => {
    throw createError({
      status: err.status ?? 500,
      message: 'Google Reverse Geocoding API fetch failed',
    })
  })

  const parsedResponse = responseSchema.safeParse(response)
  if (!parsedResponse.success) {
    throw createError({
      status: 500,
      message: 'Parsing Google Reverse Geocoding API response failed',
    })
  }

  return parsedResponse.data
}