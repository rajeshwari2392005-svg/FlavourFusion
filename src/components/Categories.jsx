function Categories() {

    const categories = [
        "🍕 Pizza",
        "🍔 Burger",
        "🥘 South Indian",
        "🍛 North Indian",
        "🍜 Chinese",
        "🍝 Italian",
        "🥗 Healthy",
        "🍰 Desserts",
        "🥤 Drinks"
    ];

    return (
        <section id="categories" className="categories">
            <h2>Our Categories</h2>

            <div className="category-container">

                {categories.map((item, index) => (
                    <div className="category-card" key={index}>
                        {item}
                    </div>
                ))}

            </div>

        </section>
    );
}

export default Categories;