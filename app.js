let recipeContainer = document.getElementById("recipeContainer");
let searchBox = document.getElementById("searchBox");

let recipes = [];

// Fetch recipes from JSON file
fetch("recipes.json")
    .then(res => res.json())
    .then(data => {
        recipes = data;
        displayRecipes(recipes);
    });

// Display recipe cards
function displayRecipes(list) {
    recipeContainer.innerHTML = "";

    list.forEach(recipe => {
        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}" />
            <h3>${recipe.name}</h3>
            <button onclick="toggleIngredients('${recipe.name}')">View Ingredients</button>
            <div id="${recipe.name}" class="ingredients">
                <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
            </div>
        `;

        recipeContainer.appendChild(card);
    });
}

// Toggle ingredient visibility
function toggleIngredients(id) {
    let box = document.getElementById(id);
    box.style.display = box.style.display === "block" ? "none" : "block";
}

// Live search bar
searchBox.addEventListener("keyup", () => {
    let value = searchBox.value.toLowerCase();

    let filtered = recipes.filter(r =>
        r.name.toLowerCase().includes(value)
    );

    displayRecipes(filtered);
});
