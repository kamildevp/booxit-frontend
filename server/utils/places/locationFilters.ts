import type { QueryObject } from 'ufo'
import locationFiltersSchema, { locationFilterKeys } from '~~/schemas/places/locationFilters'

export async function resolveLocationFilters(query: QueryObject): Promise<QueryObject> {
  const {
    [locationFilterKeys.placeId]: _placeId,
    [locationFilterKeys.lat]: _lat,
    [locationFilterKeys.lng]: _lng,
    [locationFilterKeys.radius]: _radius,
    ...rest
  } = query

  const result = locationFiltersSchema.safeParse(query)
  if (!result.success) {
    throw createError({
      statusMessage: 'Bad Request',
      status: 400,
    })
  }

  const filters = result.data
  const lat = filters[locationFilterKeys.lat]
  const lng = filters[locationFilterKeys.lng]
  const placeId = filters[locationFilterKeys.placeId]
  const radius = filters[locationFilterKeys.radius]

  if (lat !== undefined && lng !== undefined) {
    return {
      ...rest,
      'filters[address][location][lat]': lat,
      'filters[address][location][lng]': lng,
      'filters[address][location][radius]': radius,
    }
  }

  if (placeId) {
    const { viewport } = await getCityDetailsInAnyLanguage(placeId)
    return {
      ...rest,
      'filters[address][area][sw_lat]': viewport.sw_lat,
      'filters[address][area][sw_lng]': viewport.sw_lng,
      'filters[address][area][ne_lat]': viewport.ne_lat,
      'filters[address][area][ne_lng]': viewport.ne_lng,
      'filters[address][area][radius]': radius,
    }
  }

  return rest
}
