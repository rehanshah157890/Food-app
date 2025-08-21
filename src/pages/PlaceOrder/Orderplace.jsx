import React, { useContext } from "react";
import { StoreContext } from "../../component/ContextApi/Context-api";
import "./place.css";

const Orderplace = () => {
  const { getTotalCartAmount } = useContext(StoreContext);
  return (
    <div>
      <form action="" className="place-order">
        <div className="order-left">
          <p className="title">Delivery Details</p>
          <div className="Lmulti-field">
            <input type="text" placeholder="First Name" />
            <input type="text" placeholder="Last Name" />
          </div>
          <input type="text" placeholder=" Email Adress" />
          <input type="text" placeholder="Street" />
          <div className="Lmulti-field">
            <input type="text" placeholder="City" />
            <input type="text" placeholder="State" />
          </div>

          <div className="Lmulti-field">
            <input type="text" placeholder="Zip Code" />
            <input type="text" placeholder="Country" />
          </div>
          <input type="text" placeholder="Phone" />
        </div>
        <div className="order-right">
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
              <hr className="hr" />
              <div className="cart-total-details">
                <b>Total</b>
                <b>${getTotalCartAmount() + 2}</b>
              </div>
            </div>
            <button className="procced">Procced To Payment</button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Orderplace;
