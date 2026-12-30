<template>
  <div class="w-full min-w-0">
    <AppComboboxDesktop
      v-bind="{ ...props, ...$attrs }"
      v-model:search-term="searchTerm"
      v-model:open="desktopOpen"
      v-model="modelValue"
      @select="(value) => emit('select', value)"
      @search="(term) => emit('search', term)"
      @clear="emit('clear')"
    >
      <template
        v-for="(_, name) in $slots"
        #[name]="slotProps"
      >
        <slot
          :name
          v-bind="slotProps ?? {}"
        />
      </template>
    </AppComboboxDesktop>
    <AppComboboxMobile
      v-bind="{ ...props, ...$attrs }"
      v-model:search-term="searchTerm"
      v-model:open="mobileOpen"
      v-model="modelValue"
      @select="(value) => emit('select', value)"
      @search="(term) => emit('search', term)"
      @clear="emit('clear')"
    >
      <template
        v-for="(_, name) in $slots"
        #[name]="slotProps"
      >
        <slot
          :name
          v-bind="slotProps ?? {}"
        />
      </template>
    </AppComboboxMobile>
  </div>
</template>

<script setup lang="ts" generic="T extends Item<K, L>, K extends string = DefaultItemKey, L extends string = DefaultItemLabel">
import type { ComboboxProps, DefaultItemKey, DefaultItemLabel, Item } from './types'

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ComboboxProps<K, L, T>>()
const modelValue = defineModel<T>()
const searchTerm = defineModel<string>('searchTerm')
const desktopOpen = ref(false)
const mobileOpen = ref(false)
const emit = defineEmits<{
  (e: 'select', item: T): void
  (e: 'search', term: string): void
  (e: 'openChange', open: boolean): void
  (e: 'clear'): void
}>()

watch(() => desktopOpen.value || mobileOpen.value, value => emit('openChange', value))

function close() {
  desktopOpen.value = false
  mobileOpen.value = false
}
defineExpose({ close })
</script>
