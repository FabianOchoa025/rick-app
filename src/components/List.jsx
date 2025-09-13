import { useState } from 'react';
import Item from './Item';

function List({ residents }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [fade, setFade] = useState(false);
  const itemsPerPage = 12;

  if (!residents || residents.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[150px]">
        <p className='text-2xl text-white font-semibold text-center'>No residents found</p>
      </div>
    )
  }

  const totalPages = Math.ceil(residents.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentResidents = residents.slice(startIndex, startIndex + itemsPerPage);

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setFade(true);
      setTimeout(() => {
        setCurrentPage(page);
        setFade(false);
      }, 200);
    }
  };

  const Pagination = () => (
    <div className='flex justify-center space-x-2'>
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className='px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 hover:text-black hover:bg-green-500 transition-transform duration-300 hover:scale-105 cursor-pointer'
      >
        Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i + 1}
          onClick={() => goToPage(i + 1)}
          className={`px-3 py-1 rounded cursor-pointer hover:text-black hover:bg-green-500 transition-transform duration-300 hover:scale-105 ${
            currentPage === i + 1 ? 'bg-green-500 text-black' : 'bg-gray-700 text-white'
          }`}
        >
          {i + 1}
        </button>
      ))}

      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className='px-3 py-1 bg-gray-800 text-white rounded disabled:opacity-50 cursor-pointer hover:text-black hover:bg-green-500 transition-transform duration-300 hover:scale-105'
      >
        Next
      </button>
    </div>
  );

  return (
    <div className='max-w-5xl min-w-80 mx-auto px-4 py-8'>

      {totalPages > 1 && <Pagination />}

      <div className={`mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-60 gap-y-6 transition-opacity duration-300 ${fade ? 'opacity-0' : 'opacity-100'}`}>
        {currentResidents.map((resident, index) => (
          <Item key={resident + index} url={resident} />
        ))}
      </div>

      {totalPages > 1 && <div className="mt-6"><Pagination /></div>}
    </div>
  );
}

export default List;
