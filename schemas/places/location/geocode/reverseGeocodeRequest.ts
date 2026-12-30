import { z } from 'zod'
import languageCode from '../../languageCode'
import queryCoordinate from '../../queryCoordinate'

export default z.object({
  lat: queryCoordinate(-90, 90),
  lng: queryCoordinate(-180, 180),
  languageCode,
})
