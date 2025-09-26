const menuItems = [
  {
    name: "Grilled Salmon",
    price: "$24",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJy7e7FNp7D3XHt8SSWKZyej_gLn9u60YFFQ&s",
    likes: 120,
    reviews: [
      { user: "Danush", rating: 5, comment: "Perfectly cooked and tasty!" },
      { user: "Arun", rating: 4, comment: "Fresh and delicious, but a bit salty." }
    ]
  },
  {
    name: "Steak Au Poivre",
    price: "$32",
    img: "https://appetizing-cactus-7139e93734.media.strapiapp.com/Filet_Mignon_au_Poivre_2f3c3b8250.jpeg",
    likes: 98,
    reviews: [
      { user: "Meena", rating: 5, comment: "Juicy and flavorful, highly recommend." },
      { user: "Hari", rating: 4, comment: "Good, but the sauce was a little too strong." }
    ]
  },
  {
    name: "Pasta Primavera",
    price: "$18",
    img: "https://thecozycook.com/wp-content/uploads/2024/02/Pasta-Primavera-f.jpg",
    likes: 85,
    reviews: [
      { user: "Pavitra", rating: 5, comment: "Very fresh and delicious!" },
      { user: "Revathi", rating: 4, comment: "Nice portion size, loved the veggies." }
    ]
  },
  {
    name: "Sushi Platter",
    price: "$28",
    img: "https://sushiincorporated.com/wp-content/uploads/2025/02/Screenshot-2025-02-21-163817.jpg",
    likes: 140,
    reviews: [
      { user: "Elakkiya", rating: 5, comment: "Beautiful presentation and fresh taste!" },
      { user: "Vijay", rating: 3, comment: "Okay, some pieces were not as fresh." }
    ]
  },
  {
    name: "Lobster Bisque",
    price: "$22",
    img: "https://cafedelites.com/wp-content/uploads/2020/02/Lobster-Bisque-IMAGE-2.jpg",
    likes: 90,
    reviews: [
      { user: "Meena", rating: 5, comment: "Rich and flavorful soup!" },
      { user: "Hari", rating: 4, comment: "Delicious, but slightly too creamy for me." }
    ]
  },
  {
    name: "Margherita Pizza",
    price: "$15",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX2w-6ljxAJtEImAJ4zBsRnou1CoSAVmgvQw&s",
    likes: 110,
    reviews: [
      { user: "Pavitra", rating: 5, comment: "Classic and tasty!" },
      { user: "Vijay", rating: 4, comment: "Good, but could use more cheese." }
    ]
  },
  {
    name: "Shrimp Tacos",
    price: "$19",
    img: "https://simply-delicious-food.com/wp-content/uploads/2023/06/Grilled-shrimp-tacos3.jpg",
    likes: 95,
    reviews: [
      { user: "Elakkiya", rating: 5, comment: "Perfectly spiced and fresh!" },
      { user: "Danush", rating: 4, comment: "Very good, portion could be bigger." }
    ]
  },
  {
    name: "Chicken Parmesan",
    price: "$20",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfjkFJ4vmWoAgBXCVGC_jFe96j_muPTTDcdQ&s",
    likes: 105,
    reviews: [
      { user: "Meena", rating: 5, comment: "Cheesy and delicious!" },
      { user: "Hari", rating: 4, comment: "Good but a little heavy." }
    ]
  },
  {
    name: "Vegetarian Burger",
    price: "$16",
    img: "https://www.vegrecipesofindia.com/wp-content/uploads/2018/12/veg-burger-recipe-1.jpg",
    likes: 88,
    reviews: [
      { user: "Pavitra", rating: 5, comment: "Healthy and tasty!" },
      { user: "Vijay", rating: 4, comment: "Good flavor, could be juicier." }
    ]
  },
  {
    name: "chillie chicken",
    price: "$17",
    img: "https://pupswithchopsticks.com/wp-content/uploads/chilli-chicken-thumbnail-500x500.jpg",
    likes: 92,
    reviews: [
      { user: "Elakkiya", rating: 5, comment: "Spicy and flavorful!" },
      { user: "Danush", rating: 4, comment: "Loved it, just a bit too spicy." }
    ]
  },
  {
    name: "Butter Chicken",
    price: "$22",
    img: "https://www.spiceroots.com/spiceroots/wp-content/uploads/2008/05/butterchicken-1024x682-1.jpg",
    likes: 130,
    reviews: [
      { user: "Meena", rating: 5, comment: "Creamy and delicious!" },
      { user: "Hari", rating: 4, comment: "Very tasty, perfect with naan." }
    ]
  },
  {
    name: "Paneer Tikka",
    price: "$18",
    img: "https://www.cookwithkushi.com/wp-content/uploads/2023/02/tandoori_paneer_tikka_restaurant_style.jpg",
    likes: 98,
    reviews: [
      { user: "Pavitra", rating: 5, comment: "Perfectly spiced and grilled!" },
      { user: "Vijay", rating: 4, comment: "Very good, loved it!" }
    ]
  },
  {
    name: "Chocolate Lava Cake",
    price: "$12",
    img: "https://www.melskitchencafe.com/wp-content/uploads/2023/01/updated-lava-cakes7-500x500.jpg",
    likes: 150,
    reviews: [
      { user: "Elakkiya", rating: 5, comment: "Heavenly dessert!" },
      { user: "Danush", rating: 4, comment: "Very tasty but very sweet." }
    ]
  },
  {
    name: "Cheesecake",
    price: "$10",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Baked_cheesecake_with_raspberries_and_blueberries.jpg/1200px-Baked_cheesecake_with_raspberries_and_blueberries.jpg",
    likes: 140,
    reviews: [
      { user: "Meena", rating: 5, comment: "Soft and creamy, loved it!" },
      { user: "Hari", rating: 4, comment: "Very good, portion is perfect." }
    ]
  },
  {
    name: "Cappuccino",
    price: "$5",
    img: "https://www.acouplecooks.com/wp-content/uploads/2020/10/how-to-make-cappuccino-005.jpg",
    likes: 180,
    reviews: [
      { user: "Pavitra", rating: 5, comment: "Perfect coffee to start the day!" },
      { user: "Danush", rating: 4, comment: "Very good, could be a bit stronger." }
    ]
  }
];

export default menuItems;
