<template>
  <UiCombobox
    v-model="modelValue"
    reset-model-value-on-clear
    loop
    :ignore-filter
    :by="itemKey ?? 'id'"
    :open
  >
    <UiDialog v-model:open="open">
      <AppComboboxMobileDialogTrigger
        v-model:search-term="searchTerm"
        :placeholder
        :label
        :size
        :variant
        v-bind="$attrs"
        @clear="onClear"
      >
        <template
          v-for="(_, name) in $slots"
          #[name]="slotProps"
        >
          <slot
            :name
            v-bind="slotProps ?? {}"
          />
        </template>
      </AppComboboxMobileDialogTrigger>
      <AppComboboxMobileDialogContent
        v-bind="props"
        v-model:search-term="searchTerm"
        @select="onSelect"
        @search="(term) => emit('search', term)"
        @clear="emit('clear')"
      >
        <template
          v-for="(_, name) in $slots"
          #[name]="slotProps"
        >
          <slot
            :name
            v-bind="slotProps ?? {}"
          />
        </template>
      </AppComboboxMobileDialogContent>
    </UiDialog>
  </UiCombobox>
</template>

<script setup lang="ts" generic="T extends Item<K, L>, K extends string = DefaultItemKey, L extends string = DefaultItemLabel">
import type { ComboboxProps, DefaultItemKey, DefaultItemLabel, Item } from '../types'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ComboboxProps<K, L, T>>()
const modelValue = defineModel<T>()
const searchTerm = defineModel<string>('searchTerm')
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{
  (e: 'select', item: T): void
  (e: 'search', term: string): void
  (e: 'clear'): void
}>()

function onSelect(item: T) {
  open.value = false
  emit('select', item)
}

function onClear() {
  emit('search', '')
  emit('clear')
  open.value = true
}
</script>
