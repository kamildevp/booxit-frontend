<template>
  <UiComboboxCancel as-child>
    <UiButton
      variant="ghost"
      class="h-auto p-1"
      :aria-label="$t('components.app.combobox.Cancel.clear_button_label')"
    >
      <Icon
        name="ic:round-close"
        :class="clearIconVariants({ size })"
      />
    </UiButton>
  </UiComboboxCancel>
</template>

<script setup lang="ts">
import { clearIconVariants, type ComboboxVariants } from './variants'

defineProps<{
  size?: ComboboxVariants['size']
}>()
</script>
