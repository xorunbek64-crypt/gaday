import pokemons from "./pokemons.js";
let main = document.querySelector(".main")

console.log(pokemons)


function generator(params) {
      main.textContent = ""
      params.forEach(element => {
      let div = document.createElement("div")
      div.classList.add("card")
      div.innerHTML = `
     <img src=${Array.img} alt="">
<h2 class="name">${Array.name}</h2>
<p class="weight">${Array.weight}</p>
<p class="height">${Array.height}</p> `
      main.appendChild(div)
  });
}
generator(pokemons)