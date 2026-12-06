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
        <UiDialogDescription>{{ $t('components.app.search_bar.mobile.DialogContent.description') }}</UiDialogDescription>
      </VisuallyHidden>
    </UiDialogHeader>
    <AppSearchBarInput
      v-model:search-term="searchTerm"
      :placeholder
      size="lg"
      type="text"
      role="combobox"   
      autocomplete="off"
      aria-autocomplete="list"
      :aria-expanded="true"
      :aria-controls="listId"
      :aria-activedescendant="activeItemIndx !== undefined ? `${listId}-opt-${activeItemIndx}` : undefined"
      @input="onInput"
      @keydown="onKeydown"
    >
      <template #inputIcon>
        <slot name="inputIcon" />
      </template>
    </AppSearchBarInput>
    <UiDialogClose as-child>
      <UiButton
        variant="ghost"
        size="icon-lg"
        class="absolute top-4 right-4"
        :aria-label="$t('components.app.search_bar.mobile.DialogContent.close_button_label')"
      >
        <Icon
          name="ic:round-close"
          size="24"
        />
      </UiButton>
    </UiDialogClose>
    <AppSearchBarSuggestionList
        :id="listId"
        ref="suggestions-list"
        v-model:active-item-indx="activeItemIndx"
        :itemKey
        :items
        :loading
        size="lg"
        @select="onSelect"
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
    </AppSearchBarSuggestionList>
  </UiDialogContent>
</template>

<script setup lang="ts" generic="T extends Item<K>, K extends string = DefaultItemKey">
import { VisuallyHidden } from 'reka-ui'
import type { SearchBarVariants } from '../variants';
import type { DefaultItemKey, Item } from '../types';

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
const listId = useId()
const suggestionsListRef = useTemplateRef('suggestions-list')
const viewportHeight = ref<number | undefined>(undefined)
const emit = defineEmits<{
  (e: 'select', item: T, sourceEvent: MouseEvent | KeyboardEvent): void
  (e: 'submit', value?: string): void
}>()

const onViewportResize = () => {
  if (window.visualViewport) {
    viewportHeight.value = window.visualViewport.height
  }
}

onMounted(() => {
  onViewportResize()
  window.visualViewport?.addEventListener('resize', onViewportResize)
}
)
onUnmounted(() => {
  window.visualViewport?.removeEventListener('resize', onViewportResize)
})

function onInput() {
  activeItemIndx.value = undefined
}

function onEnterDown(e: KeyboardEvent) {
  const index = activeItemIndx.value
  const activeItem = index !== undefined ? props.items[index] : undefined

  if (activeItem !== undefined) {
    onSelect(activeItem, e)
  } else {
    emit('submit', searchTerm.value)
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.isComposing) return

  switch (e.key) {
    case 'Enter':
      e.preventDefault()
      onEnterDown(e)
      break
    case 'ArrowDown':
    case 'ArrowUp':
      if (props.items.length === 0) {
        break
      }
      e.preventDefault()
      suggestionsListRef.value?.moveActive(e.key === 'ArrowDown')
      break
  }
}

function onSelect(item: T, sourceEvent: MouseEvent | KeyboardEvent) {
  emit('select', item, sourceEvent)
}

</script>
