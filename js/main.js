
var pills_home = document.getElementById("pills_home");
var myMeal = document.getElementById("mainMeal");
var inst = document.getElementById("inst");
// ! meals array
var meals = [
  // ! meal 1
  teriyaki = {
    name: "Teriyaki Chicken Bowl",
    details: "Sweet and savory chicken over rice with vegetables",
    img: `./images/teriyaki.avif`,
    difficulty: "Easy",
    country: "Asian",
    rating: "4.7",
    reviews: "367",
    prepTime: "15",
    cookTime: "20",
    serving: "2",
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot.",
    ],
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil",
    ],
  },
  // ! meal 2
  beefStirFry = {
    name: "Beef Stir Fry",
    details:
      "Tender beef strips cooked with colorful vegetables in a savory sauce",
    img: `./images/stir-fry.avif`,
    instructions: [
      "Heat oil in a wok over high heat.",
      "Add sliced beef and cook until browned.",
      "Add bell peppers, onions, and broccoli; stir fry for 3-4 minutes.",
      "Pour in soy sauce and oyster sauce; cook until slightly thickened.",
      "Serve hot over steamed rice.",
    ],
    difficulty: "Easy",
    country: "Asian",
    rating: "4.6",
    reviews: "420",
    prepTime: "10",
    cookTime: "12",
    serving: "2",
    ingredients: [
      "300g beef strips",
      "1 bell pepper, sliced",
      "1 onion, sliced",
      "1 cup broccoli florets",
      "2 tbsp soy sauce",
      "1 tbsp oyster sauce",
      "1 tbsp vegetable oil",
    ],
  },
      // ! meal 3
  shrimp = {
    name: "Garlic Butter Shrimp",
  img: `./images/shrimp.avif`,
    details: "Juicy shrimp cooked in a rich garlic butter sauce",
    instructions: [
        "Melt butter in a pan over medium heat.",
        "Add minced garlic and cook until fragrant.",
        "Add shrimp and season with salt and pepper.",
        "Cook until shrimp turns pink on both sides.",
        "Squeeze lemon on top and garnish with parsley."
    ],
    difficulty: "Easy",
    country: "American",
    rating: "4.7",
    reviews: "650",
    prepTime: "8",
    cookTime: "7",
    serving: "2",
    ingredients: [
        "300g shrimp, peeled",
        "3 garlic cloves, minced",
        "2 tbsp butter",
        "1 tbsp lemon juice",
        "Salt and pepper",
        "Parsley"
    ]
},
// ! meal 4
{
        name:"Creamy Alfredo Pasta",
        img : ` ./images/caprese.avif`,
        details:"Rich and creamy parmesan garlic pasta",
        instructions:[
            "Cook pasta.",
            "Melt butter and sauté garlic.",
            "Add cream and simmer.",
            "Stir in parmesan.",
            "Mix pasta into sauce."
        ],
        difficulty:"Medium",
        country:"Italian",
        rating:"4.8",
        reviews:"892",
        prepTime:"10",
        cookTime:"15",
        serving:"2",
        ingredients:[
            "200g fettuccine",
            "1 cup heavy cream",
            "2 tbsp butter",
            "2 garlic cloves",
            "1/2 cup parmesan",
            "Salt and pepper"
        ]
    },
// ! meal 5
    {
        name:"Shakshuka",
        img : ` ./images/shakshoka.jpg`,
        details:"Eggs poached in spicy tomato pepper sauce",
        instructions:[
            "Sauté onions and peppers.",
            "Add garlic and spices.",
            "Pour crushed tomatoes and simmer.",
            "Crack eggs into wells.",
            "Cover and cook until eggs set."
        ],
        difficulty:"Easy",
        country:"Middle Eastern",
        rating:"4.9",
        reviews:"512",
        prepTime:"10",
        cookTime:"20",
        serving:"3",
        ingredients:[
            "4 eggs",
            "1 onion",
            "1 bell pepper",
            "2 cups crushed tomatoes",
            "Garlic",
            "Paprika",
            "Cumin",
            "Olive oil"
        ]
    },
// ! meal 6
    {
        name:"Chicken Tacos",
        img : ` ./images/tacos.avif`,
        details:"Seasoned chicken in soft tortillas with toppings",
        instructions:[
            "Cook chicken with taco seasoning.",
            "Warm tortillas.",
            "Assemble with veggies and cheese.",
            "Serve with lime."
        ],
        difficulty:"Easy",
        country:"Mexican",
        rating:"4.5",
        reviews:"310",
        prepTime:"12",
        cookTime:"10",
        serving:"3",
        ingredients:[
            "300g chicken",
            "6 tortillas",
            "Taco seasoning",
            "Lettuce",
            "Cheese",
            "Tomato",
            "Salsa",
            "Lime"
        ]
    },
// ! meal 7
    {
        name:"Margherita Pizza",
        img : ` ./images/mar-pizza.avif`,
        details:"Classic tomato, mozzarella, and basil pizza",
        instructions:[
            "Roll out pizza dough.",
            "Spread tomato sauce.",
            "Add mozzarella slices.",
            "Bake until golden.",
            "Top with fresh basil."
        ],
        difficulty:"Medium",
        country:"Italian",
        rating:"4.8",
        reviews:"714",
        prepTime:"15",
        cookTime:"12",
        serving:"2",
        ingredients:[
            "Pizza dough",
            "Tomato sauce",
            "Mozzarella",
            "Basil leaves",
            "Olive oil"
        ]
    },
// ! meal 8
    {
        name:"Chicken Biryani",
        img : ` ./images/beriani.jpg`,
        details:"Spiced rice with marinated chicken layers",
        instructions:[
            "Marinate chicken.",
            "Cook basmati rice until half done.",
            "Layer rice and chicken.",
            "Cook on low heat.",
            "Serve with yogurt."
        ],
        difficulty:"Hard",
        country:"Indian",
        rating:"4.9",
        reviews:"890",
        prepTime:"30",
        cookTime:"45",
        serving:"4",
        ingredients:[
            "500g chicken",
            "2 cups basmati rice",
            "Biryani spices",
            "Yogurt",
            "Onions",
            "Garlic",
            "Ginger"
        ]
    },
// ! meal 9
    {
        name:"Greek Salad",
        img : ` ./images/greek.jpg`,
        details:"Refreshing salad with feta and olives",
        instructions:[
            "Chop vegetables.",
            "Add olives and feta.",
            "Drizzle olive oil and lemon.",
            "Season with herbs."
        ],
        difficulty:"Easy",
        country:"Greek",
        rating:"4.6",
        reviews:"230",
        prepTime:"10",
        cookTime:"0",
        serving:"2",
        ingredients:[
            "Tomatoes",
            "Cucumber",
            "Red onion",
            "Olives",
            "Feta cheese",
            "Olive oil",
            "Lemon"
        ]
    },

    {
        name:"BBQ Chicken Wings",
        img : ` ./images/BBQ.avif`,
        details:"Crispy baked wings with smoky BBQ sauce",
        instructions:[
            "Season wings.",
            "Bake until crispy.",
            "Toss in BBQ sauce.",
            "Serve hot."
        ],
        difficulty:"Easy",
        country:"American",
        rating:"4.7",
        reviews:"540",
        prepTime:"10",
        cookTime:"35",
        serving:"3",
        ingredients:[
            "500g chicken wings",
            "BBQ sauce",
            "Salt",
            "Pepper",
            "Garlic powder"
        ]
    },

    {
        name:"Pad Thai",
        img : ` ./images/thai.avif`,
        details:"Stir-fried noodles with shrimp, peanuts, and Thai sauce",
        instructions:[
            "Soak rice noodles.",
            "Cook shrimp.",
            "Add noodles and Pad Thai sauce.",
            "Stir fry and top with peanuts."
        ],
        difficulty:"Medium",
        country:"Thai",
        rating:"4.8",
        reviews:"680",
        prepTime:"15",
        cookTime:"10",
        serving:"2",
        ingredients:[
            "Rice noodles",
            "Shrimp",
            "Pad Thai sauce",
            "Peanuts",
            "Bean sprouts",
            "Green onions"
        ]
    },

    {
        name:"Fried Rice",
        img : ` ./images/rice.jpg`,
        details:"Stir-fried rice with vegetables and eggs",
        instructions:[
            "Scramble eggs.",
            "Add vegetables.",
            "Mix in rice and soy sauce.",
            "Stir fry until hot."
        ],
        difficulty:"Easy",
        country:"Asian",
        rating:"4.5",
        reviews:"402",
        prepTime:"10",
        cookTime:"8",
        serving:"2",
        ingredients:[
            "2 cups cooked rice",
            "2 eggs",
            "Carrots",
            "Peas",
            "Soy sauce",
            "Oil"
        ]
    },

    {
        name:"Falafel Wrap",
        img : ` ./images/falafel.jpg`,
        details:"Crunchy falafel wrapped with veggies and tahini",
        instructions:[
            "Blend chickpea mixture.",
            "Shape and fry falafel.",
            "Assemble wrap with veggies and tahini."
        ],
        difficulty:"Medium",
        country:"Middle Eastern",
        rating:"4.7",
        reviews:"350",
        prepTime:"20",
        cookTime:"10",
        serving:"2",
        ingredients:[
            "Chickpeas",
            "Onion",
            "Garlic",
            "Parsley",
            "Cumin",
            "Flour",
            "Tahini",
            "Tortilla or pita"
        ]
    },

    {
        name:"Beef Burger",
        img : ` ./images/classic burger.avif`,
        details:"Juicy grilled beef patty with classic toppings",
        instructions:[
            "Season beef and form patty.",
            "Grill until desired doneness.",
            "Assemble burger with toppings."
        ],
        difficulty:"Easy",
        country:"American",
        rating:"4.6",
        reviews:"510",
        prepTime:"10",
        cookTime:"8",
        serving:"1",
        ingredients:[
            "Beef patty",
            "Bun",
            "Lettuce",
            "Tomato",
            "Onion",
            "Cheese"
        ]
    },

    {
        name:"Vegetable Curry",
        img : ` ./images/veg-curry.avif`,
        details:"Creamy coconut curry with mixed vegetables",
        instructions:[
            "Sauté onions and garlic.",
            "Add vegetables.",
            "Pour coconut milk and curry paste.",
            "Simmer until tender."
        ],
        difficulty:"Easy",
        country:"Indian",
        rating:"4.7",
        reviews:"410",
        prepTime:"12",
        cookTime:"18",
        serving:"3",
        ingredients:[
            "Mixed vegetables",
            "Coconut milk",
            "Curry paste",
            "Onion",
            "Garlic",
            "Oil"
        ]
    },

    {
        name:"Sushi Rolls",
        img : ` ./images/sushi.jpg`,
        details:"Rice and fillings rolled in nori sheets",
        instructions:[
            "Prepare sushi rice.",
            "Lay nori sheet.",
            "Add rice and fillings.",
            "Roll tightly and slice."
        ],
        difficulty:"Hard",
        country:"Japanese",
        rating:"4.8",
        reviews:"720",
        prepTime:"25",
        cookTime:"15",
        serving:"3",
        ingredients:[
            "Sushi rice",
            "Nori sheets",
            "Cucumber",
            "Crab sticks",
            "Avocado",
            "Soy sauce"
        ]
    },

    {
        name:"Chicken Caesar Salad",
        img : ` ./images/caesar.avif`,
        details:"Crisp lettuce with grilled chicken and caesar dressing",
        instructions:[
            "Grill chicken.",
            "Toss lettuce with dressing.",
            "Add chicken and croutons."
        ],
        difficulty:"Easy",
        country:"Italian",
        rating:"4.5",
        reviews:"278",
        prepTime:"10",
        cookTime:"10",
        serving:"2",
        ingredients:[
            "Chicken breast",
            "Romaine lettuce",
            "Caesar dressing",
            "Parmesan",
            "Croutons"
        ]
    },

    {
        name:"Lemon Herb Salmon",
        img : ` ./images/salmon.avif`,
        details:"Oven-baked salmon with lemon and herbs",
        instructions:[
            "Season salmon.",
            "Add lemon slices.",
            "Bake until flaky."
        ],
        difficulty:"Easy",
        country:"Mediterranean",
        rating:"4.9",
        reviews:"690",
        prepTime:"5",
        cookTime:"15",
        serving:"2",
        ingredients:[
            "Salmon fillets",
            "Lemon",
            "Olive oil",
            "Herbs",
            "Salt and pepper"
        ]
    } 
];


var i;
// ! meal ingredients  function
function ingredients(i) {
    var cartoona = ``;
    for (let z = 0; z < meals[i].ingredients.length; z++) {
       var b = z+1 ; 
 cartoona +=  ` <p>
                        <span class="bg-main me-2 p-1 rounded-circle text-white"><span class="mx-1">${b}</span></span>${meals[i].ingredients[z]}</p>`
    }
pills_home.innerHTML=cartoona;

return cartoona;
}

// ! meal instructions function 
function instruction(i) {
  
    var cartoon = ``;
    for (let z = 0; z < meals[i].instructions.length; z++) {
       var b = z+1 ; 
 cartoon +=  `
    <p class="my-3 py-2">
                      <span class="me-3 my-5 bg-main p-2 px-3 rounded-3 text-white">${b}</span>
                      ${meals[i].instructions[z]}
                    </p>
 
 `
    }
    
pills_profile.innerHTML=cartoon;

return cartoon;
}



// ! meal changer function
function my_meal_changer() {

  var x = meals.length;
  var oldIndex;
   i = Math.random() * x;
  i = Math.floor(i);
  while (i == oldIndex) {
  i = Math.random() * x;
  i = Math.floor(i);
};

  myMeal.innerHTML=(`
   <div class="row">
          <div class="col-12 col-lg-5 pe-lg-0">
            <div class="main-img h-100 position-relative rounded-4 rounded-bottom-0 bg-black">
              <img class="h-100 w-100  object-fit-cover rounded-4 rounded-bottom-0 img-fluid" src="${meals[i].img}"
                alt="teriyaki" />
            <div class="position-absolute d-flex flex-column  justify-content-between p-4 top-0 bottom-0 w-100 ">
  <div class="bg-white w-fit p-2 px-3 rounded-pill">
    <i class="fa-solid fa-star text-warning me-2"></i><span class="fw-bold">${meals[i].rating}</span>
  <span class="text-body-tertiary fs-6">(${meals[i].reviews} reviews)</span>
  </div>
  <div class="p-4 text-center d-flex flex-row justify-content-around bg-white rounded-4 ">
  <div>
    <p class="mb-0"><i class="fs-4 fa-solid fa-clock text-main"></i></p>
    <p class="mb-0 text-body-tertiary">Prep Time</p>
    <h5 class="fw-bold">${meals[i].prepTime} min</h5>
  </div>
  <div>
    <p class="mb-0"><i class="fs-4 fa-solid fa-fire-burner text-danger"></i></p>
    <p class="mb-0 text-body-tertiary">Cook Time</p>
    <h5 class="fw-bold">${meals[i].cookTime} min</h5>
  </div>
  <div>
    <p class="mb-0"><i class="fs-4 fa-solid fa-users text-primary"></i></p>
    <p class="mb-0 text-body-tertiary">Servings</p>
    <h5 class="fw-bold">${meals[i].serving} people</h5>
  </div>

  </div>

            </div>
              </div>
          </div>
          <div class="col-12 col-lg-7 ps-lg-0">
            <div class="main-content position-relative rounded-4 rounded-top-0 h-100 p-2 card bg-white">
             <!-- <div class="position-absolute d-none d-lg-block px-1 my-2 mx-1 top-0 bg-main-subtle rounded-pill bottom-0 end-0"></div> -->
              <div class="card-header bg-white border-bottom-0">
               ${difficulty(i)}
                <span class="py-1 px-2 bg-success-subtle rounded-pill fs-xs text-success">${meals[i].country}</span>
                <div class="my-1 align-items-center d-flex flex-row justify-content-between">
                  <h3 class="mb-0">${meals[i].name}</h3>
                  <p class="m-0">
                    <span class="p-2 rounded-2 me-2 bg-warning-subtle">
                      <i class="fa-solid text-main fa-bookmark"></i></span>
                    <span class="p-2 rounded-2 bg-warning-subtle">
                      <i class="fa-solid text-main fa-share-nodes"></i>
                    </span>
                  </p>
                </div>
                <p class="text-body-secondary fs-sm">
                  ${meals[i].details}
                </p>
              ${prepFunc(i)}         
              </div>
              <div class="card-body ">
                <ul class="nav nav-fill w-100  mb-3" id="pills-tab" role="tablist">
                  <li class="nav-item" role="presentation">
                    <button class="text-nowrap nav-link text-body-tertiary active" id="pills_home-tab" data-bs-toggle="pill" data-bs-target="#pills_home"
                      type="button" role="tab" aria-controls="pills_home" aria-selected="true"><i
                        class="fa-solid fa-list-check"></i>Ingredients</button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button class="text-nowrap nav-link text-body-tertiary" id="pills_profile-tab" data-bs-toggle="pill" data-bs-target="#pills_profile"
                      type="button" role="tab" aria-controls="pills_profile" aria-selected="false"><i
                        class="fa-solid fa-book-open"></i>Instruction</button>
                  </li>
                 <!--
                  <li class="nav-item" role="presentation">
                    <button class="text-nowrap nav-link text-body-tertiary" id="pills-contact-tab" data-bs-toggle="pill" data-bs-target="#pills_home"
                      type="button" role="tab" aria-controls="pills-contact" aria-selected="false"><i
                        class="fa-solid fa-chart-pie"></i>Nutrition</button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button class="text-nowrap nav-link text-body-tertiary" id="pills-disabled-tab" data-bs-toggle="pill"
                      data-bs-target="#pills_profile" type="button" role="tab" aria-controls="pills-disabled"
                      aria-selected="false"><i class="fa-solid fa-lightbulb"></i>Chef's Tips</button>
                  </li> -->
                </ul>
                <div class="tab-content" id="pills-tabContent">
                  <div  class="tab-pane fade show active" id="pills_home" role="tabpanel" aria-labelledby="pills_home-tab"
                    tabindex="0">
                    <div id class="p-4 rounded-4 bg-warning bg-opacity-10">
                    ${ingredients(i)}
                  
                    </div>
                  </div>
                  <div class="tab-pane fade" id="pills_profile" role="tabpanel" aria-labelledby="pills_profile-tab"
                    tabindex="0">
                    <div>
            ${instruction(i)}
                    </div>
                  </div>
                  <!-- <div class="tab-pane fade" id="pills-contact" role="tabpanel" aria-labelledby="pills-contact-tab"
                  tabindex="0">...</div>
                  <div class="tab-pane fade" id="pills-disabled" role="tabpanel" aria-labelledby="pills-disabled-tab"
                    tabindex="0">...</div> -->
                </div>
              </div>
              <!-- <div class=""></div> -->
              <div class="card-footer text-center  text-lg-start py-3 bg-white">
                <button id="meal-btn"  onclick="my_meal_changer()"
                  class="w-100 py-2 px-4 fw-bold border-0 rounded-3 meal-btn text-white bg-main">
                  <i class="fa-solid fa-rotate me-2"></i>
                  Try Another Recipe
                </button>
              </div>
            </div>
          </div>
        </div>
  `)
  oldIndex = i ;
}

function difficulty(i) {
var diffColor ;
    if (meals[i].difficulty == "Hard") {
      diffColor =  `  <span class="py-1 me-1 px-2  rounded-pill fs-xs bg-danger-subtle text-danger ">${meals[i].difficulty}</span>`;

    }else if (meals[i].difficulty == "Medium") {
      diffColor =  ` <span class="py-1 me-1 px-2  rounded-pill fs-xs bg-warning-subtle text-warning ">${meals[i].difficulty}</span> `;
    } else {
      diffColor =  ` <span class="py-1 me-1 px-2  rounded-pill fs-xs bg-primary-subtle text-primary ">${meals[i].difficulty}</span> `;
    }
    
    return diffColor ;
}

function prepFunc(i){
var cc;
  if (Number(meals[i].cookTime) > 25 ) {
cc =  `<p class="alert rounded-3 py-2 border-start border-danger border-2  alert-danger text-capitalize">preparation time is more than 25 minutes</p>`
}else{
  cc = ``;
}

return cc ;
}
