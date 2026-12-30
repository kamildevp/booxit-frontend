<template>
  <UiAccordion
    collapsible
    default-value="item"
  >
    <UiAccordionItem value="item">
      <div class="relative">
        <UiAccordionTrigger class="cursor-pointer bg-accent text-accent-foreground hover:no-underline p-2 px-4 text-sm xl:text-lg items-center">
          <div class="flex items-center gap-2">
            <Icon
              v-if="icon"
              :name="icon"
              size="24"
            />
            {{ $te(title) ? $t(title) : title }}
          </div>
        </UiAccordionTrigger>
        <div class="absolute inset-y-0 right-12 flex items-center">
          <slot name="titleBadge" />
        </div>
      </div>
      <UiAccordionContent class="p-2">
        <slot />
      </UiAccordionContent>
    </UiAccordionItem>
  </UiAccordion>
</template>

<script setup lang="ts">
interface Props {
  title: string
  icon?: string
}
defineProps<Props>()
</script>
