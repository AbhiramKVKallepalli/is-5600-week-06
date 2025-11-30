// src/App.jsx
import React from 'react';
import { Route, Routes } from 'react-router-dom';

// Component Imports
import Header from './components/Header';
import CardList from './components/CardList';
import SingleView from './components/SingleView';

// Data Import
import productData from './data/full-products';

function App() {
  return (
    <div className="App">
      <Header />
      
      <Routes>
        {/* Route for the main list view */}
        <Route path="/" element={<CardList data={productData} />} />
        
        {/* Route for the single product view */}
        <Route path="/product/:id" element={<SingleView data={productData} />} />
      </Routes>
    </div>
  );
}

export default App;