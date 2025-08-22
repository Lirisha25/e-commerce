import React, { useContext } from 'react';
import './CartItems.css';
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from '../Assets/cart_cross_icon.png';

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);

  return (
    <div className='cartitems'>
      {/* Header row for the table */}
      <div className="cartitems-format-main">
        <p>Products</p>
        <p>Title</p>
        <p>Price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <hr />

      {/* Mapping through all products to display items in cart */}
      {all_product.map((product) => {
        const quantity = cartItems[product.id];
        if (quantity > 0) {
          return (
            <div className="cartitems-format" key={product.id}>
              <img
                src={product.image}
                alt={product.name}
                className='carticon-product-icon'
              />
              <p>{product.name}</p>
              <p>${product.new_price}</p>
              <button className='cartitems-quantity'>{quantity}</button>
              <p>${(product.new_price * quantity).toFixed(2)}</p>
              <img
                src={remove_icon}
                alt="Remove"
                onClick={() => removeFromCart(product.id)}
                className="cartitems-remove-icon"
              />
            </div>
          );
        }
        return null; // If the quantity is 0, don't render anything for this product
      })}

      {/* Cart totals section */}
      <div className="cartitems-down">
        <div className="cartitems-total">
          <h1>Cart Totals</h1>
          <div>
            <div className="cartitems-total-items">
              <p>Subtotal</p>
              <p>${getTotalCartAmount().toFixed(2)}</p> {/* Displaying total amount calculated from context */}
            </div>
            <hr />
            <div className="cartitems-total-items">
              <p>Shipping Fee</p>
              <p>Free</p> {/* Hardcoded shipping fee, change as needed */}
            </div>
            <hr />
            <div className="cartitems-total-items">
              <h3>Total</h3>
              <h3>${getTotalCartAmount().toFixed(2)}</h3> {/* Final cart total */}
            </div>
          </div>
          <button>Proceed To Checkout</button>
        </div>

        {/* Promo code input */}
        <div className="cartitems-promocode">
          <p>If you have a promo code, enter it here:</p>
          <div className="cartitems-promo-box">
            <input type="text" placeholder='Promo Code' />
            <button>Submit</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItems;
