<template>
  <div class="flex bg-input/30 rounded-full border has-focus:border-primary px-2 items-center gap-1">
    <UiComboboxInput 
      v-model="searchTerm"
      wrapper-cls="flex-1 px-0"
      :placeholder
      :size
      :readonly
      :class="inputCls"
    >
      <template #icon>
        <slot name="inputIcon"/>
      </template>
    </UiComboboxInput>
    <AppComboboxCancel v-if="searchTerm && searchTerm.length > 0" :size/>
    <AppComboboxTrigger v-else-if="!hideTrigger" :size/>
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import type { ComboboxVariants } from './variants'

interface Props {
  placeholder?: string
  size?: ComboboxVariants['size']
  hideTrigger?: boolean
  readonly?: boolean
  inputCls?: HTMLAttributes["class"]
}

const props = defineProps<Props>()
const searchTerm = defineModel<string>('searchTerm')
</script>
