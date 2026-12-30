<template>
  <div class="flex flex-col md:flex-row gap-2 md:gap-0 w-full">
    <div class="flex flex-col md:flex-row md:flex-1 md:min-w-0 border rounded-2xl md:rounded-r-none md:rounded-l-full bg-input/30 has-focus-visible:border-primary md:has-focus:border-primary">
      <AppSearchBarDesktop
        v-model:search-term="search"
        v-model:active-item-indx="activeItemIndx"
        :items
        :placeholder="$t('components.organizations.SearchBar.placeholder')"
        :loading="pending"
        :size
        class="hidden md:flex md:flex-[4_1_0%] lg:flex-[11_1_0%] md:min-w-0 [&>div]:border-0 [&>div]:bg-transparent [&_input]:shadow-none"
        @select="onSelect"
        @submit="onSubmit"
      >
        <template #inputIcon>
          <SearchIcon :class="cn(iconVariants({ size }), 'opacity-100')" />
        </template>
        <template #item="{ item }">
          <AppOrganizationsMainSearchBarItem :item />
        </template>
      </AppSearchBarDesktop>
      <UiSeparator
        orientation="vertical"
        class="hidden md:block self-stretch h-auto! my-2"
      />
      <AppSearchBarMobile
        v-model:search-term="search"
        v-model:active-item-indx="activeItemIndx"
        :items
        :placeholder="$t('components.organizations.SearchBar.placeholder')"
        :loading="pending"
        :size
        class="md:hidden rounded-t-[calc(var(--radius-2xl)-1px)] has-focus-visible:bg-primary/10 dark:has-focus-visible:bg-primary/20 [&_button]:border-0 [&_input]:h-11 [&_[aria-hidden=true]>div]:pl-4.25 [&_[aria-hidden=true]>div]:bg-transparent [&_[aria-hidden=true]>div]:border-0 [&_input]:shadow-none"
        @select="onSelect"
        @submit="onSubmit"
      >
        <template #inputIcon>
          <SearchIcon :class="cn(iconVariants({ size }), 'opacity-100')" />
        </template>
        <template #item="{ item }">
          <AppOrganizationsMainSearchBarItem :item />
        </template>
      </AppSearchBarMobile>
      <UiSeparator class="md:hidden" />
      <AppLocationSelect
        v-model="location"
        :size
        class="md:flex-[5_1_0%] lg:flex-[10_1_0%] md:min-w-0 [&_input]:text-ellipsis rounded-none! rounded-b-[calc(var(--radius-2xl)-1px)]! md:rounded-b-none! border-0! bg-transparent! max-md:has-[[data-slot=dialog-trigger]:focus-visible]:bg-primary/10 dark:max-md:has-[[data-slot=dialog-trigger]:focus-visible]:bg-primary/20"
      />
    </div>
    <UiButton
      :size
      class="h-11 rounded-full text-base md:h-auto md:rounded-l-none md:px-6!"
      @click="onSubmit(search)"
    >
      <SearchIcon :class="[searchButtonIconVariants({ size }), 'max-md:min-w-6 max-md:min-h-6']" />
      <span class="md:sr-only">{{ $t('components.app.search_bar.SubmitButton.label') }}</span>
    </UiButton>
  </div>
</template>

<script setup lang="ts">
import { SearchIcon } from 'lucide-vue-next'
import type { FiltersState } from '~~/types/list'
import type { LocationFilter } from '~~/types/places/shared'
import type { SearchBarVariants } from '../search-bar/variants'
import { iconVariants, searchButtonIconVariants } from '../search-bar/variants'
import { cn } from 'cn'
import { locationFilterKeys } from '~~/schemas/places/locationFilters'

defineProps<{
  size?: SearchBarVariants['size']
}>()
const localePath = useLocalePath()

const {
  search,
  items,
  filtersState,
  pending,
} = useSearch(
  '/api/organizations',
  'name',
  'filters[name]',
  50,
  [],
  [],
  'organization-location-searchbar',
)

const location = ref<LocationFilter>()
const activeItemIndx = ref<number>()

watch(location, () => {
  filtersState.value = [...nameFilters(search.value), ...locationFilters(location.value)]
})

watch(items, () => {
  if (activeItemIndx.value !== undefined && activeItemIndx.value >= items.value.length) {
    activeItemIndx.value = undefined
  }
}, { deep: true })

watch(search, () => activeItemIndx.value = undefined)

type Item = typeof items.value[number]

function onSelect(item: Item, sourceEvent: MouseEvent | KeyboardEvent) {
  if (!(sourceEvent instanceof KeyboardEvent)) {
    return
  }

  const openInNewTab = sourceEvent.metaKey || sourceEvent.ctrlKey
  navigateTo(localePath(`/organizations/${item.id}`), {
    open: openInNewTab ? { target: '_blank' } : undefined,
  })
}

function onSubmit(value?: string) {
  const filters = [...nameFilters(value), ...locationFilters(location.value)]
  const query = Object.fromEntries(
    filters.filter(filter => filter.value !== undefined).map(filter => [filter.id, String(filter.value)]),
  )
  navigateTo(localePath({ path: '/organizations', query }))
}

function nameFilters(value?: string): FiltersState {
  return value ? [{ id: 'filters[name]', value }] : []
}

function locationFilters(value?: LocationFilter): FiltersState {
  if (!value) {
    return []
  }

  const filters = value.type === 'city'
    ? [{ id: locationFilterKeys.placeId, value: value.placeId }]
    : [{ id: locationFilterKeys.lat, value: value.coords.lat }, { id: locationFilterKeys.lng, value: value.coords.lng }]

  return [...filters, { id: locationFilterKeys.radius, value: value.radius }]
}
</script>
