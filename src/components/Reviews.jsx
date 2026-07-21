function Reviews() {
  const reviews = [
    {
      name: "Rahul",
      review: "Amazing food and excellent service. Highly recommended!",
    },
    {
      name: "Priya",
      review: "The pizza was delicious and the delivery was very fast.",
    },
    {
      name: "Arun",
      review: "Beautiful ambience and friendly staff. Will visit again!",
    },
  ];

  return (
    <section className="reviews">
      <h2>What Our Customers Say</h2>

      <div className="review-container">
        {reviews.map((item, index) => (
          <div className="review-card" key={index}>
            <h3>{item.name}</h3>
            <p className="stars">⭐⭐⭐⭐⭐</p>
            <p>{item.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;