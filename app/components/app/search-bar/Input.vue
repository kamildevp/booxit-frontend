<template>
  <div :class="cn('w-full flex bg-input/30 rounded-full border has-focus:border-primary px-2 items-center gap-2', wrapperCls)">
    <slot name="inputIcon">
      <SearchIcon :class="iconVariants({ size })" />
    </slot>
    <UiInput 
      ref="input"
      v-bind="$attrs"
      v-model="searchTerm"
      :placeholder
      :size
      :readonly
      class="border-none focus:border-none bg-transparent! outline-hidden! focus-visible:ring-0 px-0"
      @focus="emit('focus')"
      @blur="emit('blur')"
    />
    <UiButton
      v-if="searchTerm && searchTerm.length > 0"
      variant="ghost"
      class="h-auto p-1"
      :aria-label="$t('components.app.search_bar.Input.clear_button_label')" 
      tabindex="-1"
      @click="clear"
      @mousedown.prevent
    >
      <Icon
        name="ic:round-close"
        :class="clearIconVariants({ size })"
      />
    </UiButton>
  </div>
</template>

<script setup lang="ts">
import { SearchIcon } from 'lucide-vue-next';
import type { SearchBarVariants } from './variants'
import { clearIconVariants, iconVariants } from './variants'
import type { HTMLAttributes } from 'vue';
import { cn } from "cn"

defineOptions({ 
  inheritAttrs: false 
})

interface Props {
  placeholder?: string
  size?: SearchBarVariants['size']
  readonly?: boolean
  wrapperCls?: HTMLAttributes['class']
}

defineProps<Props>()
const searchTerm = defineModel<string>('searchTerm')
const inputRef = useTemplateRef('input')
const emit = defineEmits<{
  (e: 'focus'): void
  (e: 'blur'): void
  (e: 'clear'): void
}>()

function clear() {
  searchTerm.value = undefined
  inputRef.value?.focus()
  emit('clear')
}

</script>
