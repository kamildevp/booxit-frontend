<template>
  <ListFilterWrapper
    :title="$t('components.list.filters.type.Location.title')"
    icon="ic:baseline-location-on"
  >
    <template #default>
      <AppLocationSelect
        :model-value="location"
        @update:model-value="setLocation"
        @city-error="removeAppliedFilters(locationKeys, true)"
      />
    </template>
    <template #titleBadge>
      <ListFilterWrapperMultiSelectBadge
        :count="location ? 1 : 0"
        @remove="removeAppliedFilters(locationKeys)"
      />
    </template>
  </ListFilterWrapper>
</template>

<script setup lang="ts">
import type locationFilters from '~~/schemas/places/locationFilters'
import { locationFilterKeys } from '~~/schemas/places/locationFilters'
import type { FilterKey, FilterValueType } from '~~/types/list'
import type { LocationFilter } from '~~/types/places/shared'

type S = typeof locationFilters

interface Props {
  getFilter: <K extends FilterKey<S>>(id: K) => FilterValueType<S, K>
  setFilter: <K extends FilterKey<S>>(id: K, value: FilterValueType<S, K>) => void
  removeAppliedFilters: (ids: FilterKey<S>[], replace?: boolean) => void
}
const props = defineProps<Props>()

const locationKeys = Object.values(locationFilterKeys)

const location = computed<LocationFilter | undefined>(() => {
  const lat = props.getFilter(locationFilterKeys.lat)
  const lng = props.getFilter(locationFilterKeys.lng)
  const radius = props.getFilter(locationFilterKeys.radius)
  if (lat !== undefined && lng !== undefined) {
    return { type: 'custom', coords: { lat, lng }, radius }
  }

  const placeId = props.getFilter(locationFilterKeys.placeId)
  return placeId ? { type: 'city', placeId, radius } : undefined
})

function setLocation(value?: LocationFilter) {
  const coords = value?.type === 'custom' ? value.coords : undefined
  props.setFilter(locationFilterKeys.placeId, value?.type === 'city' ? value.placeId : undefined)
  props.setFilter(locationFilterKeys.lat, coords?.lat)
  props.setFilter(locationFilterKeys.lng, coords?.lng)
  props.setFilter(locationFilterKeys.radius, value?.radius)
}
</script>
