import meals from "../assets/meals.jpg";
function Popular() {

  const foods = [
    {
      name: "Chicken Biryani",
      image: "https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg"
    },
    {
      name: "South Indian Meals",
      image: meals
    },
    {
      name: "Butter Chicken",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400"
    },
    {
      name: "Fried Rice",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400"
    },
    {
      name: "Masala Dosa",
      image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg"
    },
    {
      name: "Chocolate Cake",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400"
    }
  ];

  return (
    <section className="popular">

      <h2>Popular Dishes</h2>

      <div className="food-container">

        {foods.map((food, index) => (
          <div className="food-card" key={index}>

            <img src={food.image} alt={food.name} />

            <h3>{food.name}</h3>

            <button>Order Now</button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Popular;