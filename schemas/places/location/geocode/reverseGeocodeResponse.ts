import { z } from 'zod'

export const resultSchema = z.object({
  placeId: z.string(),
  formattedAddress: z.string(),
  types: z.array(z.string()),
})

export default z.object({
  results: z.array(resultSchema).optional(),
})
