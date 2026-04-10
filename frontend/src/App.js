import React, { useState } from "react";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import Support from "./pages/Support";
import Cart from "./pages/Cart";

function App(){

const [cart, setCart] = useState([]);

return(

<Router>

<Navbar cartCount={cart.length}/>

<Routes>

<Route path="/" element={<Home cart={cart} setCart={setCart}/>}/>
<Route path="/login" element={<Login/>}/>
<Route path="/register" element={<Register/>}/>
<Route path="/admin" element={<AdminDashboard/>}/>
<Route path="/support" element={<Support/>}/>
<Route path="/cart" element={<Cart cart={cart} setCart={setCart}/>}/>

</Routes>

<Footer/>

</Router>

);

}

export default App;