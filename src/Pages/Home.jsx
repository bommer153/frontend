import { useRef } from 'react'
import { useNavigate } from 'react-router'
import useSWR from 'swr'
import { useAuth } from '../Context/AuthContext'
import { useHome } from '../Context/HomeContext'
import { fetcher } from '../utils/fetcher'
import api from '../utils/api'
import IPInformation from '../components/IPInformation'
import SearchHistory from '../components/SearchHistory'

function Home() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { 
    searchIp, 
    validationError, 
    inputValue,
    handleSearchSubmit,
    handleHistoryClick,
    handleClear,
    handleInputChange,
    selectedItems,
    handleToggleSelect,
    handleSelectAll,
    handleDeleteSelected
  } = useHome()
  const ipInputRef = useRef(null)

  const { data: searchHistoryData, mutate: mutateHistory } = useSWR(
    '/ip-search-history',
    (url) => api.get(url).then(res => res.data)
  )

  const { data: currentData, error: currentError, isLoading: currentLoading } = useSWR(
    'https://ipinfo.io/geo', 
    fetcher
  )

  // Fetch full IP data for searched IP (includes location)
  const { data: ipData, error: ipError, isLoading: ipLoading } = useSWR(
    searchIp ? `https://ipinfo.io/${searchIp}/geo` : null,
    fetcher
  )

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const onSelectAll = () => {
    const allIds = searchHistoryData?.history?.map(item => item?.id).filter(Boolean) || []
    handleSelectAll(allIds)
  }

  const onDeleteSelected = () => {
    handleDeleteSelected(() => mutateHistory())
  }

  const onHistoryClick = (ip) => {
    handleHistoryClick(ip)
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-semibold">Home</h1>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
          
          <div className="space-y-4">          
         
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">             
              <div className="bg-gray-100 p-4 rounded">
                <h2 className="font-semibold mb-3">Search IP Address</h2>
                <form onSubmit={handleSearchSubmit} className="space-y-2">
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <input
                        ref={ipInputRef}
                        type="text"
                        placeholder="Enter IP address)"
                        value={inputValue}
                        className={`w-full px-3 py-2 pr-8 border rounded focus:outline-none ${
                          validationError ? 'border-red-500' : 'border-gray-300 focus:border-blue-500'
                        }`}
                        onChange={(e) => handleInputChange(e.target.value)}
                      />
                      {inputValue && (
                        <button
                          type="button"
                          onClick={handleClear}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                          title="Clear"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Search
                    </button>
                  </div>
                  {validationError && (
                    <p className="text-sm text-red-600">{validationError}</p>
                  )}
                </form>
              </div>

              <SearchHistory
                searchHistoryData={searchHistoryData}
                selectedItems={selectedItems}
                onToggleSelect={handleToggleSelect}
                onSelectAll={onSelectAll}
                onDeleteSelected={onDeleteSelected}
                onHistoryClick={onHistoryClick}
              />
            </div>

            {searchIp ? (
              <IPInformation
                ipData={ipData}
                ipLoading={ipLoading}
                ipError={ipError}
                title={`IP Information: ${searchIp}`}
                searchIp={true}
              />
            ) : (
              <IPInformation
                ipData={currentData}
                ipLoading={currentLoading}
                ipError={currentError}
                title="Your Location Information"
                searchIp={false}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

