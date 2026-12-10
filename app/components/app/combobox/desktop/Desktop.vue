<template>
    <UiCombobox 
      openOnClick 
      openOnFocus 
      resetModelValueOnClear
      loop
      :ignoreFilter
      v-model="modelValue"
    >
    <UiComboboxAnchor as-child>
      <AppComboboxInput
        v-model:search-term="searchTerm"
        :itemLabel
        :placeholder
        :size
        v-bind="$attrs"
        class="hidden md:flex"
      >
        <template #inputIcon>
          <slot name="inputIcon" />
        </template>
      </AppComboboxInput>
    </UiComboboxAnchor>
    <UiComboboxList class="max-h-56 overflow-auto overscroll-contain">
      <AppComboboxResults
        :itemKey
        :items
        :loading
        @select="(value) => emit('select', value)"
      >
        <template #item="slotProps">
          <slot
            name="item"
            v-bind="slotProps"
          />
        </template>
        <template #empty>
          <slot name="empty" />
        </template>
        <template #customOptions>
          <slot name="customOptions" />
        </template>
      </AppComboboxResults>
    </UiComboboxList>
  </UiCombobox>
</template>

<script setup lang="ts" generic="T extends Item<K,L>, K extends string = DefaultItemKey, L extends string = DefaultItemLabel">
import type { DefaultItemKey, DefaultItemLabel, Item } from '../types';
import type { ComboboxVariants } from '../variants';


defineOptions({
  inheritAttrs: false,
})

interface Props<
  IK extends string,
  IL extends string,
  IT extends Item<IK,IL>,
> {
  items: IT[]
  itemKey?: IK
  itemLabel?: IL
  placeholder?: string
  loading?: boolean
  size?: ComboboxVariants['size']
  ignoreFilter?: boolean
}
defineProps<Props<K,L,T>>()
const modelValue = defineModel<T>()
const searchTerm = defineModel<string>('searchTerm')
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()
</script>
