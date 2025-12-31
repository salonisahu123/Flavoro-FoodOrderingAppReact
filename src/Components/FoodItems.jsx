import React from 'react'
import FoodCart from './FoodCart'
// import FoodData from '../flavoro-food-app-yt-main/FoodData'

const FoodItems = () => {

  const FoodData = [
  {
    id: 1,
    img: "https://img.freepik.com/free-photo/seafood-pizza_74190-5944.jpg?w=996&t=st=1693062328~exp=1693062928~hmac=53fd9ad496580db41c6ca8066510cd89c6b0a0389de8bb6b875a78a1eda09cb5",
    name: "Onion Pizza",
    price: 150,
    desc: "A delicious pizza topped with fresh onions for a delightful flavor combination. This pizza is perfect for onion lovers and offers a unique twist on the classic pizza experience. Enjoy the perfect blend of cheesy goodness and the sharp taste of onions in every bite. Whether you're sharing with friends or enjoying it all to yourself, this Onion Pizza is sure to satisfy your pizza cravings.",
    category: "Lunch",
    rating: 4.5,
  },
  {
    id: 2,
    img: "https://png.pngtree.com/png-vector/20240727/ourmid/pngtree-traditional-margherita-pizza-from-campania-png-image_13235087.png",
    name: "Margherita Pizza",
    price: 130,
    desc: "A classic Italian pizza topped with fresh tomatoes, mozzarella cheese, basil leaves, and a drizzle of olive oil. Simple yet bursting with flavors, this Margherita Pizza is a timeless favorite that captures the essence of Italian cuisine.",
    category: "Lunch",
    rating: 4.2,
  },
  {
    id: 3,
    img: "data:image/jpeg;base64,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",
    name: "Pepperoni Pizza",
    price: 160,
    desc: "Indulge in the savory delight of this Pepperoni Pizza, loaded with slices of spicy pepperoni, melted cheese, and a tangy tomato sauce. A popular choice that's perfect for satisfying your pizza cravings.",
    category: "Lunch",
    rating: 4.6,
  },
  {
    id: 4,
    img: "https://w7.pngwing.com/pngs/569/109/png-transparent-pizza-with-vegetables-and-mushroom-toppings-sicilian-pizza-california-style-pizza-pizza-margherita-vegetarian-cuisine-pizza-food-recipe-gourmet-thumbnail.png",
    name: "Mushroom and Spinach Pizza",
    price: 140,
    desc: "Experience the earthy flavors of mushrooms combined with the freshness of spinach on this delightful pizza. Topped with a blend of cheeses, this Mushroom and Spinach Pizza offers a balanced and satisfying taste.",
    category: "Lunch",
    rating: 4.2,
  },
  {
    id: 5,
    img: "https://w7.pngwing.com/pngs/843/171/png-transparent-pizza-73-restaurant-catupiry-chicken-as-food-pizza-baked-goods-food-recipe-thumbnail.png",
    name: "BBQ Chicken Pizza",
    price: 170,
    desc: "Savor the smoky goodness of this BBQ Chicken Pizza, featuring tender pieces of chicken marinated in barbecue sauce, red onions, and a medley of cheeses. A fusion of flavors that's sure to delight your taste buds.",
    category: "Lunch",
    rating: 4.8,
  },
  {
    id: 6,
    img: "https://w7.pngwing.com/pngs/133/54/png-transparent-pancakes-served-on-plate-banana-pancakes-scrambled-eggs-breakfast-ihop-pancake-food-recipe-eating-thumbnail.png",
    name: "Classic Pancakes",
    price: 80,
    desc: "Start your day with a stack of fluffy pancakes served with maple syrup and a dollop of butter. A timeless breakfast favorite that's sure to satisfy your morning cravings.",
    category: "Breakfast",
    rating: 4.5,
  },
  {
    id: 7,
    img: "https://w7.pngwing.com/pngs/645/475/png-transparent-croissant-bread-croissant-muffin-brunch-bacon-egg-and-cheese-sandwich-bread-croissants-baked-goods-food-baking-thumbnail.png",
    name: "Egg and Bacon Croissant",
    price: 110,
    desc: "Indulge in a buttery croissant filled with scrambled eggs, crispy bacon, and melted cheese. A savory and satisfying breakfast option that's perfect for on-the-go mornings.",
    category: "Breakfast",
    rating: 4.2,
  },
  {
    id: 8,
    img: "https://w7.pngwing.com/pngs/683/103/png-transparent-frozen-yogurt-parfait-breakfast-yoghurt-fruit-salad-yogurt-frutti-di-bosco-food-breakfast-thumbnail.png",
    name: "Greek Yogurt Parfait",
    price: 95,
    desc: "Enjoy a healthy and refreshing breakfast with layers of creamy Greek yogurt, fresh berries, honey, and granola. A balanced option that provides a burst of flavors and energy.",
    category: "Breakfast",
    rating: 4.1,
  },
  {
    id: 9,
    img: "https://w7.pngwing.com/pngs/400/603/png-transparent-toast-tostytosty-la-tosteria-menu-food-dish-avocado-toast-food-toast-avocado-toast-thumbnail.png",
    name: "Avocado Toast",
    price: 120,
    desc: "Savor the creaminess of mashed avocado on toasted whole grain bread, topped with a sprinkle of sea salt and red pepper flakes. A trendy and nutritious breakfast choice.",
    category: "Breakfast",
    rating: 4.6,
  },
  {
    id: 10,
    img: "https://w7.pngwing.com/pngs/20/725/png-transparent-grain-bowl-breakfast-cereal-muesli-corn-flakes-bowl-granola-food-breakfast-recipe-thumbnail.png",
    name: "Fruit and Nut Oatmeal",
    price: 85,
    desc: "Warm up with a bowl of hearty oatmeal packed with mixed fruits, nuts, and a drizzle of honey. A wholesome breakfast that provides a satisfying start to your day.",
    category: "Breakfast",
    rating: 4.5,
  },
  {
    id: 11,
    img: "https://w7.pngwing.com/pngs/875/111/png-transparent-north-fish-seafood-dish-smoked-salmon-restaurant-grilled-fish-hd-soup-food-seafood-thumbnail.png",
    name: "Grilled Salmon",
    price: 190,
    desc: "Delight in a perfectly grilled salmon fillet seasoned with herbs and served with a side of roasted vegetables. A healthy and flavorful dinner option that's rich in omega-3 fatty acids.",
    category: "Dinner",
    rating: 4.5,
  },
  {
    id: 12,
    img: "https://w7.pngwing.com/pngs/756/828/png-transparent-taglierini-carbonara-fettuccine-alfredo-chicken-pasta-chicken-fillet-thumbnail.png",
    name: "Chicken Alfredo Pasta",
    price: 160,
    desc: "Indulge in creamy fettuccine Alfredo pasta with tender pieces of grilled chicken. This comforting dinner dish is a blend of pasta, rich Alfredo sauce, and savory chicken.",
    category: "Dinner",
    rating: 4.8,
  },
  {
    id: 13,
    img: "https://w7.pngwing.com/pngs/651/721/png-transparent-veggie-burger-vegetable-food-recipe-stir-frying-vegetables-frying-pan-frozen-vegetables-fruit-thumbnail.png",
    name: "Vegetable Stir-Fry",
    price: 130,
    desc: "Enjoy a medley of colorful vegetables stir-fried in a flavorful sauce, served over steamed rice. A light and nutritious dinner that's both satisfying and wholesome.",
    category: "Dinner",
    rating: 4.2,
  },
  {
    id: 14,
    img: "https://w7.pngwing.com/pngs/575/331/png-transparent-burrito-taco-bell-mexican-cuisine-chipotle-mexican-grill-menu-thumbnail.png",
    name: "Grilled Chicken Burrito Bowl",
    price: 160,
    desc: "Savor the flavors of a delicious burrito bowl with tender grilled chicken, black beans, rice, sautéed peppers and onions, shredded cheese, and a drizzle of zesty cilantro-lime dressing. A hearty and satisfying chicken dinner option.",
    category: "Dinner",
    rating: 4.6,
  },
  {
    id: 15,
    img: "https://w7.pngwing.com/pngs/47/171/png-transparent-chinese-noodles-hot-and-sour-soup-risotto-lomi-lamian-slippery-mushrooms-risotto-dusi-soup-food-recipe-thumbnail.png",
    name: "Mushroom Risotto",
    price: 175,
    desc: "Indulge in creamy and flavorful mushroom risotto, made with Arborio rice, sautéed mushrooms, and a touch of Parmesan cheese. A comforting and sophisticated dinner choice.",
    category: "Dinner",
    rating: 4.5,
  },
  {
    id: 16,
    img: "https://w7.pngwing.com/pngs/47/171/png-transparent-chinese-noodles-hot-and-sour-soup-risotto-lomi-lamian-slippery-mushrooms-risotto-dusi-soup-food-recipe-thumbnail.png",
    name: "Cheese and Crackers Platter",
    price: 120,
    desc: "Enjoy a variety of artisan cheeses, paired with an assortment of crispy crackers and complemented by fresh fruits and nuts. A delightful snack option for sharing or indulging in on your own.",
    category: "Snacks",
    rating: 4.3,
  },
  {
    id: 17,
    img: "https://w7.pngwing.com/pngs/204/32/png-transparent-crispy-fried-chicken-karaage-chicken-nugget-chicken-fingers-buffalo-wing-carrot-chilli-thumbnail.png",
    name: "Crispy Chicken Wings",
    price: 130,
    desc: "Savor the satisfying crunch of crispy chicken wings seasoned to perfection. Choose your favorite sauce, from tangy BBQ to spicy buffalo, for a flavorful snacking experience.",
    category: "Snacks",
    rating: 4.4,
  },
  {
    id: 18,
    img: "https://w7.pngwing.com/pngs/816/163/png-transparent-grilled-skewered-meat-bakery-paneer-tikka-indian-cuisine-vegetarian-cuisine-cake-food-baking-cake-decorating-thumbnail.png",
    name: "Paneer Tikka Skewers",
    price: 130,
    desc: "Enjoy succulent pieces of marinated paneer (Indian cottage cheese) skewered and grilled to perfection. Served with mint chutney, these paneer tikka skewers offer a flavorful and aromatic Indian snack experience.",
    category: "Snacks",
    rating: 4.9,
  },
  {
    id: 19,
    img: "https://w7.pngwing.com/pngs/356/675/png-transparent-falafel-lebanese-cuisine-take-out-mediterranean-cuisine-hummus-bed-miscellaneous-furniture-food-thumbnail.png",
    name: "Hummus and Veggie Platter",
    price: 90,
    desc: "Relish the smooth and flavorful hummus accompanied by a variety of fresh vegetable sticks and pita bread. A nutritious and satisfying option for a light and refreshing snack.",
    category: "Snacks",
    rating: 4.4,
  },
  {
    id: 20,
    img: "https://w7.pngwing.com/pngs/435/847/png-transparent-pincho-canape-skewer-fruit-others-thumbnail.png",
    name: "Fruit Skewers",
    price: 70,
    desc: "Indulge in a colorful assortment of fruit skewers featuring juicy chunks of melon, berries, pineapple, and more. A sweet and refreshing snack that's both delicious and visually appealing.",
    category: "Snacks",
    rating: 4.8,
  },
];


  return (
    <div className='px-8 py-4 flex flex-wrap gap-10'>
      {
        FoodData.map((food, id)=>{
          return(
          <FoodCart key={id} food={food} />
          )
        })
      }
    </div>
  )
}

export default FoodItems