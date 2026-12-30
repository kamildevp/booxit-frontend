import { z } from 'zod'
import placeId from './placeId'
import queryCoordinate from './queryCoordinate'

export const locationFilterKeys = {
  placeId: 'filters[place_id]',
  lat: 'filters[lat]',
  lng: 'filters[lng]',
  radius: 'filters[radius]',
} as const

type LocationFilters = { [K in typeof locationFilterKeys[keyof typeof locationFilterKeys]]?: unknown }

function hasCoordinatePair(filters: LocationFilters) {
  return (filters[locationFilterKeys.lat] === undefined) === (filters[locationFilterKeys.lng] === undefined)
}

function hasValidRadius(filters: LocationFilters) {
  const radius = filters[locationFilterKeys.radius]
  if (filters[locationFilterKeys.lat] !== undefined) {
    return radius !== undefined && radius !== 0
  }

  return (filters[locationFilterKeys.placeId] === undefined) === (radius === undefined)
}

export default z.object({
  [locationFilterKeys.placeId]: placeId.optional(),
  [locationFilterKeys.lat]: queryCoordinate(-90, 90).optional(),
  [locationFilterKeys.lng]: queryCoordinate(-180, 180).optional(),
  [locationFilterKeys.radius]: z.string().regex(/^\d+$/).transform(Number).pipe(z.int().max(100)).optional(),
}).refine(hasCoordinatePair, 'lat and lng must be given together')
  .refine(hasValidRadius, 'a location and a radius must be given together, above 0 for coordinates')
