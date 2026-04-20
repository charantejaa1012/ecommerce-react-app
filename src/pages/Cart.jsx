import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  return (
    <div className="container">
      <h2>Cart</h2>

      {/* EMPTY STATE */}
      {cart.length === 0 && <p>No items in cart</p>}

      {/* CART ITEMS */}
      {cart.map((item) => (
        <div key={item.id} className="cart-item">
          <div>
            <h4>{item.title}</h4>
            <p>₹ {item.price}</p>
          </div>

          <div>
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(item.id, Number(e.target.value))
              }
            />

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* TOTAL */}
      {cart.length > 0 && (
        <>
          <h3 className="total">
            Total: ₹ {totalPrice.toFixed(2)}
          </h3>

          <Link to="/checkout">
            <button style={{ marginTop: "15px" }}>
              Go to Checkout
            </button>
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;