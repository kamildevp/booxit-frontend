import detailsRequest from '~~/schemas/places/city/detailsRequest'
import placeIdSchema from '~~/schemas/places/placeId'

export default defineEventHandler(async (event) => {
  const placeIdParsingResult = placeIdSchema.safeParse(getRouterParam(event, 'placeId'))
  const query = getQuery(event)
  const queryParsingResult = detailsRequest.safeParse(query)
  if (!placeIdParsingResult.success || !queryParsingResult.success) {
    throw createError({
      statusMessage: 'Bad Request',
      status: 400,
    })
  }

  const parsedQuery = queryParsingResult.data
  return getCityDetailsByPlaceId(
    placeIdParsingResult.data,
    parsedQuery.sessionToken,
    parsedQuery.languageCode,
  )
})
