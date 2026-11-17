<script setup lang="ts">
import { SearchIcon } from "@lucide/vue"
import { iconVariants, type ComboboxVariants } from "./variants";

interface Props {
  size?: ComboboxVariants['size']
}
const props = defineProps<Props>()

</script>

<template>
  <SearchIcon :class="iconVariants({ size })" />
</template>
