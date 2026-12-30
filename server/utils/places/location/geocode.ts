import reverseGeocodeResponse from '~~/schemas/places/location/geocode/reverseGeocodeResponse'
import type { LanguageCode } from '~~/types/places/shared'
import type { LocationGeocodingDetails, ReverseGeocodeResult } from '~~/types/places/location/geocode'
import type { ZodObject } from 'zod'

const LOCATION_GEOCODING_TTL = 60 * 60 * 24 * 120
const COORDS_PRECISION = 3

const AREA_TYPES = [
  'neighborhood',
  'sublocality',
  'locality',
  'postal_town',
  'administrative_area_level_3',
  'administrative_area_level_2',
]

const LABEL_AREA_TYPES = ['neighborhood', 'sublocality_level_1', 'sublocality']
const LABEL_TOWN_TYPES = ['locality', 'postal_town']
const LABEL_FALLBACK_TYPES = ['administrative_area_level_3', 'administrative_area_level_2']

const cachePrefixes = {
  locationGeocoding: 'places:location:geocode-label',
}

function pickAreaResult(results: ReverseGeocodeResult[] = []) {
  return results.find(result => result.types.some(type => AREA_TYPES.includes(type)))
    ?? results[0]
}

function findComponent(result: ReverseGeocodeResult, types: string[]) {
  for (const type of types) {
    const component = result.addressComponents.find(c => c.types.includes(type))
    if (component) {
      return component.longText
    }
  }

  return undefined
}

function buildLabel(result: ReverseGeocodeResult) {
  const parts = [
    findComponent(result, LABEL_AREA_TYPES),
    findComponent(result, LABEL_TOWN_TYPES),
  ].filter((part): part is string => !!part)
  const unique = [...new Set(parts)]
  if (unique.length > 0) {
    return unique.join(', ')
  }

  return findComponent(result, LABEL_FALLBACK_TYPES) ?? result.formattedAddress
}

function toDetails(result?: ReverseGeocodeResult): LocationGeocodingDetails | null {
  return result ? { placeId: result.placeId, label: buildLabel(result) } : null
}

export const getLocationGeocodingDetails = async (
  lat: number,
  lng: number,
  languageCode: LanguageCode,
) => {
  const storage = useStorage('redis')
  const cacheKey = `${cachePrefixes.locationGeocoding}:${lat.toFixed(COORDS_PRECISION)},${lng.toFixed(COORDS_PRECISION)}:${languageCode}`
  const cacheExists = await storage.has(cacheKey)
  if (cacheExists) {
    return storage.getItem<LocationGeocodingDetails | null>(cacheKey)
  }

  const responseData = await reverseGeocodeLocation(
    lat,
    lng,
    'results.placeId,results.formattedAddress,results.types,results.addressComponents',
    reverseGeocodeResponse,
    languageCode,
  )

  const result = toDetails(pickAreaResult(responseData.results))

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
    `https://geocode.googleapis.com/v4/geocode/location/${encodeURIComponent(lat.toFixed(COORDS_PRECISION))},${encodeURIComponent(lng.toFixed(COORDS_PRECISION))}`,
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
