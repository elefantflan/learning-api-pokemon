async function fetchData(){
    try{
        const pokemonName=document.getElementById("pokemonName").value.toLowerCase()
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        if(!response.ok){
            throw new Error("Unable to fetch requested data")
        } 
        const data = await response.json()
        const pokemonSprite = data.sprites.front_default
        const imgElement = document.getElementById("pokemonSprite")

        imgElement.src =pokemonSprite
        imgElement.style.display = "block"

        const pokemonTitle = document.querySelector(".pokemonTitle")
        const pokemonId = document.querySelector(".pokemonId")
        const pokemonWeight = document.querySelector(".pokemonWeight")
        const pokemonItem = document.querySelector(".pokemonItem")

        const pokemonDataTitle = data.name
        pokemonTitle.textContent = pokemonDataTitle
        console.log(data)

        const pokemonDataType = `ID: ${data.id}`
        pokemonId.textContent = pokemonDataType

        const pokemonDataWeight = `Weight: ${data.weight}`
        pokemonWeight.textContent = pokemonDataWeight

        const pokemonDataItem = data.held_items.forEach(item => item.name)
        pokemonItem.textContent = pokemonDataItem

    }       
    catch(error){
        console.log(error)
    }
}