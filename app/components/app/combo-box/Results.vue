<template>
  <div class="contents">
    <UiListbox
      ref="results-list"
      v-if="!loading"
      :id="id"
      class="md:max-h-70"
      
    >
      <UiListboxContent class="p-1">
        <UiListboxItem
          v-for="(item, indx) in displayedItems"
          :key="indx"
          :value="indx"
          @keydown.up="onItemNavigation($event, true, indx)"
          @keydown.down="onItemNavigation($event, false, indx)"
        >
          <slot
            name="item"
            v-bind="{ item }"
          />
        </UiListboxItem>
      </UiListboxContent>
    </UiListbox>
    <UiSpinner
      v-else
      class="size-10 m-4 mx-auto"
    />
    <template v-if="!loading && displayedItems.length === 0">
      <slot name="empty">
        <AppComboBoxEmptyResults />
      </slot>
    </template>
  </div>
</template>

<script setup lang="ts" generic="T">
interface Props {
  id: string
  items: T[]
  loading?: boolean
  maxResults?: number
}

const props = defineProps<Props>()
const emit = defineEmits<{
  (e: 'select', item: T): void
  (e: 'navigateOut'): void
}>()

const resultsListElRef = useTemplateRef('results-list')
const displayedItems = computed(() => props.maxResults === undefined ? props.items : props.items.slice(0, props.maxResults))
function onItemNavigation(event: KeyboardEvent, dir: boolean, itemIndx: number) {
  if(
    (itemIndx === 0 && dir) || 
    (itemIndx === displayedItems.value.length - 1 && !dir)
  ){
    event.stopPropagation()
    emit('navigateOut')
  }
}

function focusLastItem() {
  resultsListElRef.value?.focusItem(displayedItems.value.length - 1)
}

defineExpose({ 
  focusFirstItem: () => resultsListElRef.value?.focusFirstItem(), 
  focusLastItem 
})

</script>
