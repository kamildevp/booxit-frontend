<template>
  <div class="flex-1 flex flex-col">
    <ListView
      resource-url="/api/organizations"
      has-header
      has-filters
      :filters-schema="filtersSchema"
      :filter-groups="filterGroups"
    >
      <template #row="{ item }">
        <OrganizationsListItem
          :id="item.id"
          :name="item.name"
          :description="item.description"
          :banner-url="item.banner_url"
          :address="item.address.formatted_address"
        />
      </template>
      <template #header="{ setFilter, applyFiltersAndSorting, filtersState }">
        <OrganizationsSearchBar
          class="w-full h-fit lg:max-w-160"
          :filters-state="filtersState"
          @submit="(value) => {
            setFilter('filters[name]', value)
            applyFiltersAndSorting()
          }"
          @clear="() => {
            setFilter('filters[name]', undefined)
            applyFiltersAndSorting()
          }"
        />
      </template>
      <template #filters="{ getFilter, setFilter, removeAppliedFilters }">
        <ListFiltersTypeLocation
          :get-filter="getFilter"
          :set-filter="setFilter"
          :remove-applied-filters="removeAppliedFilters"
        />
        <ListFilterWrapper
          title="Category"
          icon="ic:round-category"
        >
          <template #default>
            <AppBadgeMultiSelect
              :entries="categories"
              :model-value="getFilter('filters[service_category][]')"
              :visible-items-count="10"
              @update:model-value="(value) => setFilter('filters[service_category][]', value)"
            />
          </template>
          <template #titleBadge>
            <ListFilterWrapperMultiSelectBadge
              :count="getFilter('filters[service_category][]')?.length ?? 0"
              @remove="removeAppliedFilters(['filters[service_category][]'])"
            />
          </template>
        </ListFilterWrapper>
      </template>
    </ListView>
  </div>
</template>

<script setup lang="ts">
import z from 'zod'
import serviceCategory, { categories } from '~~/schemas/services/category'
import locationFilters, { locationFilterKeys } from '~~/schemas/places/locationFilters'

const filtersSchema = locationFilters.safeExtend({
  'filters[name]': z.string().min(1).optional(),
  'filters[service_category][]': z.array(serviceCategory).optional(),
})

const filterGroups = [Object.values(locationFilterKeys)]
</script>
