import type z from 'zod'
import type languageCode from '../../schemas/places/languageCode'
import type { LocationCords } from './location/geocode'

export type LanguageCode = z.infer<typeof languageCode>

export type LocationFilter
  = | { type: 'city', placeId: string, radius?: number }
    | { type: 'custom', coords: LocationCords, radius?: number }
