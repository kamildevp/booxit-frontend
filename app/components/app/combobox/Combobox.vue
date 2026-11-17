<template>
  <div class="h-full w-full">
    <AppComboboxDesktop
      v-bind="{ ...props, ...$attrs }"
      v-model:searchTerm="searchTerm"
      v-model="modelValue"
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
    </AppComboboxDesktop>
    <AppComboboxMobile
      v-bind="{ ...props, ...$attrs }"
      v-model:searchTerm="searchTerm"
      v-model="modelValue"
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
    </AppComboboxMobile>
  </div>
</template>

<script setup lang="ts" generic="T">
import type { ComboboxVariants } from './variants'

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
const props = defineProps<Props>()
const modelValue = defineModel<string>()
const searchTerm = defineModel<string>('searchTerm')
</script>
