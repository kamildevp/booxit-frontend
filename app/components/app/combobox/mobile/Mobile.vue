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
        :placeholder
        :size
        v-bind="$attrs"
      >
        <template #inputIcon>
          <slot name="inputIcon" />
        </template>
      </AppComboboxMobileDialogTrigger>
      <AppComboboxMobileDialogContent v-bind="props" @select="onSelect">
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

<script setup lang="ts" generic="T extends Item<K>, K extends string = DefaultItemKey">
import type { DefaultItemKey, Item } from '../types';
import type { ComboboxVariants } from '../variants'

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
const props = defineProps<Props<K, T>>()
const modelValue = defineModel<string>()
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
