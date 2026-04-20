import { useCart } from "../context/CartContext";

function Checkout() {
  const { totalPrice } = useCart();

  const tax = totalPrice * 0.1;
  const total = totalPrice + tax;

  return (
    <div className="container">
      <h2>Checkout</h2>

      <p>Subtotal: ₹ {totalPrice.toFixed(2)}</p>
      <p>Tax (10%): ₹ {tax.toFixed(2)}</p>

      <h3>Total: ₹ {total.toFixed(2)}</h3>
    </div>
  );
}

export default Checkout;