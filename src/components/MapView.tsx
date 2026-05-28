import { APIProvider, Map } from '@vis.gl/react-google-maps'
import { PINS } from '../data/pins'
import { MapMarker } from './MapMarker'

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string

type Props = {
  onSelectPin: (id: string) => void
}

export function MapView({ onSelectPin }: Props) {
  return (
    <APIProvider apiKey={API_KEY}>
      <Map
        className="w-full h-full"
        defaultCenter={{ lat: 35.6812, lng: 139.7671 }}
        defaultZoom={12}
        mapId="map-pin-app"
        gestureHandling="greedy"
        disableDefaultUI={false}
      >
        {PINS.map((pin) => (
          <MapMarker key={pin.id} pin={pin} onSelect={onSelectPin} />
        ))}
      </Map>
    </APIProvider>
  )
}
