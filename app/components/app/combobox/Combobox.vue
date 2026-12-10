<template>
  <div class="h-full w-full">
    <AppComboboxDesktop
      v-bind="{ ...props, ...$attrs }"
      v-model:searchTerm="searchTerm"
      v-model="modelValue"
      @select="(value) => emit('select', value)"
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
      <template #customOptions>
        <slot name="customOptions" />
      </template>
    </AppComboboxDesktop>
    <AppComboboxMobile
      v-bind="{ ...props, ...$attrs }"
      v-model:searchTerm="searchTerm"
      v-model="modelValue"
      @select="(value) => emit('select', value)"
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
      <template #customOptions>
        <slot name="customOptions" />
      </template>
    </AppComboboxMobile>
  </div>
</template>

<script setup lang="ts" generic="T extends Item<K,L>, K extends string = DefaultItemKey, L extends string = DefaultItemLabel">
import type { DefaultItemKey, DefaultItemLabel, Item } from './types';
import type { ComboboxVariants } from './variants'

defineOptions({
  inheritAttrs: false,
})

interface Props<
  IK extends string,
  IL extends string,
  IT extends Item<IK,IL>,
> {
  items: IT[]
  itemKey?: IK
  itemLabel?: IL
  placeholder?: string
  loading?: boolean
  size?: ComboboxVariants['size']
  ignoreFilter?: boolean
}
const props = defineProps<Props<K,L,T>>()
const modelValue = defineModel<T>()
const searchTerm = defineModel<string>('searchTerm')
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()
</script>
