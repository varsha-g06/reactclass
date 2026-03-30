import { useContext } from "react";
import { ProductContext } from "./ProductContext";
import "./Cart.css";

function Cart() {
  const { cart, increaseQty, decreaseQty, removeItem } =
    useContext(ProductContext);

  // 💰 Total
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  if (cart.length === 0) {
    return <h2 className="empty">Your cart is empty</h2>;
  }

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      <div className="cart-items">
        {cart.map((item) => (
          <div className="cart-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="cart-info">
              <h3>{item.name}</h3>
              <p>₹ {item.price}</p>

              {/* Quantity Controls */}
              <div className="qty-controls">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.qty}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>
            </div>

            {/* Remove */}
            <button
              className="remove-btn"
              onClick={() => removeItem(item.id)}
            >
              Remove
            </button>

          </div>
        ))}
      </div>

      {/* Total */}
      <div className="cart-total">
        <h3>Total: ₹ {total}</h3>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
}

export default Cart;