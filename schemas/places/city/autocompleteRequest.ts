import { z } from 'zod'
import languageCode from '../languageCode'

export default z.object({
  input: z.string().min(2).max(100),
  sessionToken: z.uuid(),
  languageCode,
})
