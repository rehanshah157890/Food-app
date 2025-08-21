import React, { useState } from "react";
import Navbar from "./component/navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import Cart from "./pages/cart/Cart";
import Footer from "./component/Footer/Footer";
import Login from "./component/Login/Login";
import Orderplace from "./pages/PlaceOrder/Orderplace";




const App = () => {

const [showlogin,setShowlogin]=useState(false)

  return (
    <>
    {showlogin?<Login setShowlogin={setShowlogin}/>:<></>}
      <div className="app">
        <Navbar setShowlogin={setShowlogin}/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
       <Route path="/order" element={<Orderplace />} />
          
        </Routes>
      </div>
      
      <Footer/>
    </>
  );
};

export default App;
