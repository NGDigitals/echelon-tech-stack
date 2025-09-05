import React, { createContext, useCallback, useContext, useState } from 'react';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  
  const fetchItems = useCallback(async (search, page, limit, signal) => { // Pass the signal to fetchItems
    try{
      // await new Promise(resolve => setTimeout(resolve, 10000)); // delay 3s for simulation
      // const res = await fetch('http://localhost:5000/api/items?limit=500'); // Intentional bug: backend ignores limit
      // Pass the signal to fetch
      const res = await fetch(`http://localhost:5000/api/items?q=${search}&page=${page}&limit=${limit}`, { signal });
      const json = await res.json();
      setItems(json.items);
      setTotalItems(json.totalItems);
      setTotalPages(json.totalPages);
    } catch (err) {
      if (err.name === 'AbortError') {// Handle fetch abort (cancellation) with just return
        return;
      }
      throw err;  // throw other errors
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, totalItems, totalPages, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);