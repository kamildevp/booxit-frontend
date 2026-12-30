<template>
  <ListFiltersContainer
    :active-filters-count="activeFiltersCount"
    @apply="setFiltersState(localFiltersState)"
    @clear="setFiltersState([])"
  >
    <slot v-bind="{ getFiltersUtils, filtersState: localFiltersState }" />
  </ListFiltersContainer>
</template>

<script setup lang="ts">
import type { ZodObject } from 'zod'
import { countActiveFilters, getFilter, removeFilter, setFilter } from '~/utils/listFiltersUtils'
import type { FilterKey, FiltersState, FilterValueType } from '~~/types/list'

interface Props {
  filterGroups?: string[][]
}
const props = defineProps<Props>()
const filtersState = defineModel<FiltersState>('filtersState', { required: true })
const emit = defineEmits<{
  (e: 'apply', source: 'panel' | 'filter', replace?: boolean): void
}>()
const localFiltersState = ref([...filtersState.value])
const activeFiltersCount = computed(() => countActiveFilters(filtersState.value, props.filterGroups))
defineExpose({ resetLocalFiltersState })

let ownAppliedState: FiltersState | undefined

watch(filtersState, (value) => {
  if (toRaw(value) === ownAppliedState) {
    return
  }

  localFiltersState.value = [...value]
})

function setFiltersState(state: FiltersState) {
  filtersState.value = [...state]
  localFiltersState.value = [...state]
  emit('apply', 'panel')
}

function removeAppliedFilters(ids: string[], replace: boolean = false) {
  localFiltersState.value = localFiltersState.value.filter(filter => !ids.includes(filter.id))
  const applied = filtersState.value.filter(filter => !ids.includes(filter.id))
  if (applied.length === filtersState.value.length) {
    return
  }

  ownAppliedState = applied
  filtersState.value = applied
  emit('apply', 'filter', replace)
}

function resetLocalFiltersState() {
  localFiltersState.value = [...filtersState.value]
}

const getFiltersUtils = <S extends ZodObject>() => ({
  getFilter: <K extends FilterKey<S>>(id: K): FilterValueType<S, K> => getFilter(localFiltersState.value, id),
  removeFilter: <K extends FilterKey<S>>(id: K) => { localFiltersState.value = removeFilter(localFiltersState.value, id) },
  setFilter: <K extends FilterKey<S>>(id: K, value: FilterValueType<S, K>) => { localFiltersState.value = setFilter(localFiltersState.value, id, value) },
  removeAppliedFilters: (ids: FilterKey<S>[], replace?: boolean) => removeAppliedFilters(ids, replace),
})
</script>
