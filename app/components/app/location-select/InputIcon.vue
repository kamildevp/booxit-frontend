<template>
  <UiButton
    v-if="locatable"
    type="button"
    variant="ghost"
    class="ml-1 h-auto p-1 has-[>svg]:px-1 rounded-full"
    :aria-label="$t('components.app.location_select.CurrentLocation.description')"
    :aria-disabled="loading"
    @click="!loading && emit('locate')"
  >
    <UiSpinner
      v-if="loading"
      :class="cn('text-muted-foreground', iconVariants({ size }))"
      aria-hidden="true"
    />
    <Icon
      v-else
      name="ic:round-my-location"
      :class="[custom && 'text-blue-500', iconVariants({ size })]"
      aria-hidden="true"
    />
  </UiButton>
  <UiSpinner
    v-else-if="loading"
    :class="cn('ml-2 text-muted-foreground', iconVariants({ size }))"
    aria-hidden="true"
  />
  <Icon
    v-else
    name="ic:baseline-location-on"
    :class="['ml-2', iconVariants({ size })]"
    aria-hidden="true"
  />
</template>

<script setup lang="ts">
import { cn } from 'cn'
import type { ComboboxVariants } from '~/components/app/combobox/variants'
import { iconVariants } from './variants'

interface Props {
  size?: ComboboxVariants['size']
  custom?: boolean
  loading?: boolean
  locatable?: boolean
}
defineProps<Props>()
const emit = defineEmits<{
  (e: 'locate'): void
}>()
</script>
