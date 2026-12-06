<template>
  <div class="w-full">
    <UiPopover :open>
      <UiPopoverAnchor as-child>
          <AppSearchBarInput
            v-model:search-term="searchTerm"
            :placeholder
            :size
            wrapper-cls="rounded-r-none"
            type="text"
            role="combobox"   
            autocomplete="off"
            aria-autocomplete="list"
            :aria-expanded="open"
            :aria-controls="listId"
            :aria-activedescendant="activeItemIndx !== undefined ? `${listId}-opt-${activeItemIndx}` : undefined"
            @input="open = true"
            @click="open = true"
            @focus="open = true"
            @keydown="onKeydown"
            @blur="close"
            @clear="emit('clear')"
          >
            <template #inputIcon>
              <slot name="inputIcon" />
            </template>
          </AppSearchBarInput>
      </UiPopoverAnchor>
      <UiPopoverContent
        class="p-0 overflow-hidden w-(--reka-popover-trigger-width) overscroll-contain" 
        @open-auto-focus.prevent
        @close-auto-focus.prevent
        @interact-outside.prevent
      >
        <AppSearchBarSuggestionList
          :id="listId"
          ref="suggestions-list"
          v-model:active-item-indx="activeItemIndx"
          :itemKey
          :items
          :loading
          :size
          class="max-h-56"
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
      </UiPopoverContent>
    </UiPopover>
  </div>
</template>

<script setup lang="ts" generic="T extends Item<K>, K extends string = DefaultItemKey">
import type { DefaultItemKey, Item } from '../types';
import type { SearchBarVariants } from '../variants';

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
const open = defineModel<boolean>({ default: false })
const listId = useId()
const suggestionsListRef = useTemplateRef('suggestions-list')
const emit = defineEmits<{
  (e: 'select', item: T, sourceEvent: MouseEvent | KeyboardEvent): void
  (e: 'submit', value?: string): void
  (e: 'clear'): void
}>()

function close() {
  activeItemIndx.value = undefined
  open.value = false
}

function onEnter(e: KeyboardEvent) {
  const index = activeItemIndx.value
  const activeItem = index !== undefined ? props.items[index] : undefined

  if (activeItem !== undefined) {
    onSelect(activeItem, e)
  } else {
    close()
    emit('submit', searchTerm.value)
  }
}

function onKeydown(e: KeyboardEvent) {
  if (e.isComposing) return

  switch (e.key) {
    case 'Enter':
      e.preventDefault()
      onEnter(e)
      break
    case 'Escape':
      close()
      break
    case 'ArrowDown':
    case 'ArrowUp':
      if (props.items.length === 0) {
        close()
        break
      }
      e.preventDefault()
      if (!open.value) {
        open.value = true
      }
      else{
        suggestionsListRef.value?.moveActive(e.key === 'ArrowDown')
      }
      break
  }
}

function onSelect(item: T, sourceEvent: MouseEvent | KeyboardEvent) {
  close()
  emit('select', item, sourceEvent)
}

</script>
