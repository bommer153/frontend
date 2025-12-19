import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

function IPMap({ coordinates }) {
  if (!coordinates) {
    return (
      <div className="bg-gray-200 rounded h-64 flex items-center justify-center">
        <p className="text-gray-500 text-sm">Location not available</p>
      </div>
    )
  }

  const [lat, lng] = coordinates.split(',').map(coord => parseFloat(coord.trim()))
  
  if (isNaN(lat) || isNaN(lng)) {
    return (
      <div className="bg-gray-200 rounded h-64 flex items-center justify-center">
        <p className="text-gray-500 text-sm">Invalid coordinates</p>
      </div>
    )
  }

  return (
    <div className="w-full h-64 rounded overflow-hidden border border-gray-300">
      <MapContainer
        center={[lat, lng]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lng]}>
          <Popup>
            <div className="text-sm">IP Location</div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

export default IPMap

