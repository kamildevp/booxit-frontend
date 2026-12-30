import type { LocationCords, LocationGeocodingDetails } from '~~/types/places/location/geocode'

export type GeolocationErrorReason = 'unsupported' | 'denied' | 'unavailable' | 'timeout'

export class GeolocationError extends Error {
  readonly reason: GeolocationErrorReason

  constructor(reason: GeolocationErrorReason) {
    super(`Geolocation failed: ${reason}`)
    this.reason = reason
  }
}

const COORDS_PRECISION = 3

const POSITION_MAX_AGE = 5 * 60 * 1000

const ERROR_REASONS: Record<number, GeolocationErrorReason> = {
  1: 'denied',
  2: 'unavailable',
  3: 'timeout',
}

export function useLocationGeocoding() {
  const { locale } = useI18n()

  function roundCoord(value: number) {
    return Number(value.toFixed(COORDS_PRECISION))
  }

  function getCurrentLocation(): Promise<LocationCords> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new GeolocationError('unsupported'))
        return
      }

      navigator.geolocation.getCurrentPosition(
        pos => resolve({
          lat: roundCoord(pos.coords.latitude),
          lng: roundCoord(pos.coords.longitude),
        }),
        err => reject(new GeolocationError(ERROR_REASONS[err.code] ?? 'unavailable')),
        { enableHighAccuracy: false, timeout: 10000, maximumAge: POSITION_MAX_AGE },
      )
    })
  }

  async function getLocationDetails(coords: LocationCords): Promise<LocationGeocodingDetails | undefined> {
    const details = await $fetch('/api/places/location/geocode', {
      query: {
        lat: roundCoord(coords.lat),
        lng: roundCoord(coords.lng),
        languageCode: locale.value,
      },
    }).catch(() => undefined)
    return details ?? undefined
  }

  const locating = ref(false)
  let requestId = 0

  async function locate(): Promise<LocationCords | undefined> {
    const id = ++requestId
    locating.value = true
    try {
      const coords = await getCurrentLocation()
      if (id === requestId) {
        return coords
      }
    }
    catch (e) {
      if (id === requestId) {
        throw e
      }
    }
    finally {
      if (id === requestId) {
        locating.value = false
      }
    }
  }

  function cancelLocating() {
    requestId++
    locating.value = false
  }

  const geolocationAvailable = ref(false)
  onMounted(() => {
    geolocationAvailable.value = window.isSecureContext && 'geolocation' in navigator
  })

  return {
    geolocationAvailable,
    locating,
    locate,
    cancelLocating,
    getLocationDetails,
  }
}
