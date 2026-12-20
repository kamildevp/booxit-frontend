import { useDebounceFn } from '@vueuse/core'
import type { CityAutocompleteSuggestion } from '~~/types/places/city/autocomplete'

export function useCityAutocomplete() {
  const MIN_AUTOCOMPLETE_LENGTH = 3
  const suggestions = ref<CityAutocompleteSuggestion[]>([])
  const pending = ref(false)
  const lastSearch = ref<{ input: string, failed: boolean }>()
  const { locale } = useI18n()

  const sessionToken = ref(createSessionToken())
  let latestInput: string | undefined

  function createSessionToken() {
    return crypto.randomUUID?.()
      ?? 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => Math.floor(Math.random() * 16).toString(16))
  }

  const debouncedFetch = useDebounceFn(async (input: string) => {
    if (input !== latestInput) {
      return
    }

    const result = await $fetch('/api/places/city/autocomplete', {
      method: 'POST',
      body: { input, sessionToken: sessionToken.value, languageCode: locale.value },
    }).catch(() => undefined)

    if (input === latestInput) {
      suggestions.value = result?.suggestions ?? []
      lastSearch.value = { input, failed: !result }
      pending.value = false
    }
  }, 300)

  function fetchSuggestions(input: string) {
    if (input.trim().length < MIN_AUTOCOMPLETE_LENGTH) {
      clearSuggestions()
      return
    }

    latestInput = input
    pending.value = true
    return debouncedFetch(input)
  }

  async function getCityDetailsByPlaceId(placeId: string) {
    try {
      return await $fetch(`/api/places/city/details/${encodeURIComponent(placeId)}`, {
        query: { sessionToken: sessionToken.value, languageCode: locale.value },
      })
    }
    finally {
      sessionToken.value = createSessionToken()
    }
  }

  function clearSuggestions() {
    latestInput = undefined
    suggestions.value = []
    lastSearch.value = undefined
    pending.value = false
  }

  return {
    suggestions,
    pending,
    lastSearch,
    fetchSuggestions,
    getCityDetailsByPlaceId,
    clearSuggestions,
    MIN_AUTOCOMPLETE_LENGTH,
  }
}
