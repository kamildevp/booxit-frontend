<template>
  <UiComboboxTrigger>
    <ChevronDown :class="chevronIconVariants({ size })"/>
  </UiComboboxTrigger>
</template>

<script setup lang="ts">
import { ChevronDown } from "lucide-vue-next";
import type { ComboboxVariants } from './variants'
import { chevronIconVariants } from './variants'

interface Props {
  size?: ComboboxVariants['size']
}

const props = defineProps<Props>()
</script>
