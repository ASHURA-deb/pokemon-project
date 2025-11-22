// // fetch("https://pokeapi.co/api/v2/pokemon/ditto")
// //     .then(response => {
// //         if(!response.ok){
// //             throw new Error("Cannot fetch resource");
// //         }
// //         return response.json()
// //     })
// //     .then(data => console.log(data))
// //     .catch(error => console.error(error));

async function fetchData() {
  try {
    const name = document.getElementById("pokeName").value.toLowerCase();

    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)

    if (!response.ok) {
      throw new Error("cannot fetch resource")
    }
    const data = await response.json();
    const pokeSprite = data.sprites.front_default;
    const img = document.getElementById("pokeSprite");
    img.src = pokeSprite;
    img.style.display = "block"
    console.log(data);
    console.log(response)
    console.log(pokeSprite)
    console.log(data.abilities)
    console.log("data is", data);
    console.log("response is", response);
    console.log("abilities is", data.abilities);
  }
  catch (error) {
    console.error(error)
  }
}

