<template>
    <template 
      v-for="(item, indx) in items"
      :key="indx"
    >
      <slot
        name="item"
        v-bind="{ item, size, onSelect }"
      >
        <UiComboboxItem :value="item as AcceptableValue" @select="onSelect(item)">
          <span :class="textVariants({ size })">{{ item }}</span>
        </UiComboboxItem>
      </slot>
    </template>
    <UiSpinner
      v-if="loading"
      class="size-10 m-4 mx-auto"
    />
    <UiComboboxEmpty v-if="!loading && items.length === 0">
      <slot name="empty">
        <AppComboboxEmptyResults />
      </slot>
    </UiComboboxEmpty>
</template>

<script setup lang="ts" generic="T">
import type { AcceptableValue } from 'reka-ui';
import { textVariants, type ComboboxVariants } from './variants';

interface Props {
  items: T[]
  loading?: boolean
  size?: ComboboxVariants['size']
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()

function onSelect(item: T) {
  emit('select', item)
}

</script>
