import { createContext, useContext, useState } from 'react'
import api from '../utils/api'

const HomeContext = createContext(null)

export function HomeProvider({ children }) {
 
  // State Management 
  const [searchIp, setSearchIp] = useState('')
  const [validationError, setValidationError] = useState('')
  const [inputValue, setInputValue] = useState('')
  const [selectedItems, setSelectedItems] = useState([])


  // IP Validation
  const validateIP = (ip) => {
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/
    
    if (!ip || ip.trim() === '') {
      return 'IP address is required'
    }
    
    if (!ipv4Regex.test(ip.trim())) {
      return 'Invalid IP address format.'
    }
    
    return null
  }


  // Search History API Functions
  const saveSearchHistory = async (ip) => {
    try {
      await api.post('/ip-search-history', { 
        ip_address: ip.trim(),
        user_id: localStorage.getItem('user_id') 
      })
    } catch (error) {
      console.error('Failed to save search history:', error)     
    }
  }

  const deleteHistory = async (id, onSuccess) => {
    if (!window.confirm('Are you sure you want to delete this search history?')) {
      return
    }
    
    try {
      await api.delete(`/ip-search-history/${id}`)
      if (onSuccess) {
        onSuccess()
      }
    } catch (error) {
      console.error('Failed to delete history:', error)
    }
  }


  // Search Functions
  const handleSearch = async (ip, action = 'search') => {
    const error = validateIP(ip)
    
    if (error) {
      setValidationError(error)
      return false
    }
    
    const trimmedIp = ip.trim()
    setValidationError('')
    setSearchIp(trimmedIp)    
    
    if (action === 'search') {
      await saveSearchHistory(trimmedIp)    
      return true
    }
  }

  const clearSearch = () => {
    setSearchIp('')
    setValidationError('')
  }

  const clearValidationError = () => {
    setValidationError('')
  }


  // Selection Delete Functions
  const toggleSelect = (id) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    )
  }

  const selectAll = (allIds) => {
    setSelectedItems(prev => 
      prev.length === allIds.length ? [] : allIds
    )
  }

  const deleteSelected = async (onSuccess) => {
    if (selectedItems.length === 0) return
    
    if (!window.confirm(`Are you sure you want to delete ${selectedItems.length} selected item(s)?`)) {
      return
    }
    
    try {
      await Promise.all(selectedItems.map(id => api.delete(`/ip-search-history/${id}`)))
      setSelectedItems([])
      if (onSuccess) {
        onSuccess()
      }
    } catch (error) {
      console.error('Failed to delete selected items:', error)
    }
  }

 
  // Event Handlers
  const handleSearchSubmit = async (e) => {
    e.preventDefault()
    const ip = inputValue.trim()
    await handleSearch(ip)
  }

  const handleHistoryClick = async (ip) => {
    setInputValue(ip)
    await handleSearch(ip, 'history')
  }

  const handleClear = () => {
    setInputValue('')
    clearSearch()
  }

  const handleInputChange = (value) => {
    setInputValue(value)
    clearValidationError()
  }

  const handleToggleSelect = (id) => {
    toggleSelect(id)
  }

  const handleSelectAll = (allIds) => {
    selectAll(allIds)
  }

  const handleDeleteSelected = (onSuccess) => {
    deleteSelected(onSuccess)
  }

  return (
    <HomeContext.Provider value={{ 
      searchIp, 
      validationError,
      inputValue,
      handleSearch,
      handleSearchSubmit,
      handleHistoryClick,
      handleClear,
      handleInputChange,
      clearValidationError,
      clearSearch,
      deleteHistory,
      selectedItems,
      handleToggleSelect,
      handleSelectAll,
      handleDeleteSelected
    }}>
      {children}
    </HomeContext.Provider>
  )
}

export function useHome() {
  return useContext(HomeContext) 
}

