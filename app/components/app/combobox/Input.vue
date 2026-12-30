<template>
  <div :class="containerVariants({ variant })">
    <UiComboboxInput
      v-model="searchTerm"
      wrapper-cls="flex-1 px-0"
      :placeholder
      :aria-label="label ?? placeholder"
      :size
      :readonly
      :class="inputCls"
      :display-value="(item) => getItemLabel(item, itemLabel)"
      @input="(e: Event) => emit('search', (e.target as HTMLInputElement).value)"
    >
      <template #icon>
        <slot name="inputIcon" />
      </template>
    </UiComboboxInput>
    <AppComboboxCancel
      v-if="searchTerm"
      :size
      @click="onClear"
    />
    <AppComboboxTrigger
      v-else-if="!hideTrigger"
      :size
    />
  </div>
</template>

<script setup lang="ts" generic="L extends string = DefaultItemLabel">
import type { HTMLAttributes } from 'vue'
import { containerVariants, type ComboboxVariants } from './variants'
import type { DefaultItemLabel } from './types'
import { getItemLabel } from './utils'

interface Props<IL> {
  itemLabel?: IL
  placeholder?: string
  label?: string
  size?: ComboboxVariants['size']
  variant?: ComboboxVariants['variant']
  hideTrigger?: boolean
  readonly?: boolean
  inputCls?: HTMLAttributes['class']
}

defineProps<Props<L>>()
const searchTerm = defineModel<string>('searchTerm')
const emit = defineEmits<{
  (e: 'search', term: string): void
  (e: 'clear'): void
}>()

function onClear() {
  searchTerm.value = ''
  emit('search', '')
  emit('clear')
}
</script>
