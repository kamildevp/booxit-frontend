<template>
  <div
    class="flex flex-col gap-1 items-center text-muted-foreground p-2"
    role="status"
  >
    <Icon
      name="ic:round-search-off"
      size="48"
      aria-hidden="true"
    />
    {{ $t('components.app.combobox.EmptyResults.empty_text') }}
  </div>
</template>
