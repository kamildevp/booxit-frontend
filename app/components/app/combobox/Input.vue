<template>
  <div class="flex bg-input/30 rounded-full border has-focus:border-primary px-2 items-center gap-1">
    <UiComboboxInput 
      v-model="searchTerm"
      wrapper-cls="flex-1 px-0"
      :placeholder
      :size
      :readonly
      :class="inputCls"
      :display-value="getDisplayValue"
    >
      <template #icon>
        <slot name="inputIcon"/>
      </template>
    </UiComboboxInput>
    <AppComboboxCancel v-if="searchTerm && searchTerm.length > 0" :size/>
    <AppComboboxTrigger v-else-if="!hideTrigger" :size/>
  </div>
</template>

<script setup lang="ts" generic="L extends string = DefaultItemLabel">
import type { HTMLAttributes } from 'vue';
import type { ComboboxVariants } from './variants'
import type { DefaultItemLabel, ItemLabel } from './types';

interface Props<IL>{
  itemLabel?: IL
  placeholder?: string
  size?: ComboboxVariants['size']
  hideTrigger?: boolean
  readonly?: boolean
  inputCls?: HTMLAttributes["class"]
}

const props = defineProps<Props<L>>()
const searchTerm = defineModel<string>('searchTerm')

function getDisplayValue(item?: ItemLabel<L> | null): string
{
  if(!item || typeof item === 'string'){
    return item ?? ''
  }

  const key = (props.itemLabel ?? 'name') as L
  return String(item[key])
}
</script>
