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

<script setup lang="ts" generic="T extends Item<K>, K extends string = DefaultItemKey">
import type { DefaultItemKey, Item } from './types';
import type { ComboboxVariants } from './variants'

defineOptions({
  inheritAttrs: false,
})

interface Props<
  IK extends string,
  IT extends Item<IK>,
> {
  items: IT[]
  itemKey?: IK
  placeholder?: string
  loading?: boolean
  size?: ComboboxVariants['size']
  ignoreFilter?: boolean
}
const props = defineProps<Props<K, T>>()
const modelValue = defineModel<string>()
const searchTerm = defineModel<string>('searchTerm')
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()
</script>
