import { z } from 'zod'

export const resultSchema = z.object({
  placeId: z.string(),
  formattedAddress: z.string(),
  types: z.array(z.string()),
  addressComponents: z.array(
    z.object({
      longText: z.string(),
      types: z.array(z.string()),
    }),
  ).default([]),
})

export default z.object({
  results: z.array(resultSchema).optional(),
})
