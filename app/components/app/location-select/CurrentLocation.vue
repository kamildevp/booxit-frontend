<template>
  <UiComboboxItem
    :value="{ placeId: CUSTOM_LOCATION_KEY }"
    @select="onSelect"
  >
    <AppLocationSelectItem
      icon="ic:round-my-location"
      icon-class="text-blue-500"
      :text="$t('components.app.location_select.CurrentLocation.label')"
      :secondary-text="$t('components.app.location_select.CurrentLocation.description')"
    />
  </UiComboboxItem>
</template>

<script setup lang="ts">
import { CUSTOM_LOCATION_KEY } from './constants'

const emit = defineEmits<{
  (e: 'select'): void
}>()

function onSelect(e: Event) {
  e.preventDefault()
  emit('select')
}
</script>
