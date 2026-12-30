<script setup lang="ts">
import type { ComboboxCancelProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { ComboboxCancel, useForwardProps } from "reka-ui"

const props = defineProps<ComboboxCancelProps & {
  class?: HTMLAttributes["class"]
}>()

const delegatedProps = reactiveOmit(props, "class")
const forwarded = useForwardProps(delegatedProps)
</script>

<template>
  <ComboboxCancel
    data-slot="combobox-cancel"
    v-bind="forwarded"
    :class="props.class"
    tabindex="0"
  >
    <slot />
  </ComboboxCancel>
</template>