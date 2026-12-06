<template>
  <div class="flex w-full">
    <AppSearchBarDesktop
      v-bind="props"
      v-model:searchTerm="searchTerm"
      v-model:activeItemIndx="activeItemIndx"
      class="hidden md:flex"
      @select="(item, sourceEvent) => emit('select', item, sourceEvent)"
      @submit="(value) => emit('submit', value)"
      @clear="emit('clear')"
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
    </AppSearchBarDesktop>
    <AppSearchBarMobile
      v-bind="props"
      v-model:searchTerm="searchTerm"
      v-model:activeItemIndx="activeItemIndx"
      class="md:hidden"
      @select="(item, sourceEvent) => emit('select', item, sourceEvent)"
      @submit="(value) => emit('submit', value)"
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
    </AppSearchBarMobile>
    <AppSearchBarSubmitButton 
      :size
      @click="emit('submit', searchTerm)"
    />
  </div>
</template>

<script setup lang="ts" generic="T extends Item<K>, K extends string = DefaultItemKey">
import type { DefaultItemKey, Item } from './types';
import type { SearchBarVariants } from './variants';

  interface Props<
    IK extends string,
    IT extends Item<IK>,
  > {
    items: IT[]
    itemKey?: IK
    placeholder?: string
    loading?: boolean
    size?: SearchBarVariants['size']
  }

  const props = defineProps<Props<K, T>>()
  const searchTerm = defineModel<string>('searchTerm')
  const activeItemIndx = defineModel<number>('activeItemIndx')
  const emit = defineEmits<{
    (e: 'select', item: T, sourceEvent: MouseEvent | KeyboardEvent): void
    (e: 'submit', value?: string): void
    (e: 'clear'): void
  }>()

  watch(() => props.items, () => {
      if (activeItemIndx.value !== undefined && activeItemIndx.value >= props.items.length){
        activeItemIndx.value = undefined
      }
    }, 
    { deep: true }
  )

  watch(searchTerm, () => activeItemIndx.value = undefined)
</script>
