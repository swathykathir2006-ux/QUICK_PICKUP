import { Clock3, Minus, Plus, Star } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

export default function FoodCard({ item }) {
  const { addItem, items, setQuantity } = useCart();
  const quantity = items.find((entry) => entry.id === item.id)?.quantity ?? 0;
  return (
    <article className="food-card">
      <div className="food-image-wrap">
        <img src={item.image} alt={item.name} />
        <span className="image-pill"><Clock3 size={11} /> {item.prepTime}</span>
        <span className="rating-pill"><Star size={11} fill="currentColor" /> {item.rating}</span>
      </div>
      <div className="food-card-content">
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="food-social-proof">
          <span aria-label={`Sample rating ${item.rating}`}><Star size={11} fill="currentColor" /> {item.rating} sample rating</span>
          <span>{item.reviewCount} sample reviews</span>
        </div>
        <div className="food-card-bottom">
          <strong>₹{item.price}</strong>
          {quantity === 0 ? (
            <button className="add-button" onClick={() => addItem(item)} aria-label={`Add ${item.name} to cart`}>
              <Plus size={19} />
            </button>
          ) : (
            <div className="food-quantity-control" aria-label={`Quantity of ${item.name}`}>
              <button onClick={() => setQuantity(item.id, quantity - 1)} aria-label={`Remove one ${item.name}`}>
                <Minus size={14} />
              </button>
              <span aria-live="polite">{quantity}</span>
              <button onClick={() => addItem(item)} aria-label={`Add one ${item.name}`}>
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
