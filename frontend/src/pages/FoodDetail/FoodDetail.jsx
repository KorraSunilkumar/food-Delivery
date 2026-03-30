import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import './FoodDetail.css';
import { StoreContext } from '../../context/StoreContext';
import { assets } from '../../assets/assets';

const FoodDetail = () => {
  const { id } = useParams();
  const { food_list, addToCart } = useContext(StoreContext);
  const item = food_list.find(food => food._id === id);


  return (
    <div className="food-detail">
      <div className="food-detail-container">
        <div className="food-detail-image">
          <img src={item.image} alt={item.name} />
        </div>
        <div className="food-detail-info">
          <h2>{item.name}</h2>
          <p className="description">{item.description}</p>
          <div className="price-add">
            <h3>${item.price.toFixed(2)}</h3>
            <button onClick={() => addToCart(item._id)} className="add-button">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodDetail;
