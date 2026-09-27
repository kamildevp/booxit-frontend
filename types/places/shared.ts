import type z from 'zod'
import type languageCode from '../../schemas/places/languageCode'

export type LanguageCode = z.infer<typeof languageCode>