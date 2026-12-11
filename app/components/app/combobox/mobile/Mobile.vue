<template>
  <UiCombobox 
    resetModelValueOnClear
    loop
    :ignoreFilter
    v-model="modelValue"
    :open
  >
    <UiDialog
      v-model:open="open"
      modal
    >
      <AppComboboxMobileDialogTrigger
        v-model:search-term="searchTerm"
        :itemLabel
        :placeholder
        :size
        v-bind="$attrs"
      >
        <template #inputIcon>
          <slot name="inputIcon" />
        </template>
      </AppComboboxMobileDialogTrigger>
      <AppComboboxMobileDialogContent 
        v-bind="props"
        v-model:search-term="searchTerm" 
        @select="onSelect"
      >
        <template #inputIcon>
          <slot name="inputIcon" />
        </template>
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
      </AppComboboxMobileDialogContent>
    </UiDialog>
  </UiCombobox>
</template>

<script setup lang="ts" generic="T extends Item<K,L>, K extends string = DefaultItemKey, L extends string = DefaultItemLabel">
import type { DefaultItemKey, DefaultItemLabel, Item } from '../types';
import type { ComboboxVariants } from '../variants'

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
const props = defineProps<Props<K,L,T>>()
const modelValue = defineModel<T>()
const searchTerm = defineModel<string>('searchTerm')
const open = ref(false)
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()

function onSelect(item: T) {
  open.value = false
  emit('select', item)
}
</script>
