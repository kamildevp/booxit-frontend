<template>
  <UiComboboxTrigger :aria-label="$t('components.app.combobox.Trigger.label')">
    <ChevronDown :class="chevronIconVariants({ size })" />
  </UiComboboxTrigger>
</template>

<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { chevronIconVariants, type ComboboxVariants } from './variants'

defineProps<{
  size?: ComboboxVariants['size']
}>()
</script>
