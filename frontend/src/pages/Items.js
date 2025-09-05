import React, { useEffect, useState, useRef } from 'react';
import { useData } from '../state/DataContext';
import { Link } from 'react-router-dom';
import { FixedSizeList as List } from 'react-window';

import './style/items.css';

const LIMIT = 3;  // Max. number of items per page

function Items() {
  // Create abort controller to cancel fetch on unmount
  const controller = new AbortController();

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const { items, totalPages, fetchItems } = useData();

  useEffect(() => {
    let active = true;
    let timerHandler = null;

    // Intentional bug: setState called after component unmount if request is slow
    // Pass the abort signal to fetchItems
    if(search.trim() === ''){
      fetchItems(search, currentPage, LIMIT, controller.signal).catch(console.error);
    }else{
      timerHandler = setTimeout(() => { // Use setTimeout to debounce user input
        if(search.trim().length >=3 && search.trim() !== debouncedSearch.trim()){// Check to avoid redundant fetch 
          setDebouncedSearch(search);
          fetchItems(search, currentPage, LIMIT, controller.signal).catch(console.error);
        }
      }, 300);
    }
    
    // Clean‑up to avoid memory leak (candidate should implement)
    return () => {
      if(active === false){
        controller.abort(); // Cancel the fetch request on unmount
      }
      active = false;
      clearTimeout(timerHandler);
    };
  }, [search, currentPage, fetchItems]);

  // Pagination Handlers
  const goToNext = () => {
    setCurrentPage((page) => Math.min(page + 1, totalPages))
  };

  const goToPrev = () => {
    setCurrentPage((page) => Math.max(page - 1, 1))
  };

  
  const ListItem = ({ index, style }) => (
    <div className='list-item' data-testid="list-item">
      <Link to={'/items/' + items[index].id}>{items[index].name}</Link>
    </div>
  );

  if (!items.length) return <p className='loading'>Loading...</p>;

  return (
    <div className="list-wrapper">
      <div>
        <input
          type="text"
          placeholder="Search Items..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>
      <List
        height={400}
        width='100%'
        itemSize={30}
        itemCount={items.length}
      >
        {ListItem}
      </List>
      <div className='pagination'>
        <button className={`pagination-button ${currentPage === 1?'disabled':''}`} onClick={goToPrev} disabled={currentPage === 1}>
          Previous
        </button>

        <button className={`pagination-button ${currentPage === totalPages?'disabled':''}`} onClick={goToNext} disabled={currentPage === totalPages}>
          Next
        </button>
      </div>
      <div className='pagination-text'>
        <p>
          Page {currentPage} of {totalPages}
        </p>
      </div>
    </div>
  );
}

export default Items;