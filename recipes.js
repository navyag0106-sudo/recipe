const recipes = [
  // -------------------- 1–25 (Indian) --------------------
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Indian",
    time: "60 min",
    difficulty: "Medium",
    calories: "520 kcal",
    video: "https://www.youtube.com/watch?v=T74qMNYBKGU&pp=ygUWY2hpY2tlbiBiaXJ5YW5pIHJlY2lwZQ%3D%3D",
    ingredients: ["500g chicken","2 cups basmati rice","2 onions","Biryani masala","Curd","Mint leaves","Ghee"],
    steps: [
      "Marinate chicken with curd and spices.",
      "Fry onions until golden.",
      "Cook rice until 70% done.",
      "Layer rice and chicken.",
      "Cook on low flame for 20 min."
    ]
  },
  {
    id: 2,
    name: "Paneer Butter Masala",
    category: "Indian",
    time: "35 min",
    difficulty: "Easy",
    calories: "430 kcal",
    video: "https://www.youtube.com/watch?v=sVNQIbuv_Mc&pp=ygUbcGFuZWVyIGJ1dHRlciBtYXNhbGEgcmVjaXBl0gcJCU0KAYcqIYzv",
    ingredients: ["200g paneer","2 tomatoes","Cream","Butter","Cashews","Spices"],
    steps: [
      "Blend tomatoes and cashews.",
      "Cook paste in butter.",
      "Add spices and cream.",
      "Add paneer and simmer."
    ]
  },
  {
    id: 3,
    name: "Masala Dosa",
    category: "Indian",
    time: "40 min",
    difficulty: "Medium",
    calories: "350 kcal",
    video: "https://www.youtube.com/watch?v=IDNtiYTd7_M&pp=ygUSTWFzYWxhIERvc2EgcmVjaXBl",
    ingredients: ["Dosa batter","Potatoes","Onions","Mustard seeds","Chutney"],
    steps: [
      "Prepare potato masala.",
      "Spread batter on hot pan.",
      "Add filling and fold.",
      "Serve with chutney."
    ]
  },
  {
    id: 4,
    name: "Vegetable Pulao",
    category: "Indian",
    time: "25 min",
    difficulty: "Easy",
    calories: "270 kcal",
    video: "https://www.youtube.com/watch?v=ThHHWLHkq3M&pp=ygUWdmVnZXRhYmxlIHB1bGFvIHJlY2lwZQ%3D%3D",
    ingredients: ["Rice","Carrots","Peas","Spices","Onions"],
    steps: [
      "Sauté veggies.",
      "Add rice and spices.",
      "Cook covered until done."
    ]
  },
  {
    id: 5,
    name: "Chole Masala",
    category: "Indian",
    time: "40 min",
    difficulty: "Medium",
    calories: "330 kcal",
    video: "https://www.youtube.com/watch?v=3ms50piEpmE&pp=ygUcY2hvbGUgbWFzYWxhIHJlY2lwZSBpbiB0YW1pbA%3D%3D",
    ingredients: ["Chickpeas","Onions","Tomatoes","Ginger-garlic paste","Spices"],
    steps: [
      "Soak chickpeas overnight.",
      "Boil with spices.",
      "Simmer until thick.",
      "Serve hot."
    ]
  },
  {
    id: 6,
    name: "Aloo Gobi",
    category: "Indian",
    time: "30 min",
    difficulty: "Easy",
    calories: "250 kcal",
    video: "https://www.youtube.com/watch?v=DHJ3BQ_Tgi0&pp=ygUZQWxvbyBHb2JpIHJlY2lwZSBpbiB0YW1pbNIHCQlNCgGHKiGM7w%3D%3D",
    ingredients: ["Potatoes","Cauliflower","Onions","Tomatoes","Spices"],
    steps: [
      "Chop vegetables.",
      "Sauté with spices.",
      "Cook until tender."
    ]
  },
  {
    id: 7,
    name: "Idli",
    category: "Indian",
    time: "30 min",
    difficulty: "Easy",
    calories: "150 kcal",
    video: "https://www.youtube.com/watch?v=VzgzG2guCZo&pp=ygUNSWRsaSBpbiB0YW1pbA%3D%3D",
    ingredients: ["Idli batter","Water","Salt"],
    steps: [
      "Pour batter into molds.",
      "Steam for 10–15 min.",
      "Serve warm."
    ]
  },
  {
    id: 8,
    name: "Sambar",
    category: "Indian",
    time: "35 min",
    difficulty: "Medium",
    calories: "200 kcal",
    video: "https://www.youtube.com/watch?v=r7s8t9u0v1whttps://www.youtube.com/watch?v=k1c4h0Caq9k&pp=ygUPc2FtYmFyIGluIHRhbWls",
    ingredients: ["Toor dal","Tamarind","Vegetables","Sambar powder","Spices"],
    steps: [
      "Cook dal with veggies.",
      "Add tamarind and spices.",
      "Simmer and serve."
    ]
  },
  {
    id: 9,
    name: "Butter Naan",
    category: "Indian",
    time: "20 min",
    difficulty: "Easy",
    calories: "220 kcal",
    video: "https://www.youtube.com/watch?v=aBCEDwUs5yQ&pp=ygUUQnV0dGVyIE5hYW4gaW4gdGFtaWzSBwkJTQoBhyohjO8%3D",
    ingredients: ["All-purpose flour","Yogurt","Yeast","Butter","Salt"],
    steps: [
      "Prepare dough and rest.",
      "Roll into naans.",
      "Cook on pan; apply butter."
    ]
  },
  {
    id: 10,
    name: "Rasam",
    category: "Indian",
    time: "20 min",
    difficulty: "Easy",
    calories: "80 kcal",
    video: "https://www.youtube.com/watch?v=d3e4f5g6h7ihttps://www.youtube.com/watch?v=2BEJaFPEbyA&pp=ygUOUmFzYW0gaW4gdGFtaWw%3D",
    ingredients: ["Tamarind","Tomatoes","Spices","Coriander","Water"],
    steps: [
      "Boil tamarind extract.",
      "Add tomatoes and spices.",
      "Simmer and garnish."
    ]
  },
  {
    id: 11,
    name: "Paneer Tikka",
    category: "Indian",
    time: "45 min",
    difficulty: "Medium",
    calories: "450 kcal",
    video: "https://www.youtube.com/watch?v=GLcN-kr_5kY&pp=ygUVUGFuZWVyIFRpa2thIGluIHRhbWls",
    ingredients: ["Paneer cubes","Yogurt","Spices","Bell peppers","Onions"],
    steps: [
      "Marinate paneer and veggies.",
      "Grill until charred.",
      "Serve hot."
    ]
  },
  {
    id: 12,
    name: "Dal Tadka",
    category: "Indian",
    time: "30 min",
    difficulty: "Easy",
    calories: "280 kcal",
    video: "https://www.youtube.com/watch?v=S4oJ9EZAz_U&pp=ygUSRGFsIFRhZGthIGluIHRhbWls",
    ingredients: ["Toor dal","Ghee","Onions","Tomatoes","Spices"],
    steps: [
      "Cook dal until soft.",
      "Temper spices in ghee.",
      "Mix and simmer."
    ]
  },
  {
    id: 13,
    name: "Pav Bhaji",
    category: "Indian",
    time: "35 min",
    difficulty: "Easy",
    calories: "500 kcal",
    video: "https://www.youtube.com/watch?v=8LDAHvKbu2o&pp=ygUZcGF2IGJoYWppIHJlY2lwZSBpbiB0YW1pbA%3D%3D",
    ingredients: ["Mixed vegetables","Butter","Pav bhaji masala","Pav buns"],
    steps: [
      "Boil veggies.","Mash and cook with masala.","Serve with buttered pav."
    ]
  },
  {
    id: 14,
    name: "Vada Pav",
    category: "Indian",
    time: "20 min",
    difficulty: "Easy",
    calories: "420 kcal",
    video: "https://www.youtube.com/watch?v=qLI58N0eE9g&pp=ygUYVmFkYSBQYXYgcmVjaXBlIGluIHRhbWls",
    ingredients: ["Potatoes","Besan","Pav buns","Chutney"],
    steps: ["Make vada batter.","Deep fry vada.","Assemble with chutney."]
  },
  {
    id: 15,
    name: "Upma",
    category: "Indian",
    time: "15 min",
    difficulty: "Easy",
    calories: "220 kcal",
    video: "https://www.youtube.com/watch?v=rOiAUzNIiPU&pp=ygUUdXBtYSByZWNpcGUgaW4gdGFtaWw%3D",
    ingredients: ["Rava","Vegetables","Mustard seeds","Curry leaves"],
    steps: ["Roast rava.","Cook veggies.","Add water and rava."]
  },
  {
    id: 16,
    name: "Lemon Rice",
    category: "Indian",
    time: "20 min",
    difficulty: "Easy",
    calories: "240 kcal",
    video: "https://www.youtube.com/watch?v=Kkog1jDVS6M&pp=ygUabGVtb24gcmljZSByZWNpcGUgaW4gdGFtaWw%3D",
    ingredients: ["Rice","Lemon","Peanuts","Turmeric","Mustard seeds"],
    steps: ["Temper spices.","Add rice and lemon juice.","Mix well."]
  },
  {
    id: 17,
    name: "Egg Curry",
    category: "Indian",
    time: "30 min",
    difficulty: "Medium",
    calories: "350 kcal",
    video: "https://www.youtube.com/watch?v=_ogq-jCHI4w&pp=ygUSZWdnIGN1cnJ5IGluIHRhbWls",
    ingredients: ["Boiled eggs","Onions","Tomatoes","Spices"],
    steps: ["Prepare gravy.","Add eggs.","Simmer."]
  },
  {
    id: 18,
    name: "Fish Curry",
    category: "Indian",
    time: "40 min",
    difficulty: "Medium",
    calories: "380 kcal",
    video: "https://www.youtube.com/watch?v=hwC5EKKri0M&pp=ygUTRmlzaCBDdXJyeSBpbiB0YW1pbA%3D%3D",
    ingredients: ["Fish","Coconut milk","Spices","Tamarind"],
    steps: ["Cook fish with spices.","Add coconut milk.","Simmer."]
  },
  {
    id: 19,
    name: "Mutton Curry",
    category: "Indian",
    time: "60 min",
    difficulty: "Hard",
    calories: "650 kcal",
    video: "https://www.youtube.com/watch?v=0IvPIvB1PhY&pp=ygUVTXV0dG9uIEN1cnJ5IGluIHRhbWls",
    ingredients: ["Mutton","Onions","Tomatoes","Spices","Garlic"],
    steps: ["Cook mutton until tender.","Add gravy.","Simmer."]
  },
  {
    id: 20,
    name: "Pani Puri",
    category: "Indian",
    time: "30 min",
    difficulty: "Easy",
    calories: "150 kcal",
    video: "https://www.youtube.com/watch?v=ZQYzFFu7ZXg&pp=ygUSUGFuaSBQdXJpIGluIHRhbWls",
    ingredients: ["Puris","Spicy water","Potato filling"],
    steps: ["Assemble puris.","Add filling.","Pour pani."]
  },
  {
    id: 21,
    name: "Bhindi Masala",
    category: "Indian",
    time: "25 min",
    difficulty: "Easy",
    calories: "200 kcal",
    video: "https://www.youtube.com/watch?v=6NJVVAgp4Gk&pp=ygUVQmhpbmRpIE1hc2FsYWluIHRhbWls",
    ingredients: ["Okra","Onions","Spices"],
    steps: ["Sauté okra.","Add spices.","Cook."]
  },
  {
    id: 22,
    name: "Rajma Masala",
    category: "Indian",
    time: "45 min",
    difficulty: "Medium",
    calories: "500 kcal",
    video: "https://www.youtube.com/watch?v=ZghUJoF_bCM&pp=ygUVUmFqbWEgTWFzYWxhIGluIHRhbWls",
    ingredients: ["Kidney beans","Onions","Tomatoes","Spices"],
    steps: ["Soak rajma.","Cook with spices.","Serve hot."]
  },
  {
    id: 23,
    name: "Tandoori Chicken",
    category: "Indian",
    time: "60 min",
    difficulty: "Medium",
    calories: "580 kcal",
    video: "https://www.youtube.com/watch?v=PgNewk2JsLI&pp=ygUZVGFuZG9vcmkgQ2hpY2tlbiBpbiB0YW1pbA%3D%3D",
    ingredients: ["Chicken","Yogurt","Spices","Lemon"],
    steps: ["Marinate chicken.","Grill until done.","Serve."]
  },
  {
    id: 24,
    name: "Dahi Vada",
    category: "Indian",
    time: "40 min",
    difficulty: "Medium",
    calories: "450 kcal",
    video: "https://www.youtube.com/watch?v=sDMw3NkQBDw&pp=ygUSRGFoaSBWYWRhIGluIHRhbWls",
    ingredients: ["Urad dal","Curd","Spices","Chutney"],
    steps: ["Make vadas.","Soak in curd.","Serve."]
  },
  {
    id: 25,
    name: "Kadhi Pakora",
    category: "Indian",
    time: "50 min",
    difficulty: "Medium",
    calories: "420 kcal",
    video: "https://www.youtube.com/watch?v=dFtc_gxFC40&pp=ygUVS2FkaGkgUGFrb3JhIGluIHRhbWls",
    ingredients: ["Gram flour","Curd","Spices","Pakoras"],
    steps: ["Prepare kadhi.","Add pakoras.","Simmer."]
  },
// -------------------- 26–50 (Italian, American, Japanese) --------------------
{
    id: 26,
    name: "Pizza Margherita",
    category: "Italian",
    time: "30 min",
    difficulty: "Easy",
    calories: "600 kcal",
    video: "https://www.youtube.com/watch?v=0bAwJyRnX4k&pp=ygUaUGl6emEgTWFyZ2hlcml0YSAgaW4gdGFtaWzSBwkJTQoBhyohjO8%3D",
    ingredients: ["Pizza base","Tomato sauce","Cheese","Basil"],
    steps: [
      "Spread tomato sauce on pizza base.",
      "Add cheese and basil leaves.",
      "Bake at 220°C for 12–15 minutes."
    ]
  },
  {
    id: 27,
    name: "Pasta Alfredo",
    category: "Italian",
    time: "20 min",
    difficulty: "Easy",
    calories: "450 kcal",
    video: "https://www.youtube.com/watch?v=9OOCzWxDRgs&pp=ygUXUGFzdGEgQWxmcmVkbyAgaW4gdGFtaWw%3D",
    ingredients: ["Pasta","Cream","Cheese","Garlic","Butter"],
    steps: [
      "Cook pasta until al dente.",
      "Prepare Alfredo sauce with butter, garlic, cream, and cheese.",
      "Toss pasta in sauce and serve."
    ]
  },
  {
    id: 28,
    name: "Chicken Lasagna",
    category: "Italian",
    time: "60 min",
    difficulty: "Medium",
    calories: "550 kcal",
    video: "https://www.youtube.com/watch?v=UhD7x165aoA&pp=ygURTGFzYWduYSAgaW4gdGFtaWw%3D",
    ingredients: ["Lasagna sheets","Minced meat","Tomato sauce","Cheese","Bechamel sauce"],
    steps: [
      "Cook meat sauce with spices.",
      "Layer pasta sheets, sauce, and cheese.",
      "Bake for 30 minutes at 180°C."
    ]
  },
  {
    id: 29,
    name: "Bruschetta",
    category: "Italian",
    time: "15 min",
    difficulty: "Easy",
    calories: "180 kcal",
    video: "https://www.youtube.com/watch?v=a0YrovkC69U&pp=ygUUQnJ1c2NoZXR0YSAgaW4gdGFtaWw%3D",
    ingredients: ["Bread slices","Tomatoes","Basil","Olive oil","Garlic"],
    steps: [
      "Toast bread slices.",
      "Mix chopped tomatoes, basil, and garlic.",
      "Top bread with mixture and drizzle olive oil."
    ]
  },
  {
    id: 30,
    name: "Mushroom Risotto",
    category: "Italian",
    time: "35 min",
    difficulty: "Medium",
    calories: "400 kcal",
    video: "https://www.youtube.com/watch?v=epgNKdDXqkI&pp=ygUccmlzb3R0byByaWNlIHJlY2lwZSBpbiB0YW1pbA%3D%3D",
    ingredients: ["Arborio rice","Vegetable stock","Onion","Butter","Parmesan cheese"],
    steps: [
      "Sauté onion in butter.",
      "Add rice and gradually add stock while stirring.",
      "Finish with parmesan cheese."
    ]
  },
  {
    id: 31,
    name: "Cheeseburger",
    category: "American",
    time: "15 min",
    difficulty: "Easy",
    calories: "550 kcal",
    video: "https://www.youtube.com/watch?v=FBW0oZe37yA&pp=ygUpdmVnIGJ1cmdlciByZWNpcGUgaW4gdGFtaWwgd2l0aG91dCBjaGVlc2U%3D",
    ingredients: ["Burger bun","Beef patty","Cheese slice","Lettuce","Tomato","Onion"],
    steps: [
      "Grill the beef patty.",
      "Assemble bun with lettuce, tomato, patty, and cheese.",
      "Serve hot."
    ]
  },
  {
    id: 32,
    name: "French Fries",
    category: "American",
    time: "20 min",
    difficulty: "Easy",
    calories: "320 kcal",
    video: "https://www.youtube.com/watch?v=_l-KqThQfLQ&pp=ygUsRnJlbmNoIEZyaWVzICByZWNpcGUgaW4gdGFtaWwgd2l0aG91dCBjaGVlc2U%3D",
    ingredients: ["Potatoes","Oil","Salt"],
    steps: [
      "Cut potatoes into strips.",
      "Deep fry until golden.",
      "Season with salt."
    ]
  },
  {
    id: 33,
    name: "Spicy Mac and Cheese",
    category: "American",
    time: "25 min",
    difficulty: "Easy",
    calories: "480 kcal",
    video: "https://www.youtube.com/watch?v=X-Z6mtWvXM4&pp=ygUuTWFjIGFuZCBDaGVlc2UgIHJlY2lwZSBpbiB0YW1pbCB3aXRob3V0IGNoZWVzZQ%3D%3D",
    ingredients: ["Pasta","Cheddar cheese","Milk","Butter","Flour"],
    steps: [
      "Cook pasta.",
      "Prepare cheese sauce with butter, flour, and milk.",
      "Mix pasta with sauce and bake briefly."
    ]
  },
  {
    id: 34,
    name: "Chicken Wings",
    category: "American",
    time: "30 min",
    difficulty: "Medium",
    calories: "400 kcal",
    video: "https://www.youtube.com/watch?v=1sq-WubBRAI&pp=ygUtQ2hpY2tlbiBXaW5ncyAgcmVjaXBlIGluIHRhbWlsIHdpdGhvdXQgY2hlZXNl0gcJCU0KAYcqIYzv",
    ingredients: ["Chicken wings","Hot sauce","Butter","Garlic powder","Salt"],
    steps: [
      "Bake or fry chicken wings.",
      "Prepare hot sauce with butter and spices.",
      "Toss wings in sauce and serve."
    ]
  },
  {
    id: 35,
    name: "Chicken Caesar Salad",
    category: "American",
    time: "15 min",
    difficulty: "Easy",
    calories: "220 kcal",
    video: "https://www.youtube.com/watch?v=sSxx64Ku-5c&pp=ygUsQ2Flc2FyIFNhbGFkICByZWNpcGUgaW4gdGFtaWwgd2l0aG91dCBjaGVlc2U%3D",
    ingredients: ["Lettuce","Croutons","Parmesan cheese","Caesar dressing"],
    steps: [
      "Chop lettuce.",
      "Add croutons and cheese.",
      "Toss with dressing."
    ]
  },
  {
    id: 36,
    name: "Ramen Noodles",
    category: "Japanese",
    time: "35 min",
    difficulty: "Medium",
    calories: "420 kcal",
    video: "https://www.youtube.com/watch?v=plTuwZva37k&pp=ygUsUmFtZW4gTm9vZGxlcyByZWNpcGUgaW4gdGFtaWwgd2l0aG91dCBjaGVlc2U%3D",
    ingredients: ["Ramen noodles","Chicken broth","Egg","Vegetables","Soy sauce"],
    steps: [
      "Prepare broth.",
      "Cook noodles separately.",
      "Assemble bowl with noodles, broth, and toppings."
    ]
  },
  {
    id: 37,
    name: "Sushi Roll",
    category: "Japanese",
    time: "50 min",
    difficulty: "Hard",
    calories: "250 kcal",
    video: "https://www.youtube.com/watch?v=ovX3X3vjywI&pp=ygUpU3VzaGkgUm9sbCByZWNpcGUgaW4gdGFtaWwgd2l0aG91dCBjaGVlc2U%3D",
    ingredients: ["Sushi rice","Seaweed sheets","Vegetables","Fish","Soy sauce"],
    steps: [
      "Prepare sushi rice.",
      "Place rice on seaweed sheet and add fillings.",
      "Roll tightly and cut into pieces."
    ]
  },
  {
    id: 38,
    name: "Tempura",
    category: "Japanese",
    time: "40 min",
    difficulty: "Medium",
    calories: "300 kcal",
    video: "https://www.youtube.com/shorts/fxNOFinLBAg",
    ingredients: ["Vegetables","Shrimps","Tempura batter","Oil","Salt"],
    steps: [
      "Prepare batter.",
      "Dip ingredients in batter and deep fry.",
      "Serve with dipping sauce."
    ]
  },
  {
    id: 39,
    name: "Onigiri",
    category: "Japanese",
    time: "25 min",
    difficulty: "Easy",
    calories: "180 kcal",
    video: "https://www.youtube.com/shorts/Y-Stwa_RRHc",
    ingredients: ["Rice","Seaweed","Filling of choice"],
    steps: [
      "Cook rice and cool slightly.",
      "Shape rice into triangles.",
      "Wrap with seaweed and add filling."
    ]
  },
  {
    id: 40,
    name: "Miso Soup",
    category: "Japanese",
    time: "20 min",
    difficulty: "Easy",
    calories: "90 kcal",
    video: "https://www.youtube.com/shorts/mdP-JfdgxMc",
    ingredients: ["Miso paste","Tofu","Seaweed","Green onions","Water"],
    steps: [
      "Boil water and add miso paste.",
      "Add tofu and seaweed.",
      "Simmer for 5 minutes and serve."
    ]
  },
  {
    id: 41,
    name: "American Pancakes",
    category: "American",
    time: "20 min",
    difficulty: "Easy",
    calories: "350 kcal",
    video:"https://www.youtube.com/shorts/xxSDVyCRNiU",
    ingredients: ["Flour","Milk","Eggs","Sugar","Butter"],
    steps: [
      "Mix ingredients to form batter.",
      "Pour on hot pan and cook both sides.",
      "Serve with syrup or fruits."
    ]
  },
  {
    id: 42,
    name: "Corn Dog",
    category: "American",
    time: "25 min",
    difficulty: "Medium",
    calories: "400 kcal",
    video: "https://www.youtube.com/shorts/YtdBUqQLN48",
    ingredients: ["Hot dogs","Cornmeal","Flour","Egg","Milk","Oil"],
    steps: [
      "Prepare cornmeal batter.",
      "Insert hot dog and coat with batter.",
      "Deep fry until golden."
    ]
  },
  {
    id: 43,
    name: "Clam Chowder",
    category: "American",
    time: "40 min",
    difficulty: "Medium",
    calories: "300 kcal",
    video: "https://www.youtube.com/shorts/4DPDXRpb5EA",
    ingredients: ["Clams","Potatoes","Onions","Cream","Butter","Spices"],
    steps: [
      "Cook onions and potatoes in butter.",
      "Add clams and cream.",
      "Simmer and serve hot."
    ]
  },
  {
    id: 44,
    name: "BBQ Ribs",
    category: "American",
    time: "90 min",
    difficulty: "Hard",
    calories: "650 kcal",
    video: "https://www.youtube.com/shorts/0vIdvVKvN60",
    ingredients: ["Pork ribs","BBQ sauce","Spices"],
    steps: [
      "Marinate ribs.",
      "Bake at low heat for 1 hour.",
      "Brush with BBQ sauce and serve."
    ]
  },
  {
    id: 45,
    name: "Cornbread",
    category: "American",
    time: "25 min",
    difficulty: "Easy",
    calories: "220 kcal",
    video: "https://www.youtube.com/shorts/NWlbI24jR2I",
    ingredients: ["Cornmeal","Flour","Milk","Eggs","Butter","Sugar"],
    steps: [
      "Mix ingredients into batter.",
      "Pour into pan and bake 20–25 min.",
      "Cool and serve."
    ]
  },
  {
    id: 46,
    name: "Tempura Udon",
    category: "Japanese",
    time: "35 min",
    difficulty: "Medium",
    calories: "350 kcal",
    video: "https://www.youtube.com/shorts/qglAuv67fNA",
    ingredients: ["Udon noodles","Tempura vegetables","Broth","Soy sauce"],
    steps: [
      "Cook noodles separately.",
      "Prepare broth.",
      "Add tempura on top and serve."
    ]
  },
  {
    id: 47,
    name: "Yakitori",
    category: "Japanese",
    time: "30 min",
    difficulty: "Medium",
    calories: "220 kcal",
    video: "https://www.youtube.com/shorts/gyEr-I4AdV0",
    ingredients: ["Chicken skewers","Soy sauce","Sugar","Mirin"],
    steps: [
      "Prepare skewers.",
      "Grill while basting with sauce.",
      "Serve hot."
    ]
  },
  {
    id: 48,
    name: "Takoyaki",
    category: "Japanese",
    time: "40 min",
    difficulty: "Hard",
    calories: "300 kcal",
    video: "https://www.youtube.com/shorts/pTrbP1q6HLM",
    ingredients: ["Octopus","Batter","Green onion","Sauce"],
    steps: [
      "Prepare batter.",
      "Cook octopus pieces in special pan.",
      "Serve with sauce and mayo."
    ]
  },
  {
    id: 49,
    name: "Teriyaki Chicken",
    category: "Japanese",
    time: "30 min",
    difficulty: "Medium",
    calories: "400 kcal",
    video: "https://www.youtube.com/shorts/i0Mu1P3rCbQ",
    ingredients: ["Chicken","Soy sauce","Mirin","Sugar","Ginger","Garlic"],
    steps: [
      "Marinate chicken in teriyaki sauce.",
      "Grill or pan fry until cooked.",
      "Serve with rice."
    ]
  },
  {
    id: 50,
    name: "California Roll",
    category: "Japanese",
    time: "45 min",
    difficulty: "Medium",
    calories: "250 kcal",
    video: "https://www.youtube.com/shorts/PEthc99b4Ws",
    ingredients: ["Sushi rice","Seaweed","Crab stick","Avocado","Cucumber"],
    steps: [
      "Prepare sushi rice and nori.",
      "Layer fillings and roll tightly.",
      "Cut and serve with soy sauce."
    ]
  }

];
