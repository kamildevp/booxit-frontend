import reverseGeocodeRequest from '~~/schemas/places/location/geocode/reverseGeocodeRequest'

export default defineEventHandler(async (event) => {
  const query = getQuery(event)
  const queryParsingResult = reverseGeocodeRequest.safeParse(query)
  if (!queryParsingResult.success) {
    throw createError({
      statusMessage: 'Bad Request',
      status: 400,
    })
  }

  const parsedQuery = queryParsingResult.data
  return getLocationGeocodingDetails(
    parsedQuery.lat,
    parsedQuery.lng,
    parsedQuery.languageCode,
  )
})
