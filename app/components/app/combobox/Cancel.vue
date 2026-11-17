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
import type { ComboboxVariants } from './variants'
import { clearIconVariants } from './variants'

interface Props {
  size?: ComboboxVariants['size']
}

const props = defineProps<Props>()
</script>
