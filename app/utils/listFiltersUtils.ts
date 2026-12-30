import type { ZodObject } from 'zod'
import type { FilterKey, FiltersState, FilterValueType } from '~~/types/list'

export const getFilter = <
  S extends ZodObject,
  K extends FilterKey<S>,
>(filtersState: FiltersState, id: K) => {
  return filtersState.find(filter => filter.id == id)?.value as FilterValueType<S, K>
}

export const removeFilter = <
  S extends ZodObject,
  K extends FilterKey<S>,
>(filtersState: FiltersState, id: K) => {
  return filtersState.filter(filter => filter.id != id)
}

export const setFilter = <
  S extends ZodObject,
  K extends FilterKey<S>,
>(filtersState: FiltersState, id: K, value: FilterValueType<S, K>) => {
  const filtered = removeFilter(filtersState, id)
  filtered.push({ id, value })
  return filtered
}

export const countActiveFilters = (filtersState: FiltersState, filterGroups: string[][] = []) => {
  const counted = new Set<string>()
  for (const filter of filtersState) {
    if (filter.value === undefined || (Array.isArray(filter.value) && filter.value.length === 0)) {
      continue
    }

    const group = filterGroups.findIndex(keys => keys.includes(filter.id))
    counted.add(group === -1 ? filter.id : `group:${group}`)
  }

  return counted.size
}
