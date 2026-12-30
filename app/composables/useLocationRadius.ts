import type { LocationFilter } from '~~/types/places/shared'

const RADIUS_VALUES = {
  city: [0, 5, 10, 25, 50],
  custom: [1, 2, 5, 10, 25, 50],
}
const DEFAULT_RADIUS = { city: 0, custom: 5 }

export function useLocationRadius(location: Ref<LocationFilter | undefined>) {
  const type = computed(() => location.value?.type ?? 'city')
  const radiusValues = computed(() => RADIUS_VALUES[type.value])

  const initialRadius = ref<number>()
  const radius = computed({
    get: () => (location.value ? location.value.radius : initialRadius.value) ?? DEFAULT_RADIUS[type.value],
    set: (value) => {
      if (location.value) {
        location.value = { ...location.value, radius: value }
      }
      else {
        initialRadius.value = value
      }
    },
  })

  function radiusFor(newType: LocationFilter['type']) {
    if (!location.value && initialRadius.value !== undefined && RADIUS_VALUES[newType].includes(initialRadius.value)) {
      return initialRadius.value
    }

    return newType === type.value ? radius.value : DEFAULT_RADIUS[newType]
  }

  return { radius, radiusValues, radiusFor }
}
