<template>
  <div
    :class="cn(containerVariants({ variant }), 'md:hidden w-full')"
    v-bind="$attrs"
  >
    <UiDialogTrigger as-child>
      <button
        type="button"
        class="flex flex-1 min-w-0 items-center gap-2 text-left outline-hidden"
        :aria-label="accessibleName"
      >
        <slot name="inputIcon">
          <UiComboboxSearchIcon :size />
        </slot>
        <span
          :class="cn(
            inputVariants({ size }),
            'items-center min-w-0',
            !searchTerm && 'text-muted-foreground',
          )"
        >
          <span class="truncate">{{ searchTerm || placeholder }}</span>
        </span>
        <ChevronDown
          v-if="!searchTerm"
          :class="chevronIconVariants({ size })"
          aria-hidden="true"
        />
      </button>
    </UiDialogTrigger>
    <AppComboboxCancel
      v-if="searchTerm"
      :size
      @click="onClear"
    />
  </div>
</template>

<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { cn } from 'cn'
import { inputVariants } from '~/components/ui/combobox/variants'
import { chevronIconVariants, containerVariants, type ComboboxVariants } from '../variants'

defineOptions({
  inheritAttrs: false,
})

interface Props {
  placeholder?: string
  label?: string
  size?: ComboboxVariants['size']
  variant?: ComboboxVariants['variant']
}
const props = defineProps<Props>()
const searchTerm = defineModel<string>('searchTerm')
const emit = defineEmits<{
  (e: 'clear'): void
}>()

function onClear() {
  searchTerm.value = ''
  emit('clear')
}

const accessibleName = computed(() => {
  const name = props.label ?? props.placeholder ?? ''
  return searchTerm.value ? `${name}: ${searchTerm.value}` : name
})
</script>
