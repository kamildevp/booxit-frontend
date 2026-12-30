<template>
  <slot name="customOptions" />
  <UiComboboxItem
    v-for="(item, index) in items"
    :key="getItemKey(item, itemKey)"
    :value="item"
    @select="emit('select', item)"
  >
    <slot
      name="item"
      :item
      :index
    >
      <span :class="textVariants({ size })">{{ getItemLabel(item, itemLabel) }}</span>
    </slot>
  </UiComboboxItem>
  <div v-if="loading">
    <UiSpinner
      class="size-10 m-4 mx-auto"
      :aria-label="$t('components.app.combobox.Results.loading')"
    />
  </div>
  <div
    v-if="!loading && items.length === 0"
    class="py-6 text-center text-sm"
  >
    <slot name="empty">
      <AppComboboxEmptyResults />
    </slot>
  </div>
</template>

<script setup lang="ts" generic="T extends Item<K, L>, K extends string = DefaultItemKey, L extends string = DefaultItemLabel">
import { textVariants, type ComboboxVariants } from './variants'
import type { DefaultItemKey, DefaultItemLabel, Item } from './types'
import { getItemKey, getItemLabel } from './utils'

interface Props<
  IK extends string,
  IL extends string,
  IT extends Item<IK, IL>,
> {
  items: IT[]
  itemKey?: IK
  itemLabel?: IL
  loading?: boolean
  size?: ComboboxVariants['size']
}

defineProps<Props<K, L, T>>()
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()
</script>
