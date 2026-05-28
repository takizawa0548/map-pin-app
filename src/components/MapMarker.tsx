import { useState } from 'react'
import { AdvancedMarker, InfoWindow, useAdvancedMarkerRef } from '@vis.gl/react-google-maps'
import type { Pin } from '../types/pin'

type Props = {
  pin: Pin
  onSelect: (id: string) => void
}

export function MapMarker({ pin, onSelect }: Props) {
  const [open, setOpen] = useState(false)
  const [markerRef, marker] = useAdvancedMarkerRef()

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={{ lat: pin.lat, lng: pin.lng }}
        onClick={() => setOpen(true)}
      />

      {open && (
        <InfoWindow
          anchor={marker}
          onCloseClick={() => setOpen(false)}
          headerContent={
            <p className="font-semibold text-gray-800 text-sm">{pin.title}</p>
          }
        >
          <div className="min-w-[180px] space-y-2">
            <p className="text-gray-600 text-xs">{pin.description}</p>
            <p className="text-gray-400 text-xs">ID: {pin.id}</p>
            <button
              onClick={() => {
                onSelect(pin.id)
                setOpen(false)
              }}
              className="w-full bg-blue-500 hover:bg-blue-600 active:bg-blue-700 text-white text-xs font-medium py-1.5 px-3 rounded transition-colors"
            >
              このピンを選択
            </button>
          </div>
        </InfoWindow>
      )}
    </>
  )
}
