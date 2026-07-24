function Hero() {
  return (
    <section id="home" className="hero">

      <div className="hero-content">

        <h1>
          Experience the <br />
          <span>Best Food</span> in Town
        </h1>

        <p>
          Fresh ingredients, delicious meals, and unforgettable dining experiences.
        </p>

        <button>Order Now</button>

      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600"
          alt="Pizza"
        />
      </div>

    </section>
  );
}

export default Hero;