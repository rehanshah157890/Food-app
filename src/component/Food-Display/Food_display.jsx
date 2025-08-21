


import React, { useContext } from 'react';
import './food-display.css';
import { StoreContext } from '../ContextApi/Context-api';
import Food_item from '../Food_item/Food_item';

const Food_display = ({ Category }) => {
  const { food_list } = useContext(StoreContext);

  // Normalize the category filter
  const normalizedCategory = (Category || 'all').toLowerCase().trim();

  // Filter the food list based on category, case-insensitive
  const filteredFoodList = Array.isArray(food_list)
    ? food_list.filter(item => {
        if (!item || !item.category) return false;
        return normalizedCategory === 'all' || item.category.toLowerCase().trim() === normalizedCategory;
      })
    : [];

  return (
    <div className='food-display' id='food-display'>
      <h2>Top Dishes Near You</h2>
      <div className="food-display-list">
        {filteredFoodList.length > 0 ? (
          filteredFoodList.map((item, index) => (
            <Food_item
              key={item._id || index}
              id={item._id}
              name={item.name}
              price={item.price}
              description={item.description}
              image={item.image}
            />
          ))
        ) : (
          <p>No dishes found for this category.</p>
        )}
      </div>
    </div>
  );
};

export default Food_display;
