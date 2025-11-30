// src/components/CardList.jsx
import React, { useState, useEffect } from "react";
import Card from "./Card";
import Button from "./Button";
import Search from "./Search";

const CardList = ({ data }) => {
  const limit = 10;

  // State to hold the current full dataset (initialized with full data, modified by search)
  const [currentData, setCurrentData] = useState(data);
  
  // State for pagination offset
  const [offset, setOffset] = useState(0);
  
  // State for the specific products currently visible
  const [products, setProducts] = useState(data.slice(0, limit));

  // useEffect: Updates the visible product slice whenever offset or currentData changes
  useEffect(() => {
    setProducts(currentData.slice(offset, offset + limit));
  }, [offset, limit, currentData]);

  // Handler: Refactored pagination logic (handles both Next and Previous)
  const handlePagination = (change) => {
    const newOffset = offset + change;
    // Ensure we don't go out of bounds (though buttons should be disabled)
    if (newOffset >= 0 && newOffset < currentData.length) {
      setOffset(newOffset);
    }
  };

  // Handler: Filter products by tags
  const filterTags = (searchTerm) => {
    if (!searchTerm) {
      // If search is empty, reset to original data
      setCurrentData(data);
    } else {
      // Filter data where tags include the search term
      const filtered = data.filter((product) => {
        // Safe check for tags existence and case-insensitive matching
        return product.tags && product.tags.some(tag => 
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
      setCurrentData(filtered);
    }
    // Always reset offset to 0 when filtering so we start at the beginning of results
    setOffset(0);
  };

  return (
    <div className="cf pa2">
      
      {/* Search Component */}
      <div className="mt2 mb2">
        <Search handleSearch={filterTags} />
      </div>

      {/* Product Cards Grid */}
      <div className="mt2 mb2 cf">
        {products.map((product) => (
          <Card key={product.id} {...product} />
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="flex items-center justify-center pa4">
        <Button 
          text="Previous" 
          handleClick={() => handlePagination(-limit)} 
          disabled={offset === 0} // Disable if at the start
        />
        <Button 
          text="Next" 
          handleClick={() => handlePagination(limit)}
          disabled={offset + limit >= currentData.length} // Disable if at the end
        />
      </div>
    </div>
  );
};

export default CardList;