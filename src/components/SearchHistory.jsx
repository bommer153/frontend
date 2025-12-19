function SearchHistory({ 
  searchHistoryData, 
  selectedItems, 
  onToggleSelect, 
  onSelectAll, 
  onDeleteSelected,
  onHistoryClick 
}) {
  const history = searchHistoryData?.history || []
  const allIds = history.map(item => item?.id).filter(Boolean)
  const isAllSelected = selectedItems.length === allIds.length && selectedItems.length > 0

  return (
    <div className="bg-gray-100 p-4 rounded">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-semibold">Search History</h2>
        {selectedItems.length > 0 && (
          <button
            onClick={onDeleteSelected}
            className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
          >
            Delete Selected ({selectedItems.length})
          </button>
        )}
      </div>
      {history.length > 0 && (
        <div className="mb-2">
          <label className="flex items-center text-sm text-gray-700">
            <input
              type="checkbox"
              checked={isAllSelected}
              onChange={onSelectAll}
              className="mr-2"
            />
            Select All
          </label>
        </div>
      )}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {history.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No search history</p>
        ) : (
          history.map((item, index) => {
            const ipAddress = item?.ip_address || item?.ip || item
            const itemId = item?.id
            const isSelected = selectedItems.includes(itemId)

            return (
              <div
                key={itemId || index}
                className={`flex items-center gap-2 p-2 bg-white rounded border ${
                  isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                } hover:bg-gray-50`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => onToggleSelect(itemId)}
                  className="mr-2"
                />
                <div className="flex-1">
                  <button
                    onClick={() => onHistoryClick(ipAddress)}
                    className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                  >
                    {ipAddress}
                  </button>
                  {item?.created_at && (
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(item.created_at).toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default SearchHistory

