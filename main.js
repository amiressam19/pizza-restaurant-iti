let pizzas = [
  {
    "id": 1,
    "title": "Margherita",
    "description": "Classic pizza with tomato sauce, mozzarella, and fresh basil.",
    "price": 120,
    "image":"assets/4.png"
  },
  {
    "id": 2,
    "title": "Pepperoni",
    "description": "Topped with mozzarella cheese and spicy pepperoni slices.",
    "price": 140,
    "image":"assets/7.png"
  },
  {
    "id": 3,
    "title": "BBQ Chicken",
    "description": "Grilled chicken, BBQ sauce, onions, and mozzarella cheese.",
    "price": 210,
    "image":"assets/5.png"
  },
  {
    "id": 4,
    "title": "Veggie Delight",
    "description": "Loaded with bell peppers, mushrooms, onions, olives, and tomatoes.",
    "price": 180,
    "image":"assets/6.png"
  },
  {
    "id": 5,
    "title": "Hawaiian",
    "description": "A mix of ham, pineapple, mozzarella cheese, and tomato sauce.",
    "price": 110,
    "image":"assets/7.png"
  },
  {
    "id": 6,
    "title": "Four Cheese",
    "description": "Mozzarella, cheddar, parmesan, and gorgonzola blend.",
    "price": 250,
    "image":"assets/4.png"
  }
];

let card = document.querySelector(".container-card");

card.innerHTML = "";

pizzas.forEach((pizza) => {
    card.innerHTML += `
    <div class="card">
        <!-- food -->
        <div class="food">
            <img src="${pizza.image}" alt="">
            <p>${pizza.price} EGP</p>
        </div>
        <!-- title -->
        <div class="card-title">

            <div class="descreption">
            <h2>${pizza.title}</h2>
            <p>${pizza.description}</p>
            </div>
            <!-- type -->
             <form action="">
            <div class="type">
                
                    <select name="" id="">
                        <option value="">PAN</option>
                        <option value="">OPTION2</option>
                        <option value="">OPTION3</option>
                    </select>
                    <select name="" id="">
                        <option value="">MEDIUM</option>
                        <option value="">SMALL</option>
                        <option value="">LARGE</option>
                    </select>
            </div>
                        <div class="card-btns">
                    <button>CUSTOMIZE</button>
                    <button>ADD TO CART</button>
                    </div>
                </form>
            
        </div>
        </div>
        <!--  -->
    
    
    `
})
