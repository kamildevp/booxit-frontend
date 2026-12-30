import type { z } from 'zod'
import type { resultSchema } from '~~/schemas/places/location/geocode/reverseGeocodeResponse'

export type ReverseGeocodeResult = z.infer<typeof resultSchema>

export type LocationGeocodingDetails = {
  placeId: string
  label: string
}

export type LocationCords = {
  lat: number
  lng: number
}
