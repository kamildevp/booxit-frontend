<template>
  <NuxtLinkLocale
    :to="`/organizations/${item.id}`"
    tabindex="-1"
  >
    <div class="flex gap-4 items-center">
      <NuxtImg
        :src="item.banner_url"
        :alt="item.name"
        class="object-cover rounded-lg"
        format="webp"
        height="40"
        width="40"
      />
      <div>
        <div>
          {{ item.name }}
        </div>
        <div class="flex items-center text-muted-foreground text-sm gap-1">
          <Icon
            name="ic:baseline-location-on"
            class="text-green-600"
          />
          {{ item.address.formatted_address }}
        </div>
      </div>
    </div>
  </NuxtLinkLocale>
</template>

<script setup lang="ts">
import type { PaginatorItem } from '~~/types/api'

defineProps<{
  item: PaginatorItem<'/api/organizations'>
}>()
</script>
