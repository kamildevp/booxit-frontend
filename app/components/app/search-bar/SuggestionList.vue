<template>
  <ul 
    ref="list" 
    :id role="listbox" 
    tabindex="-1" 
    class="overflow-auto" 
    @mousedown.prevent
  >
    <AppSearchBarSuggestion
      v-for="item, indx in items" 
      :key="getKey(item)"
      :id="`${id}-opt-${indx}`"
      :aria-selected="indx === activeItemIndx"
      :data-active="indx === activeItemIndx ? '' : undefined"
      @mousemove="activeItemIndx = indx"
      @click="(e: MouseEvent) => emit('select', item, e)"
    >
      <slot name="item" :item :index="indx" :active="indx === activeItemIndx">
        <span :class="textVariants({ size })">{{ item }}</span>
      </slot>
    </AppSearchBarSuggestion>
    <li v-if="loading" role="presentation">
      <UiSpinner class="size-10 m-4 mx-auto" />
    </li>
    <li v-else-if="items.length === 0" role="presentation">
      <slot name="empty">
        <AppSearchBarEmptyResults />
      </slot>
    </li>
  </ul>
</template>

<script setup lang="ts" generic="T extends Item<K>, K extends string = DefaultItemKey">
import type { DefaultItemKey, Item } from './types';
import type { SearchBarVariants } from './variants';
import { textVariants } from './variants';

interface Props<
  IK extends string,
  IT extends Item<IK>,
> {
  items: IT[]
  id: string
  itemKey?: IK
  loading?: boolean
  size?: SearchBarVariants['size']
}
const props = defineProps<Props<K, T>>()
const activeItemIndx = defineModel<number>('activeItemIndx')
const listRef = useTemplateRef('list')
const emit = defineEmits<{
  (e: 'select', item: T, sourceEvent: MouseEvent): void
}>()

function scrollToItem(itemIdx: number) {
  const el = listRef.value?.children[itemIdx]
  el?.scrollIntoView({ block: 'nearest' })
}

function moveActive(direction: boolean) {
  const n = props.items.length
  if (n === 0) return

  const current = activeItemIndx.value
  const raw = current === undefined
    ? (direction ? 0 : n - 1)
    : current + (direction ? 1 : -1)

  const next = raw >= 0 && raw < n ? raw : undefined
  activeItemIndx.value = next

  if (next !== undefined) {
    scrollToItem(next)
  }
  else {
    scrollToItem(0)
  }
}

function getKey(item: Item<K>): string | number {
  if (typeof item === 'string') {
    return item
  }

  const key = (props.itemKey ?? 'id') as K
  return item[key]
}

defineExpose({ moveActive })

</script>
