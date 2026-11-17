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
        {{ placeholder }}
      </UiDialogTitle>
      <VisuallyHidden>
        <UiDialogDescription>{{ $t('components.app.combobox.mobile.DialogContent.description') }}</UiDialogDescription>
      </VisuallyHidden>
    </UiDialogHeader>
    <AppComboboxInput
      v-model:search-term="searchTerm"
      :placeholder
      size="lg"
      hide-trigger
    >
      <template #icon>
        <slot name="inputIcon" />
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
    <UiComboboxContent class="overflow-auto">
      <AppComboboxResults
        :items
        :loading
        size="lg"
        @select="(value) => emit('select', value)"
      >
        <template #item="slotProps">
            <slot
              name="item"
              v-bind="slotProps"
            />
        </template>
        <template #empty>
          <slot name="empty" />
        </template>
      </AppComboboxResults>
    </UiComboboxContent>
  </UiDialogContent>
</template>

<script setup lang="ts" generic="T">
import { VisuallyHidden } from 'reka-ui'
import type { ComboboxVariants } from '../variants'

defineOptions({
  inheritAttrs: false,
})

interface Props {
  items: T[]
  placeholder?: string
  loading?: boolean
  size?: ComboboxVariants['size']
}
defineProps<Props>()
const searchTerm = defineModel<string>('searchTerm')
const viewportHeight = ref<number | undefined>(undefined)
const emit = defineEmits<{
  (e: 'select', item: T): void
}>()

const onViewportResize = () => {
  if (window.visualViewport) {
    viewportHeight.value = window.visualViewport.height
  }
}

onMounted(() =>
  window.visualViewport?.addEventListener('resize', onViewportResize),
)
onUnmounted(() => {
  window.visualViewport?.removeEventListener('resize', onViewportResize)
})

</script>
