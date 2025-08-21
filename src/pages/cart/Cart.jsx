import React, { useContext } from "react";
import "./cart.css";
import { StoreContext } from "../../component/ContextApi/Context-api";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { food_list, removeCartitem, cartitem ,getTotalCartAmount} = useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-item-title">
          <p>Item</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
          if (cartitem[item._id] > 0) {
            return (
              <div>
                <div className="cart-item-title cart-items-item">
                  <img className="cart-img" src={item.image} alt="" />
                  <p>{item.name}</p>
                  <p>${item.price}</p>
                  <p> {cartitem[item._id]}</p>
                  <p>${item.price * cartitem[item._id]}</p>
                  <p onClick={() => removeCartitem(item._id)} className="x">
                    x
                  </p>
                </div>
                <hr className="hhr" />
              </div>
            );
          }
        })}
      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>SubTotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr className="hr" />
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${2}</p>
            </div>
            <hr  className="hr"/>
            <div className="cart-total-details">
              <b>Total</b>
              <b>${getTotalCartAmount()+2}</b>
            </div>
          </div>
          <button  onClick={() => navigate('/order')} className="procced">Procced To CheckOut</button>
        </div>
        <div className="cart-promocode">
          <div>
            <p className="pp">If you have a Promocode ,enter it here</p>
            <div className="cart-promo-input">
               <input type="text" placeholder="Promo Code" />
               <button className="promo-btn">Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
