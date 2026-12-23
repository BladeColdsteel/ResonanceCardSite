const cardElement = document.getElementById("cards")
for (let i = 0; i < cardLibrary.length; i++) {
    let cardNames = cardLibrary[i].name
    let cardCosts = cardLibrary[i].cost
    let cardTiers = cardLibrary[i].tier
    let cardEffects = cardLibrary[i].effect
    let cardTimings = cardLibrary[i].timing
    let cardTypes = cardLibrary[i].type
    let cardSimultaneousState = cardLibrary[i].simultaneous
    let cardPermanence = cardLibrary[i].permanence
    let cardContainer = document.createElement("section")
    let elementNames = document.createElement("div")
    let elementCosts = document.createElement("div")
    let elementTiers = document.createElement("div")
    let elementEffects = document.createElement("div")
    let elementTimings = document.createElement("div")
    let elementTypes = document.createElement("div")
    let elementSimultaneousStates = document.createElement("div")
    let elementPermanence = document.createElement("div")
    elementNames.textContent = cardNames
    elementCosts.textContent = "Cost: " + cardCosts + " Resonance"
    elementTiers.textContent = cardTiers
    elementEffects.textContent = cardEffects
    elementTimings.textContent = cardTimings
    elementTypes.textContent = cardTypes
    if (cardSimultaneousState.length == 0) {
        elementSimultaneousStates.textContent = "No Simultaneous Cards"
    } else {
        elementSimultaneousStates.textContent = "Simultaneous Cards: "
        let tempArray = []
        for (let s = 0; s < cardSimultaneousState.length; s++) {
            tempArray.push(cardIdObjMap.get(cardSimultaneousState[s]).name)
        }
        elementSimultaneousStates.textContent += tempArray.join(", ")
    }
    if (!cardPermanence) {
        elementPermanence.textContent = ""
    } else {
        elementPermanence.textContent = "Persistent"
    }
    cardContainer.append(elementNames)
    cardContainer.append(elementCosts)
    cardContainer.append(elementTiers)
    cardContainer.append(elementEffects)
    cardContainer.append(elementTimings)
    cardContainer.append(elementTypes)
    cardContainer.append(elementSimultaneousStates)
    cardContainer.append(elementPermanence)
    cardElement.append(cardContainer)
}
