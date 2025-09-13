import { useEffect, useRef, useState } from 'react'
import { useApi } from '../hooks/useApi'
import { baseUrl } from '../lib/utils'

function Search({ onSearch }) {
  const [locations, getLocations] = useApi([])
  const [errors, setErrors] = useState('')
  const [filteredLocations, setFilteredLocations] = useState([])
  const [showDropdown, setShowDropdown] = useState(false)
  const inputRef = useRef(null)
  const dropdownRef = useRef(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      await getLocations(`${baseUrl}/${Array.from({ length: 126 }, (_, i) => i + 1)}`)
      setLoading(false)
    }
    fetchData()
  }, [])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        inputRef.current &&
        !inputRef.current.contains(event.target) &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  const handleInputChange = () => {
    const value = inputRef.current.value.toLowerCase()
    if (!value) {
      setFilteredLocations([])
      setShowDropdown(false)
      return
    }
    const filtered = locations.filter(
      loc => `${loc.id} - ${loc.name}`.toLowerCase().includes(value)
    )
    setFilteredLocations(filtered)
    setShowDropdown(true)
  }

  const handleSelect = (loc) => {
    inputRef.current.value = `${loc.id} - ${loc.name}`
    setShowDropdown(false)
    setFilteredLocations([])
  }

  const handleSearch = () => {
    const value = inputRef.current.value.trim()
    setErrors('')
    if (!value) {
      setErrors('Please enter a location name')
      return
    }

    const numValue = Number(value.split(' ')[0])
    if (Number.isNaN(numValue) || numValue < 1 || numValue > 126) {
      setErrors('Invalid selection')
      return
    }

    onSearch(numValue)

    setTimeout(() => {
      inputRef.current.value = ''
    }, 300)
  }

  const toggleDropdown = (e) => {
    e.stopPropagation()
    if (!showDropdown) setFilteredLocations(locations)
    setShowDropdown(!showDropdown)
  }

  return (
    <div className={`p-8 relative transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
      {loading && (
        <div className="absolute inset-0 flex justify-center items-center bg-white z-10">
          <p className="text-gray-700 text-lg animate-pulse">Loading locations...</p>
        </div>
      )}

      <div className="flex justify-center relative">
        <div className="relative w-88">
      <input
        type="text"
        ref={inputRef}
        onChange={handleInputChange}
        className="bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-lg w-full py-2.5 px-3 pr-10 focus:outline-none focus:ring-2 focus:ring-green-800 focus:border-green-800 transition-colors duration-200"
        placeholder="Search for a location"
        autoComplete="off"
      />
          <button
            type="button"
            onClick={toggleDropdown}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 flex items-center justify-center w-8 h-8 cursor-pointer bg-transparent"
          >
            <span
              className={`w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-white transition-transform ${
                showDropdown ? 'rotate-180' : 'rotate-0'
              }`}
            ></span>
          </button>

          {showDropdown && filteredLocations.length > 0 && (
            <ul
              ref={dropdownRef}
              className="absolute top-full mt-1 max-h-60 w-full bg-gray-800 border border-gray-600 rounded shadow-lg overflow-y-auto z-50 text-white"
            >
              {filteredLocations.map(loc => (
                <li
                  key={loc.id}
                  onClick={() => handleSelect(loc)}
                  className="px-4 py-2 cursor-pointer hover:bg-green-800 hover:text-white transition-colors"
                >
                  {loc.id} - {loc.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type='button'
          onClick={handleSearch}
          className="ml-2 bg-green-700 text-white/90 font-semibold py-1 px-4 rounded shadow hover:bg-green-800 hover:scale-105 transition-transform duration-200 focus:outline-none"
        >
          Search
        </button>
      </div>

      {errors && <p className="text-sm text-center text-red-300 mt-2">{errors}</p>}
    </div>
  )
}

export default Search
