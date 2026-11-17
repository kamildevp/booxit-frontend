<template>
  <UiComboboxTrigger>
    <ChevronDown :class="iconVariants({ size })"/>
  </UiComboboxTrigger>
</template>

<script setup lang="ts">
import { ChevronDown } from '@lucide/vue';
import type { ComboboxVariants } from './variants'
import { iconVariants } from './variants'

interface Props {
  size?: ComboboxVariants['size']
}

const props = defineProps<Props>()
</script>
