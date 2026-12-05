<template>
  <div class="w-full">
    <UiDialog
      v-model:open="open"
      modal
      @update:open="onOpenChange"
    >
      <AppSearchBarMobileDialogTrigger
        v-model:search-term="searchTerm"
        :placeholder
        :size
      >
        <template #inputIcon>
          <slot name="inputIcon" />
        </template>
      </AppSearchBarMobileDialogTrigger>
      <AppSearchBarMobileDialogContent 
        v-bind="props"
        v-model:search-term="searchTerm"
        v-model:active-item-indx="activeItemIndx"
        @select="onSelect"
        @submit="onSubmit"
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
      </AppSearchBarMobileDialogContent>
    </UiDialog>
  </div>
</template>

<script setup lang="ts" generic="T extends string | { id: string | number }">
import type { SearchBarVariants } from '../variants';

interface Props {
  items: T[]
  placeholder?: string
  loading?: boolean
  size?: SearchBarVariants['size']
}
const props = defineProps<Props>()
const searchTerm = defineModel<string>('searchTerm')
const activeItemIndx = defineModel<number>('activeItemIndx')
const open = ref(false)
const emit = defineEmits<{
  (e: 'select', item: T, sourceEvent: MouseEvent | KeyboardEvent): void
  (e: 'submit', value?: string): void
}>()

function onOpenChange(isOpen: boolean){
  if(!isOpen){
    activeItemIndx.value = undefined
  }
}

function onSelect(item: T, sourceEvent: MouseEvent | KeyboardEvent) {
  open.value = false
  emit('select', item, sourceEvent)
}

function onSubmit(value?: string) {
  open.value = false
  emit('submit', value)
}

</script>
