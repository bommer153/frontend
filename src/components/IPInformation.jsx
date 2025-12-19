import IPMap from './IPMap'

function IPInformation({ ipData, ipLoading, ipError, title, searchIp }) {
  return (
    <div className="bg-gray-100 p-4 rounded space-y-4">
      <h2 className="font-semibold mb-2">{title}</h2>
      {ipLoading && (
        <p className="text-sm text-gray-600">Loading...</p>
      )}
      {ipError && (
        <p className="text-sm text-red-600">Error loading IP data: {ipError.message || 'Invalid IP address or API error'}</p>
      )}
      {ipData && (
        <>
          <div className="text-sm text-gray-600 space-y-1">
            <p><span className="font-medium">IP:</span> {ipData.ip}</p>
            {ipData.city && <p><span className="font-medium">City:</span> {ipData.city}</p>}
            {ipData.region && <p><span className="font-medium">Region:</span> {ipData.region}</p>}
            {ipData.country && <p><span className="font-medium">Country:</span> {ipData.country}</p>}
            {ipData.loc && <p><span className="font-medium">Coordinates:</span> {ipData.loc}</p>}
            {ipData.timezone && <p><span className="font-medium">Timezone:</span> {ipData.timezone}</p>}
            {ipData.org && <p><span className="font-medium">Organization:</span> {ipData.org}</p>}
          </div>
          {ipData.loc && (
            <div>
              <h3 className="font-semibold mb-2 text-sm">Location Map</h3>
              <IPMap coordinates={ipData.loc} />
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default IPInformation

