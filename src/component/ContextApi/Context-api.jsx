import { createContext, useEffect, useState } from "react";
import { food_list } from "../../assets/Assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartitem, setcartitem] = useState({});
  const addtoCart = (itemId) => {
    if (!cartitem[itemId]) {
      setcartitem((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setcartitem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };
  const removeCartitem = (itemId) => {
    setcartitem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };
  // useEffect(()=>{
  //  console.log(cartitem)
  // },[cartitem])
  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartitem) {
      if (cartitem[item] > 0) {
        let itemInfo = food_list.find((product) => product._id === item);
        totalAmount += itemInfo.price * cartitem[item];
      }
    }
    return totalAmount;
  };

  const contextValue = {
    cartitem,
    addtoCart,
    removeCartitem,
    setcartitem,
    food_list,
    getTotalCartAmount,
  };
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
export default StoreContextProvider;
