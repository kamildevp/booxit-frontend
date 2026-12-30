<template>
  <div class="relative w-full">
    <div aria-hidden="true">
      <AppSearchBarInput
        v-model:search-term="searchTerm"
        :placeholder
        :size
        :tabindex="-1"
        inputmode="none"
        wrapper-cls="border-transparent rounded-r-none"
        class="select-none caret-transparent"
        readonly
      >
        <template #inputIcon>
          <slot name="inputIcon" />
        </template>
      </AppSearchBarInput>
    </div>

    <UiDialogTrigger as-child>
      <button
        type="button"
        class="border focus-visible:border-primary absolute inset-0 rounded-full rounded-r-none focus-visible:outline-hidden"
        :aria-label="searchTerm ? `${placeholder}: ${searchTerm}` : placeholder"
      />
    </UiDialogTrigger>
  </div>
</template>

<script setup lang="ts">
import type { SearchBarVariants } from '../variants'

interface Props {
  placeholder?: string
  size?: SearchBarVariants['size']
}

defineProps<Props>()
const searchTerm = defineModel<string>('searchTerm')
</script>
