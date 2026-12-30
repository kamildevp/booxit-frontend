<template>
  <UiCombobox
    v-model="modelValue"
    v-model:open="open"
    open-on-click
    open-on-focus
    reset-model-value-on-clear
    loop
    :ignore-filter
    :by="itemKey ?? 'id'"
    class="md:h-full"
  >
    <UiComboboxAnchor as-child>
      <AppComboboxInput
        v-model:search-term="searchTerm"
        :item-label
        :placeholder
        :label
        :size
        :variant
        :readonly
        v-bind="$attrs"
        class="hidden md:flex"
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
      </AppComboboxInput>
    </UiComboboxAnchor>
    <UiComboboxList
      class="max-h-56 overflow-auto overscroll-contain"
      :aria-busy="loading"
    >
      <AppComboboxResults
        :item-key
        :item-label
        :items
        :loading
        @select="(value) => emit('select', value)"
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
      </AppComboboxResults>
    </UiComboboxList>
  </UiCombobox>
</template>

<script setup lang="ts" generic="T extends Item<K, L>, K extends string = DefaultItemKey, L extends string = DefaultItemLabel">
import type { ComboboxProps, DefaultItemKey, DefaultItemLabel, Item } from '../types'

defineOptions({
  inheritAttrs: false,
})

defineProps<ComboboxProps<K, L, T>>()
const modelValue = defineModel<T>()
const searchTerm = defineModel<string>('searchTerm')
const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{
  (e: 'select', item: T): void
  (e: 'search', term: string): void
  (e: 'clear'): void
}>()
</script>
