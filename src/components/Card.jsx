function Card({ location }) {
  return (
    <div className="w-full flex justify-center px-4">
      <div className="max-w-2xl w-full 
                      bg-gradient-to-br from-black/50 via-black/30 to-black/20 
                      backdrop-blur-md 
                      rounded-3xl 
                      shadow-2xl 
                      border border-white/20 
                      text-white 
                      p-7
                      hover:scale-105 hover:shadow-3xl 
                      transition-transform duration-300 ease-out">
        
        <h1 className="text-3xl md:text-3xl font-extrabold text-green-400 text-center mb-6">
          {location.name}
        </h1>
        
        <ul className="flex flex-col md:flex-row justify-between gap-6 md:gap-4">
          
          <li className="flex-1 text-center md:text-base min-w-[100px]">
            <span className="block text-1xl text-white/50 mb-1">Type:</span>
            <span className="text-1xl font-semibold">{location.type}</span>
          </li>
          
          <li className="flex-1 text-center md:text-base min-w-[150px]">
            <span className="block text-1xl text-white/50 mb-1">Dimension:</span>
            <span className="text-1xl font-semibold">{location.dimension || 'Empty'}</span>
          </li>
          
          <li className="flex-1 text-center md:text-base min-w-[100px]">
            <span className="block text-1xl text-white/50 mb-1">Residents:</span>
            <span className="text-1xl font-semibold">
              {location.residents.length} {location.residents.length === 1 ? 'Resident' : 'Residents'}
            </span>
          </li>
          
        </ul>
      </div>
    </div>
  )
}

export default Card