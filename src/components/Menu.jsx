const menuItems = [
  {
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    price: "₹299",
  },
  {
    name: "Cheese Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
    price: "₹249",
  },
  {
    name: "Creamy Pasta",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500",
    price: "₹279",
  },
  {
    name: "Fresh Salad",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500",
    price: "₹199",
  },
  {
    name: "Cold Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
    price: "₹149",
  },
  {
    name: "Chocolate Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
    price: "₹199",
  },
];

function Menu() {
  return (
    <section id="menu" className="menu">
      <h2>Our Menu</h2>

      <div className="menu-container">
        {menuItems.map((item, index) => (
          <div className="menu-card" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>View Recipe</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;