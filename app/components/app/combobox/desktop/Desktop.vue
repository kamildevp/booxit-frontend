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
    <UiComboboxList class="max-h-56 overflow-auto">
      <AppComboboxResults
        :items
        :loading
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
      </AppComboboxResults>
    </UiComboboxList>
  </UiCombobox>
</template>

<script setup lang="ts" generic="T">
import type { ComboboxVariants } from '../variants';


defineOptions({
  inheritAttrs: false,
})

interface Props {
  items: T[]
  placeholder?: string
  loading?: boolean
  size?: ComboboxVariants['size']
  ignoreFilter?: boolean
}
defineProps<Props>()
const modelValue = defineModel<string>()
const searchTerm = defineModel<string>('searchTerm')
</script>
