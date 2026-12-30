<script setup lang="ts">
import type { ComboboxInputEmits, ComboboxInputProps } from "reka-ui"
import type { HTMLAttributes } from "vue"
import { reactiveOmit } from "@vueuse/core"
import { cn } from "cn"
import { ComboboxInput, useForwardExpose, useForwardPropsEmits } from "reka-ui"
import { inputVariants, type ComboboxVariants } from "./variants"
import ComboboxSearchIcon from "./ComboboxSearchIcon.vue"

defineOptions({
  inheritAttrs: false,
})

const props = defineProps<ComboboxInputProps & {
  class?: HTMLAttributes["class"]
  wrapperCls?: HTMLAttributes["class"]
  size?: ComboboxVariants["size"]
}>()

const emits = defineEmits<ComboboxInputEmits>()

const delegatedProps = reactiveOmit(props, "class", "size", "wrapperCls")

const forwarded = useForwardPropsEmits(delegatedProps, emits)

const { forwardRef } = useForwardExpose()
</script>

<template>
  <div
    data-slot="command-input-wrapper"
    :class="cn('flex items-center gap-2 px-3', props.wrapperCls)"
  >
    <slot name="icon">
      <ComboboxSearchIcon :size />
    </slot>
    <ComboboxInput
      :ref="forwardRef"
      data-slot="command-input"
      :class="cn(
        inputVariants({ size }),
        props.class,
      )"
      v-bind="{ ...$attrs, ...forwarded }"
    >
      <slot />
    </ComboboxInput>
  </div>
</template>
