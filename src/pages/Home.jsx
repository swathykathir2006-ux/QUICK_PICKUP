import { ArrowRight, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import BottomNavigation from "../components/BottomNavigation.jsx";
import FoodCard from "../components/FoodCard.jsx";
import LocationSelector from "../components/LocationSelector.jsx";
import RestaurantCard from "../components/RestaurantCard.jsx";
import { menuItems } from "../data/menu.js";
import { demoPickupCoordinates, restaurants } from "../data/restaurants.js";
import { distanceInKm } from "../utils/distance.js";

const categories = [
  { label: "Biryani", icon: "🍛" },
  { label: "Tiffin", icon: "🥞" },
  { label: "Meals", icon: "🍱" },
  { label: "Snacks", icon: "☕" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [distanceLimit, setDistanceLimit] = useState(10);
  const query = search.trim().toLowerCase();
  const visibleDishes = useMemo(
    () =>
      menuItems.filter((item) => {
        const matchesCategory = category === "All" || item.category === category;
        const matchesQuery =
          !query ||
          `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
      }),
    [category, query],
  );
  const visibleRestaurants = useMemo(
    () =>
      restaurants
        .map((restaurant) => ({
          ...restaurant,
          distanceKm: distanceInKm(demoPickupCoordinates, restaurant.coordinates),
        }))
        .filter((restaurant) => {
          const matchesDistance = restaurant.distanceKm <= distanceLimit;
          const matchesQuery =
            !query ||
            `${restaurant.name} ${restaurant.cuisine}`.toLowerCase().includes(query) ||
            menuItems.some(
              (item) =>
                item.restaurantId === restaurant.id &&
                `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(query),
            );
          return matchesDistance && matchesQuery;
        })
        .sort((first, second) => first.distanceKm - second.distanceKm),
    [distanceLimit, query],
  );

  return (
    <>
      <main className="page-shell home-page">
        <section className="home-intro">
          <span className="section-kicker">A better kind of takeaway</span>
          <h1>Good food, <em>ready when you are.</em></h1>
          <p>Order ahead from the neighbourhood spots you love.</p>
        </section>

        <section className="hero-banner">
          <div className="hero-copy">
            <span className="hero-eyebrow"><ZapIcon /> 🍋 ORDER AHEAD, PICK UP FRESH</span>
            <h2>Make room for<br />a proper lunch.</h2>
            <p>Your favourites, freshly made and ready right on time.</p>
            <Link to="/restaurant/royal-biryani" className="hero-link">Explore the menu <ArrowRight size={15} /></Link>
          </div>
          <img
            className="hero-food-image"
            src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1000&q=85"
            alt="A freshly prepared biryani served with herbs"
          />
        </section>

        <section className="discovery-tools" aria-label="Find food for pickup">
          <LocationSelector />
          <label className="search-field">
            <Search size={19} aria-hidden="true" />
            <input
              aria-label="Search food and restaurants"
              placeholder="Search dishes, restaurants or cuisines"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </section>

        <div className="category-row" aria-label="Food categories">
          {categories.map((item) => (
            <button
              key={item.label}
              className={`category-chip${category === item.label ? " selected" : ""}`}
              aria-pressed={category === item.label}
              onClick={() => setCategory(category === item.label ? "All" : item.label)}
            >
              <span>{item.icon}</span>{item.label}
            </button>
          ))}
        </div>

        <section className="section-block">
          <div className="section-heading">
            <div><span className="section-kicker">The neighbourhood favourites</span><h2>Worth the trip</h2></div>
            <button className="see-all" onClick={() => setCategory("All")}>See All <ArrowRight size={13} /></button>
          </div>
          {visibleDishes.length ? (
            <div className="food-grid">
              {visibleDishes.map((item) => <FoodCard key={item.id} item={item} />)}
            </div>
          ) : <p className="empty-search"><Search size={16} /> No dishes match your search.</p>}
        </section>

        <section className="section-block restaurants-block">
          <div className="section-heading">
            <div><span className="section-kicker">Made nearby, picked up by you</span><h2>Local favourites</h2></div>
          </div>
          <div className="distance-filter-row" role="group" aria-label="Filter restaurants by distance">
            <span>Within</span>
            {[2, 5, 10].map((distance) => (
              <button
                key={distance}
                type="button"
                className={`distance-filter${distanceLimit === distance ? " selected" : ""}`}
                aria-pressed={distanceLimit === distance}
                onClick={() => setDistanceLimit(distance)}
              >
                {distance} km
              </button>
            ))}
          </div>
          <p className="demo-data-note">
            Sample restaurants and menus. Distances use sample coordinates near Indiranagar, not live GPS. Ratings and review counts are demo values, not verified reviews.
          </p>
          <div className="restaurant-list">
            {visibleRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
            {!visibleRestaurants.length && <p className="empty-search">No restaurants match your search.</p>}
          </div>
        </section>
      </main>
      <BottomNavigation />
    </>
  );
}

function ZapIcon() {
  return <Sparkles size={12} fill="currentColor" />;
}
