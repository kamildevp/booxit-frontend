<template>
  <UiDialogTrigger class="md:hidden w-full" as-child>
    <AppComboboxInput
      v-model:search-term="searchTerm"
      v-bind="$attrs"
      :itemLabel
      :placeholder
      :size
      readonly
      tabindex="-1"
      inputmode="none"
      aria-hidden="true"
      input-cls="pointer-events-none select-none caret-transparent"
    >
      <template #inputIcon>
        <slot name="inputIcon" />
      </template>
    </AppComboboxInput>
  </UiDialogTrigger>
</template>

<script setup lang="ts" generic="L extends string = DefaultItemLabel">
import type { DefaultItemLabel } from '../types';
import type { ComboboxVariants } from '../variants'

defineOptions({
  inheritAttrs: false,
})

interface Props<IL>{
  itemLabel?: IL
  placeholder?: string
  size?: ComboboxVariants['size']
}
defineProps<Props<L>>()
const searchTerm = defineModel<string>('searchTerm')
</script>
