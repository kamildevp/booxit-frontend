<template>
    <slot name="customOptions" />
    <UiComboboxItem
      v-for="(item, indx) in items"
      :key="getKey(item)"
      :value="item as AcceptableValue" 
      @select="emit('select', item)"
    >
      <slot name="item" :item :index="indx">
        <span :class="textVariants({ size })">{{ item }}</span>
      </slot>
    </UiComboboxItem>
    <div
      v-if="loading"
      role="presentation"
    >
      <UiSpinner class="size-10 m-4 mx-auto" />
    </div>
    <UiComboboxEmpty v-if="!loading && items.length === 0">
      <slot name="empty">
        <AppComboboxEmptyResults />
      </slot>
    </UiComboboxEmpty>
</template>

<script setup lang="ts" generic="T extends Item<K>, K extends string = DefaultItemKey">
import type { AcceptableValue } from 'reka-ui';
import { textVariants, type ComboboxVariants } from './variants';
import type { DefaultItemKey, Item } from './types';

interface Props<
  IK extends string,
  IT extends Item<IK>,
> {
  items: IT[]
  itemKey?: IK
  loading?: boolean
  size?: ComboboxVariants['size']
}

const props = defineProps<Props<K, T>>()
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()

function getKey(item: Item<K>): string | number {
  if (typeof item === 'string') {
    return item
  }

  const key = (props.itemKey ?? 'id') as K
  return item[key]
}

</script>
