<template>
  <UiButton
    class="h-auto! rounded-l-none md:px-6!"
    :size="size"
    :aria-label="$t('components.app.search_bar.SubmitButton.label')"
  >
    <SearchIcon :class="searchButtonIconVariants({ size })" />
  </UiButton>
</template>

<script setup lang="ts">
import type { ButtonVariants } from '~/components/ui/button'
import type { SearchBarVariants } from './variants';
import { searchButtonIconVariants} from './variants';
import { SearchIcon } from 'lucide-vue-next';

interface Props {
  size?: SearchBarVariants['size'] & ButtonVariants['size']
}
defineProps<Props>()
</script>
