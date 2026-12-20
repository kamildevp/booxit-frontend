<template>
  <Icon
    :name="icon"
    :class="cn('size-6 md:size-5 shrink-0', iconClass ?? 'text-muted-foreground')"
    aria-hidden="true"
  />
  <div class="flex flex-col leading-tight min-w-0">
    <span class="truncate text-base md:text-sm">{{ text }}</span>
    <span
      v-if="secondaryText"
      class="text-muted-foreground truncate text-sm md:text-xs"
    >
      {{ secondaryText }}
    </span>
  </div>
</template>

<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from 'cn'

interface Props {
  text: string
  secondaryText?: string
  icon?: string
  iconClass?: HTMLAttributes['class']
}
withDefaults(defineProps<Props>(), {
  icon: 'ic:baseline-location-on',
})
</script>
