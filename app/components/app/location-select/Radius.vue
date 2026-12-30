<template>
  <AppSelect
    v-model="radius"
    :entries
    label-key="name"
    value-key="value"
    :size
    class="border-none bg-transparent! hover:bg-accent! shadow-none w-26 shrink-0 m-1 h-auto! self-stretch"
    :content-side-offset="4"
    :aria-label="$t('components.app.location_select.LocationSelect.radius_label', { radius: radiusLabel(radius) })"
    :disabled
  />
</template>

<script setup lang="ts">
import type { ComboboxVariants } from '~/components/app/combobox/variants'

interface Props {
  values: number[]
  size?: ComboboxVariants['size']
  disabled?: boolean
}
const props = defineProps<Props>()
const radius = defineModel<number>({ required: true })

const { t } = useI18n()
const entries = computed(() => props.values.map(value => ({ name: radiusLabel(value), value })))

function radiusLabel(value: number) {
  return t('components.app.location_select.LocationSelect.radius_option', { radius: value })
}
</script>
