<template>
  <UiDialogContent
    class="md:hidden w-full h-dvh top-0 left-0 translate-0 max-w-none! flex flex-col rounded-none border-none pt-16 overflow-hidden overscroll-contain"
    disable-outside-pointer-events
    :show-close-button="false"
    :style="viewportHeight ? { height: `${viewportHeight}px` } : undefined"
    tabindex="-1"
  >
    <UiDialogHeader>
      <UiDialogTitle class="text-2xl">
        {{ label ?? placeholder }}
      </UiDialogTitle>
      <VisuallyHidden>
        <UiDialogDescription>{{ $t('components.app.combobox.mobile.DialogContent.description') }}</UiDialogDescription>
      </VisuallyHidden>
    </UiDialogHeader>
    <AppComboboxInput
      v-model:search-term="searchTerm"
      :item-label
      :placeholder
      :label
      :readonly
      size="lg"
      hide-trigger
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
    </AppComboboxInput>
    <UiDialogClose as-child>
      <UiButton
        variant="ghost"
        size="icon-lg"
        class="absolute top-4 right-4"
        :aria-label="$t('components.app.combobox.mobile.DialogContent.close_button_label')"
      >
        <Icon
          name="ic:round-close"
          size="24"
        />
      </UiButton>
    </UiDialogClose>
    <UiComboboxContent
      class="overflow-auto"
      :aria-busy="loading"
    >
      <AppComboboxResults
        :item-key
        :item-label
        :items
        :loading
        size="lg"
        @select="(value) => emit('select', value)"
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
      </AppComboboxResults>
    </UiComboboxContent>
  </UiDialogContent>
</template>

<script setup lang="ts" generic="T extends Item<K, L>, K extends string = DefaultItemKey, L extends string = DefaultItemLabel">
import { VisuallyHidden } from 'reka-ui'
import type { ComboboxProps, DefaultItemKey, DefaultItemLabel, Item } from '../types'

defineOptions({
  inheritAttrs: false,
})

defineProps<ComboboxProps<K, L, T>>()
const searchTerm = defineModel<string>('searchTerm')
const viewportHeight = ref<number>()
const emit = defineEmits<{
  (e: 'select', item: T): void
  (e: 'search', term: string): void
  (e: 'clear'): void
}>()

function updateViewportHeight() {
  viewportHeight.value = window.visualViewport?.height
}

onMounted(() => {
  updateViewportHeight()
  window.visualViewport?.addEventListener('resize', updateViewportHeight)
})
onUnmounted(() => {
  window.visualViewport?.removeEventListener('resize', updateViewportHeight)
})
</script>
