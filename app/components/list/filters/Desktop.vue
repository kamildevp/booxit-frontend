<template>
  <aside
    :class="[
      'hidden xl:flex flex-col w-104 shrink-0 border-r sticky duration-300 overflow-hidden',
      scrollDir ? 'top-0 max-h-dvh' : 'top-(--header-height) max-h-(--sticky-content-max-height)',
    ]"
  >
    <ListFiltersContent
      v-model:filters-state="filtersState"
      :filter-groups="filterGroups"
      class="flex-1"
      @apply="(_, replace) => emit('apply', replace)"
    >
      <template #default="slotProps">
        <slot v-bind="slotProps" />
      </template>
    </ListFiltersContent>
  </aside>
</template>

<script setup lang="ts">
import type { FiltersState } from '~~/types/list'

const { scrollDir } = useScroll()
interface Props {
  filterGroups?: string[][]
}
defineProps<Props>()
const filtersState = defineModel<FiltersState>('filtersState', { required: true })

const emit = defineEmits<{
  (e: 'apply', replace?: boolean): void
}>()
</script>
