<template>
  <section class="flex flex-col gap-6 items-center p-4 md:py-10 lg:px-10">
    <div class="hidden md:flex flex-wrap justify-center gap-4">
      <UiBadge
        v-for="benefit, indx in benefits"
        :key="indx"
        class="px-3 py-1.5 bg-primary/10 text-primary text-sm font-semibold border border-primary/20"
      >
        <Icon
          :name="benefit.icon"
          size="16"
        />
        {{ $t(benefit.text) }}
      </UiBadge>
    </div>
    <h1 class="text-center text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight bg-linear-to-r from-primary to-violet-600 bg-clip-text text-transparent">
      {{ $t('components.home.hero.title') }}
    </h1>
    <p class="text-base md:text-lg lg:text-xl max-w-xl lg:max-w-2xl text-muted-foreground leading-relaxed text-center">
      {{ $t('components.home.hero.description') }}
    </p>
    <AppOrganizationsMainSearchBar
      class="w-full max-w-xl md:max-w-3xl lg:max-w-5xl"
      size="lg"
    />
  </section>
</template>

<script setup lang="ts">
type Benefit = {
  icon: string
  text: string
}

const benefits: Benefit[] = [
  {
    icon: 'ic:outline-money-off',
    text: 'components.home.hero.benefits.free',
  },
  {
    icon: 'ic:outline-person-off',
    text: 'components.home.hero.benefits.no_account',
  },
  {
    icon: 'ic:outline-flash-on',
    text: 'components.home.hero.benefits.instant',
  },
]
</script>
