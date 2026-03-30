import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import { assets } from '../../assets/assets';
import './Cart.css';

const Cart = () => {
  const { food_list, cartItems, addToCart, removeFromCart, getTotalCartAmount } = useContext(StoreContext);

  const cartItemList = Object.keys(cartItems).map((id) => {
    const item = food_list.find((food) => food._id === id);
    if (!item) return null;
    const qty = cartItems[id];
    const subtotal = item.price * qty;
    return { ...item, qty, subtotal };
  }).filter(Boolean);

  if (cartItemList.length === 0) {
    return (
      <div className="cart-empty">
        <img src={assets.basket_icon} alt="Empty Cart" className="empty-cart-icon" />
        <h2>Your cart is empty</h2>
        <p>Add some delicious items to get started!</p>
        <a href="/" className="home-link">Continue Shopping</a>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="cart-header">
        <h1>Your orders</h1>
        <p>{cartItemList.length} items</p>
      </div>
      <table className="cart-table">
        <thead>
          <tr>
            <th>SI.NO</th>
            <th>Items</th>
            <th>Title</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Total</th>
            <th>Remove</th>
          </tr>
        </thead>
        <tbody>
          {cartItemList.map((item, index) => (
            <tr key={item._id}>
              <td className="si-no">{index + 1}</td>
              <td className="item-image">
                <img src={item.image} alt={item.name} />
              </td>
              <td className="title">{item.name}</td>
              <td className="price">${item.price.toFixed(2)}</td>
              <td className="quantity">
                <button onClick={() => removeFromCart(item._id)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => addToCart(item._id)}>+</button>
              </td>
              <td className="total">${item.subtotal.toFixed(2)}</td>
              <td className="remove">
                <img 
                  src={assets.cross_icon} 
                  alt="Remove item" 
                  onClick={() => removeFromCart(item._id)}
                  className="remove-icon"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cart-total">
        <h2>Total: ${getTotalCartAmount().toFixed(2)}</h2>
        <button className="checkout-btn">Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
