export type CityDetails = {
  placeId: string
  displayName: string
  region: string | null
  viewport: {
    sw_lat: number
    sw_lng: number
    ne_lat: number
    ne_lng: number
  }
}
