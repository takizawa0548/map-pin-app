import { useState } from 'react'
import { MapView } from './components/MapView'
import { PINS } from './data/pins'

function App() {
  const [selectedPinId, setSelectedPinId] = useState<string | null>(null)

  const selectedPin = PINS.find((p) => p.id === selectedPinId)

  return (
    <div className="flex flex-col h-screen">
      <header className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200 shadow-sm z-10">
        <h1 className="text-lg font-bold text-gray-800">Map Pin App</h1>
        {selectedPin ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">選択中:</span>
            <span className="bg-blue-100 text-blue-700 text-sm font-medium px-2.5 py-1 rounded-full">
              {selectedPin.title}
            </span>
            <span className="text-gray-400 text-xs font-mono">{selectedPin.id}</span>
            <button
              onClick={() => setSelectedPinId(null)}
              className="text-gray-400 hover:text-gray-600 text-xs underline"
            >
              クリア
            </button>
          </div>
        ) : (
          <span className="text-sm text-gray-400">ピンをクリックして選択してください</span>
        )}
      </header>

      <div className="flex-1">
        <MapView onSelectPin={setSelectedPinId} />
      </div>
    </div>
  )
}

export default App
