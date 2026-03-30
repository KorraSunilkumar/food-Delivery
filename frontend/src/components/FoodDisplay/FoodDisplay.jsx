import React, { useContext } from 'react'
import './FoodDisplay.css'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'

const FoodDisplay = ({category}) => {

    const {food_list, searchQuery} = useContext(StoreContext)
  const filteredFoods = food_list.filter(item => 
    (category === "All" || category === item.category) && 
    (!searchQuery || item.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className='food-display' id='food-display'>
        <h2>Top dishes near you</h2>
        <div className="food-display-list">
            {filteredFoods.length > 0 ? (
              filteredFoods.map((item, index) => (
                <FoodItem 
                  key={index} 
                  id={item._id} 
                  name={item.name} 
                  description={item.description} 
                  price={item.price} 
                  image={item.image}
                />
              ))
            ) : (
              <p style={{textAlign: 'center', color: '#888', fontSize: '18px', padding: '40px'}}>
                No foods available for this search.
              </p>
            )}
        </div>
    </div>
  )
}

export default FoodDisplay

