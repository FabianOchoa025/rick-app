import { useEffect, useState } from 'react';
import { useApi } from './hooks/useApi';
import { baseUrl, randomId } from './lib/utils';
import Card from './components/Card';
import List from './components/List';
import Search from './components/Search';

function App () {
  const [location, getLocation] = useApi();
  const [initialLoading, setInitialLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);

  useEffect(() => {
    async function load() {
      setInitialLoading(true);
      await getLocation(`${baseUrl}/${randomId}`);
      setInitialLoading(false);
    }
    load();
  }, []);

  if (initialLoading) {
    return (
      <div className="w-screen h-screen flex flex-col items-center justify-center bg-gray-900/100">
        <div className="w-20 h-20 border-4 border-gray-700 border-t-green-500 rounded-full animate-spin"></div>
        <div className="mt-4 text-green-400 text-xl font-bold animate-pulse">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* <div className="min-h-[20dvh] md:min-h-[50dvh] bg-black/50 bg-[url('/bg.jpg')] bg-cover bg-top bg-no-repeat" /> */}

      <Search
        onSearch={async (locationId) => {
          setSearchLoading(true);
          await getLocation(`${baseUrl}/${locationId}`);
          setSearchLoading(false);
        }}
      />

      {searchLoading && (
        <div className="w-full flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-gray-700 border-t-green-500 rounded-full animate-spin"></div>
          <div className="mt-4 text-green-400 text-lg font-bold animate-pulse">
            Loading...
          </div>
        </div>
      )}

      {!searchLoading && location && (
        <>
          <Card location={location} />
          <List residents={location?.residents} />
        </>
      )}
    </div>
  );
}

export default App;