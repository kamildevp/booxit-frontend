import organization from '~~/schemas/organizations/organization'
import paginatorResponse from '~~/schemas/response/paginatorResponse'

export default defineEventHandler(async (event) => {
  const query = await resolveLocationFilters(getQuery(event))
  const response = await useAPI(event, 'organizations', 'GET', undefined, query)
  const responseSchema = paginatorResponse(organization)
  const responseData = responseSchema.parse(response).data

  return responseData
})
