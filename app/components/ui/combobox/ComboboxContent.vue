<script setup lang="ts">
import type { ComboboxContentEmits, ComboboxContentProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { ComboboxContent, useForwardPropsEmits } from "reka-ui"

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ComboboxContentProps & { class?: HTMLAttributes["class"] }>()
const emits = defineEmits<ComboboxContentEmits>()

const forwarded = useForwardPropsEmits(props, emits)
</script>

<template>
  <ComboboxContent
    data-slot="combobox-content"
    v-bind="{ ...$attrs, ...forwarded }"
  >
    <slot />
  </ComboboxContent>
</template>
