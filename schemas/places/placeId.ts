import { z } from 'zod'

export default z.string().regex(/^[\w-]{1,1024}$/)
