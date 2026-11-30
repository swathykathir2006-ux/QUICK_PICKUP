import { ClipboardList, Home, ShoppingBag, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { itemCount } = useCart();
  return (
    <header className="topbar">
      <div className="topbar-main">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link to="/"><Home size={15} /> Discover</Link>
          <Link to="/orders"><ClipboardList size={15} /> Orders</Link>
          <Link to="/profile"><UserRound size={15} /> Account</Link>
        </nav>
        <div className="topbar-actions">
          <Link className="header-cart" to="/cart">
            <ShoppingBag size={17} /><span>Cart</span>
            {itemCount > 0 && <span className="header-cart-count">{itemCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
