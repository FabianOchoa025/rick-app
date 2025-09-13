import { useEffect } from 'react'
import { useApi } from '../hooks/useApi'

function Item ({ url }) {
  const [resident, getResident] = useApi()

  useEffect(() => {
    getResident(url)
  }, [url])

  if (!resident) return null

return (
  <div className="flex flex-col items-center mt-5">
    <div className="w-[220px] h-[220px] relative flex items-center justify-center rounded-full overflow-hidden -mb-16">
      <img
          className="w-full h-full object-cover rounded-full border-8 border-gray-800 transform transition-transform duration-300 hover:scale-105"
        src={resident.image}
        alt={resident.name}
      />
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex items-center gap-2 bg-gray-800/100 px-3 py-1 rounded-full">
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            resident.status === 'Alive'
              ? 'bg-green-500'
              : resident.status === 'Dead'
              ? 'bg-red-500'
              : 'bg-amber-400'
          }`}
        ></span>
        <span className="text-white text-sm font-semibold">
          {resident.status === 'Alive'
            ? 'Alive'
            : resident.status === 'Dead'
            ? 'Dead'
            : 'Unknown'}
        </span>
      </div>
    </div>

    <div className="bg-black/25 text-white rounded-2xl overflow-hidden shadow-lg w-[380px] p-8 flex flex-col items-center mt-11">
      <h2 className="text-2xl font-bold text-center">
        {resident.name}
      </h2>
      
      <span className="block w-[100%] h-[1px] bg-gray-500 mt-2 mb-4"></span>

      <ul className="text-base md:text-lg space-y-2 w-full">
        <li>
          <span className="text-gray-500">Species:</span> {resident.species}
        </li>
        <li>
          <span className="text-gray-500">Origin:</span> {resident.origin.name}
        </li>
        <li>
          <span className="text-gray-500">Gender:</span> {resident.gender}
        </li>
        <li>
          <span className="text-gray-500">Episodes where appear:</span>{' '}
          {resident.episode.length}{' '}
          {resident.episode.length === 1 ? 'episode' : 'episodes'}
        </li>
      </ul>
    </div>

  </div>
)
}
export default Item