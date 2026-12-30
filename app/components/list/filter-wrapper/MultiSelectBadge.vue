<template>
  <UiBadge
    v-show="count > 0"
    variant="destructive"
  >
    {{ $t('components.list.filter-wrapper.MultiSelectBadge.count_text', { count }) }}
    <UiButton
      type="button"
      variant="ghost"
      class="size-6 rounded-full focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
      size="icon-sm"
      :aria-label="$t('components.list.filter-wrapper.MultiSelectBadge.remove_button_label')"
      @click="emit('remove')"
    >
      <Icon
        name="ic:baseline-close"
        aria-hidden="true"
      />
    </UiButton>
  </UiBadge>
</template>

<script setup lang="ts">
defineProps<{
  count: number
}>()

const emit = defineEmits<{
  (e: 'remove'): void
}>()
</script>
