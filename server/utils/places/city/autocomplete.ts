import autocompleteCityResponse from '~~/schemas/places/city/autocompleteResponse'
import type { CityAutocompleteSuggestion } from '~~/types/places/city/autocomplete'
import type { ZodObject } from 'zod'
import type { LanguageCode } from '~~/types/places/shared'

const AUTOCOMPLETE_TTL = 60 * 60 * 24 * 90

const cachePrefixes = {
  cityAutocomplete: 'places:city:autocomplete',
}

export const getCityAutocompleteSuggestions = async (
  input: string,
  sessionToken: string,
  languageCode: LanguageCode,
) => {
  const sanitizedInput = input.toLowerCase().trim()
  const storage = useStorage('redis')
  const cache = await storage.getItem<CityAutocompleteSuggestion[]>(`${cachePrefixes.cityAutocomplete}:${sanitizedInput}:${languageCode}`)
  if (cache) {
    return cache
  }

  const responseData = await fetchPlaceAutocompleteSuggestions(
    sanitizedInput,
    'suggestions.placePrediction.placeId,suggestions.placePrediction.text,suggestions.placePrediction.structuredFormat',
    autocompleteCityResponse,
    sessionToken,
    languageCode,
    ['locality'],
  )
  const suggestions: CityAutocompleteSuggestion[] = (responseData.suggestions ?? []).map(suggestion => ({
    placeId: suggestion.placePrediction.placeId,
    text: suggestion.placePrediction.structuredFormat.mainText.text,
    secondaryText: suggestion.placePrediction.structuredFormat.secondaryText?.text ?? '',
  }))

  await storage.setItem<CityAutocompleteSuggestion[]>(`${cachePrefixes.cityAutocomplete}:${sanitizedInput}:${languageCode}`, suggestions, { ttl: AUTOCOMPLETE_TTL })
  return suggestions
}

const fetchPlaceAutocompleteSuggestions = async<S extends ZodObject>(
  input: string,
  fieldMask: string,
  responseSchema: S,
  sessionToken: string,
  languageCode?: LanguageCode,
  includedPrimaryTypes?: string[],
) => {
  const { googleMapsApiKey } = useRuntimeConfig()
  const response = await $fetch(
    'https://places.googleapis.com/v1/places:autocomplete',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': googleMapsApiKey,
        'X-Goog-FieldMask': fieldMask,
      },
      body: {
        input,
        sessionToken,
        includedPrimaryTypes,
        languageCode,
      },
    },
  ).catch((err) => {
    throw createError({
      status: err.status ?? 500,
      message: 'Google Places autocomplete fetch failed',
    })
  })

  const parsedResponse = responseSchema.safeParse(response)
  if (!parsedResponse.success) {
    throw createError({
      status: 500,
      message: 'Parsing Google Places autocomplete response failed',
    })
  }

  return parsedResponse.data
}
