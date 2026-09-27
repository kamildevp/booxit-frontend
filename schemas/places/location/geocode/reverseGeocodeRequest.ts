import { z } from 'zod'
import languageCode from '../../languageCode'

export default z.object({
  lat: z.coerce.number().min(-90).max(90),
  lng: z.coerce.number().min(-180).max(180),
  languageCode,
})
