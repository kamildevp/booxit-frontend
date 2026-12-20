import { CUSTOM_LOCATION_KEY } from '~/components/app/location-select/constants'
import type { CityDetails } from '~~/types/places/city/details'
import type { CityAutocompleteSuggestion } from '~~/types/places/city/autocomplete'
import type { LocationFilter } from '~~/types/places/shared'

interface Options {
  getCityDetails: (placeId: string) => Promise<CityDetails>
  onCityError: () => void
}

export function useLocationLabel(location: Ref<LocationFilter | undefined>, { getCityDetails, onCityError }: Options) {
  const { t } = useI18n()
  const { getLocationDetails } = useLocationGeocoding()

  const locationKey = computed(() => {
    const value = location.value
    return value?.type === 'custom' ? `${value.coords.lat},${value.coords.lng}` : value?.placeId
  })

  const loaded = ref<{ key: string, entry: CityAutocompleteSuggestion }>()
  const loadedEntry = computed(() => loaded.value?.key === locationKey.value ? loaded.value?.entry : undefined)
  const loadingCity = computed(() => location.value?.type === 'city' && !loadedEntry.value)
  const entry = computed(() => loadedEntry.value ?? (location.value?.type === 'custom' ? customEntry() : undefined))

  function customEntry(text = t('components.app.location_select.CurrentLocation.label')): CityAutocompleteSuggestion {
    return { placeId: CUSTOM_LOCATION_KEY, text, secondaryText: '' }
  }

  async function fetchEntry(value: LocationFilter): Promise<CityAutocompleteSuggestion> {
    if (value.type === 'custom') {
      return customEntry((await getLocationDetails(value.coords))?.label)
    }

    const details = await getCityDetails(value.placeId)
    return { placeId: details.placeId, text: details.displayName, secondaryText: details.region ?? '' }
  }

  async function load() {
    const key = locationKey.value
    if (!location.value || !key || loadedEntry.value) {
      return
    }

    try {
      const fetched = await fetchEntry(location.value)
      if (key === locationKey.value) {
        loaded.value = { key, entry: fetched }
      }
    }
    catch {
      if (key === locationKey.value) {
        onCityError()
      }
    }
  }

  function setCityEntry(city: CityAutocompleteSuggestion) {
    loaded.value = { key: city.placeId, entry: city }
  }

  watch(locationKey, load)
  onMounted(load)

  return { locationKey, entry, loadingCity, setCityEntry }
}
