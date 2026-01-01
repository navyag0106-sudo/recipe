let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let currentRecipes = recipes;

// 🌗 THEME TOGGLE
const themeBtn = document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="light"){
  document.body.classList.add("light");
  themeBtn.textContent="☀️ Light";
}

themeBtn.onclick=()=>{
  document.body.classList.toggle("light");
  if(document.body.classList.contains("light")){
    localStorage.setItem("theme","light");
    themeBtn.textContent="☀️ Light";
  }else{
    localStorage.setItem("theme","dark");
    themeBtn.textContent="🌙 Dark";
  }
};

window.onload=()=>{
  loadCategories();
  displayRecipes(recipes);
};

function loadCategories(){
  const cats=[...new Set(recipes.map(r=>r.category))];
  cats.forEach(c=>{
    const opt=document.createElement("option");
    opt.value=c;
    opt.textContent=c;
    categoryFilter.appendChild(opt);
  });
}

document.querySelectorAll("#searchBar,#categoryFilter,#difficultyFilter,#sortBy")
  .forEach(el=>el.addEventListener("input",applyFilters));

function applyFilters(){
  let list=[...recipes];
  const term=searchBar.value.toLowerCase();

  if(term){
    list=list.filter(r=>
      r.name.toLowerCase().includes(term) ||
      r.ingredients.some(i=>i.toLowerCase().includes(term))
    );
  }

  if(categoryFilter.value!=="all")
    list=list.filter(r=>r.category===categoryFilter.value);

  if(difficultyFilter.value!=="all")
    list=list.filter(r=>r.difficulty===difficultyFilter.value);

  currentRecipes=list;
  displayRecipes(list);
}

function displayRecipes(list){
  recipeList.innerHTML="";
  if(!list.length){
    recipeList.innerHTML="<p class='loading'>No recipes found</p>";
    return;
  }

  list.forEach(r=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`
      <h3>${r.name}</h3>
      <p>${r.category}</p>
      <button class="btn secondary" onclick="openRecipe(${r.id})">View</button>
      <button class="btn ${favorites.includes(r.id)?'favorite-active':''}"
        onclick="toggleFavorite(${r.id},this)">❤️ Favorite</button>
    `;
    recipeList.appendChild(card);
  });
}

function toggleFavorite(id,btn){
  favorites.includes(id)
    ? favorites=favorites.filter(f=>f!==id)
    : favorites.push(id);

  localStorage.setItem("favorites",JSON.stringify(favorites));
  btn.classList.toggle("favorite-active");
}

favoritesBtn.onclick=()=>{
  displayRecipes(recipes.filter(r=>favorites.includes(r.id)));
};

randomBtn.onclick=()=>{
  if(currentRecipes.length){
    const r=currentRecipes[Math.floor(Math.random()*currentRecipes.length)];
    openRecipe(r.id);
  }
};

function openRecipe(id){
  window.location.href=`recipe.html?id=${id}`;
}
