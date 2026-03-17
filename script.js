
let animalCount = 0

function updateCounter(){
    document.getElementById("counter").innerText =
        "Animals on Screen: " + animalCount
}


function revealAnimal(animal){

    let display = document.getElementById(animal + "Display")
    let button = document.getElementById(animal + "Btn")

    if(display.classList.contains("hidden")){

        display.classList.remove("hidden")
        button.classList.add("activeBtn")

        animalCount++
        updateCounter()
    }

}


function hideAnimal(animal){

    let display = document.getElementById(animal + "Display")
    let button = document.getElementById(animal + "Btn")

    display.classList.add("hidden")
    button.classList.remove("activeBtn")

    animalCount--
    updateCounter()

}


function resetZoo(){

    const animals = ["cat","dog","cow"]

    animals.forEach(function(animal){

        document.getElementById(animal + "Display").classList.add("hidden")
        document.getElementById(animal + "Btn").classList.remove("activeBtn")

    })

    animalCount = 0
    updateCounter()

}