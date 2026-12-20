<template>
  <div :class="containerVariants({ size })">
    <AppCombobox
      ref="comboboxRef"
      v-model:search-term="searchTerm"
      v-model="selectedEntry"
      item-key="placeId"
      item-label="text"
      :items="suggestions"
      ignore-filter
      :readonly="loadingCity"
      variant="ghost"
      class="min-w-40 md:h-full"
      :placeholder="$t(`components.app.location_select.LocationSelect.${locating ? 'locating' : 'input_placeholder'}`)"
      :size
      :loading="pending"
      @search="onSearch"
      @select="selectCity"
      @clear="onClear"
      @open-change="onOpenChange"
    >
      <template #inputIcon>
        <AppLocationSelectInputIcon
          :size
          :custom="model?.type === 'custom'"
          :loading="!!status"
          :locatable="geolocationAvailable"
          @locate="selectCurrentLocation"
        />
      </template>
      <template #item="{ item }">
        <AppLocationSelectItem
          :text="item.text"
          :secondary-text="item.secondaryText"
        />
      </template>
      <template #empty>
        <AppLocationSelectInputLengthWarning v-if="(searchTerm ?? '').trim().length < MIN_AUTOCOMPLETE_LENGTH" />
        <div
          v-else-if="!currentSearch || currentSearch.failed"
          class="text-muted-foreground p-2"
          role="status"
        >
          {{ $t(`components.app.location_select.LocationSelect.${currentSearch ? 'search_error' : 'search_hint'}`) }}
        </div>
        <AppComboboxEmptyResults v-else />
      </template>
      <template #customOptions>
        <AppLocationSelectCurrentLocation
          v-if="showCurrentLocationOption"
          @select="selectCurrentLocation"
        />
      </template>
    </AppCombobox>
    <UiSeparator
      orientation="vertical"
      class="self-stretch h-auto! my-2"
    />
    <AppLocationSelectRadius
      v-model="radius"
      :values="radiusValues"
      :size
      :disabled="!!status"
    />
    <span
      class="sr-only"
      aria-live="polite"
    >{{ status && $t(`components.app.location_select.LocationSelect.${status}`) }}</span>
  </div>
</template>

<script setup lang="ts">
import { toast } from 'vue-sonner'
import type { ComboboxVariants } from '~/components/app/combobox/variants'
import type { CityAutocompleteSuggestion } from '~~/types/places/city/autocomplete'
import type { LocationFilter } from '~~/types/places/shared'
import type { GeolocationError } from '~/composables/useLocationGeocode'
import { containerVariants } from './variants'

interface Props {
  size?: ComboboxVariants['size']
}
defineProps<Props>()
const model = defineModel<LocationFilter>()
const emit = defineEmits<{
  (e: 'cityError'): void
}>()

const { t } = useI18n()
const comboboxRef = ref<{ close: () => void }>()
const { suggestions, fetchSuggestions, getCityDetailsByPlaceId, pending, lastSearch, MIN_AUTOCOMPLETE_LENGTH } = useCityAutocomplete()
const { geolocationAvailable, locating, locate, cancelLocating } = useLocationGeocoding()
const { radius, radiusValues, radiusFor } = useLocationRadius(model)
const { locationKey, entry: locationEntry, loadingCity, setCityEntry } = useLocationLabel(model, {
  getCityDetails: getCityDetailsByPlaceId,
  onCityError: () => {
    toast.error(t('components.app.location_select.LocationSelect.city_details_error'))
    model.value = undefined
    emit('cityError')
  },
})

const status = computed(() => {
  if (locating.value) {
    return 'locating'
  }

  return loadingCity.value ? 'loading_city' : undefined
})

const selectedEntry = ref<CityAutocompleteSuggestion>()
const searchTerm = ref<string>()
const typing = ref(false)
watch([locationEntry, locating, typing], () => {
  if (typing.value) {
    return
  }

  selectedEntry.value = locating.value ? undefined : locationEntry.value
  searchTerm.value = selectedEntry.value?.text ?? ''
}, { immediate: true })

const currentSearch = computed(() => lastSearch.value?.input === searchTerm.value ? lastSearch.value : undefined)

const showCurrentLocationOption = computed(() =>
  geolocationAvailable.value
  && (!searchTerm.value || searchTerm.value === selectedEntry.value?.text),
)

watch(locationKey, cancelLocating)

function onSearch(term: string) {
  typing.value = true
  cancelLocating()
  fetchSuggestions(term)
}

function onOpenChange(open: boolean) {
  if (!open) {
    typing.value = false
  }
}

function selectCity(city: CityAutocompleteSuggestion) {
  cancelLocating()
  if (city.placeId === locationKey.value) {
    return
  }

  getCityDetailsByPlaceId(city.placeId).catch(() => {})
  setCityEntry(city)
  model.value = { type: 'city', placeId: city.placeId, radius: radiusFor('city') }
}

async function selectCurrentLocation() {
  comboboxRef.value?.close()
  try {
    const coords = await locate()
    if (coords) {
      model.value = { type: 'custom', coords, radius: radiusFor('custom') }
    }
  }
  catch (e) {
    toast.error(t(`components.app.location_select.LocationSelect.geolocation_error.${(e as GeolocationError).reason}`))
  }
}

function onClear() {
  typing.value = false
  cancelLocating()
  model.value = undefined
}
</script>
