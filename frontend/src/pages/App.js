import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Items from './Items';
import ItemDetail from './ItemDetail';
import { DataProvider } from '../state/DataContext';

import './style/app.css';

function App() {
  return (
    <DataProvider>
      <nav style={{padding: '16px 0 16px 0', borderBottom: '1px solid #ddd'}}>
        <Link to="/" className='title-link'>Items</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Items />} />
        <Route path="/items/:id" element={<ItemDetail />} />
      </Routes>
    </DataProvider>
  );
}

export default App;