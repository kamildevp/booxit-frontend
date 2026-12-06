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

<script setup lang="ts" generic="T extends Item<K>, K extends string = DefaultItemKey">
import type { DefaultItemKey, Item } from '../types';
import type { ComboboxVariants } from '../variants';


defineOptions({
  inheritAttrs: false,
})

interface Props<
  IK extends string,
  IT extends Item<IK>,
> {
  items: IT[]
  itemKey?: IK
  placeholder?: string
  loading?: boolean
  size?: ComboboxVariants['size']
  ignoreFilter?: boolean
}
defineProps<Props<K, T>>()
const modelValue = defineModel<string>()
const searchTerm = defineModel<string>('searchTerm')
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()
</script>
