import z from "zod"
import { resultSchema } from "~~/schemas/places/location/geocode/reverseGeocodeResponse"

export type LocationGeocodingDetails = z.infer<typeof resultSchema>