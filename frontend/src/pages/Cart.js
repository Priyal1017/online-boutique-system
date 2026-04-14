import React from "react";

function Cart({ cart, setCart }) {

const removeItem = (index) => {
  const newCart = cart.filter((_, i) => i !== index);
  setCart(newCart);
};

const total = cart.reduce((sum, item) => sum + item.price, 0);

return (

<div style={{padding:"20px"}}>

<h2>🛒 Your Cart</h2>

{cart.length === 0 ? (
  <p>No items in cart</p>
) : (
  <>
    {cart.map((item, index) => (
      <div key={index} style={{margin:"10px",borderBottom:"1px solid #ccc"}}>

        <h4>{item.name}</h4>
        <p>₹{item.price}</p>

        <button onClick={() => removeItem(index)}>Remove</button>

      </div>
    ))}

    <h3>Total: ₹{total}</h3>
  </>
)}

</div>

);

}

export default Cart;