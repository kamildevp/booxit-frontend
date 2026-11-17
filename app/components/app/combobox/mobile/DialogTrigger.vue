<template>
  <UiDialogTrigger class="md:hidden w-full" as-child>
    <AppComboboxInput
      v-model:search-term="searchTerm"
      v-bind="$attrs"
      :placeholder
      :size
      readonly
      tabindex="-1"
      inputmode="none"
      aria-hidden="true"
      input-cls="pointer-events-none select-none caret-transparent"
    >
      <template #icon>
        <slot name="inputIcon" />
      </template>
    </AppComboboxInput>
  </UiDialogTrigger>
</template>

<script setup lang="ts" generic="T">
import type { ComboboxVariants } from '../variants'

defineOptions({
  inheritAttrs: false,
})

interface Props {
  placeholder?: string
  size?: ComboboxVariants['size']
}
defineProps<Props>()
const searchTerm = defineModel<string>('searchTerm')
</script>
