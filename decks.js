const cardElement = document.getElementById("decks")
const deckBuilder = document.createElement("section")
const deckCount = document.createElement("section")
const savedDeckElement = document.createElement("section")

const createButton = document.createElement("button")
const editButton = document.createElement("button")
const deleteButton = document.createElement("button")
const saveButton = document.createElement("button")
const confirmButton = document.createElement("button")
const cancelButton = document.createElement("button")
const editButton2 = document.createElement("button")
const deckName = document.createElement("input")

const editDeleteInterface = document.createElement("dialog")

createButton.textContent = "Create Deck"
editButton.textContent = "Edit Deck"
deleteButton.textContent = "Delete Deck"
saveButton.textContent = "Save Deck"
confirmButton.textContent = "Confirm"
cancelButton.textContent = "Cancel"
editButton2.textContent = "Edit"

cardElement.append(saveButton)
cardElement.append(deckName)
cardElement.append(deckCount)
cardElement.append(editDeleteInterface)

deckName.type = "text"
deckName.placeholder = "Enter Deck Name"

saveButton.hidden = true
deckName.hidden = true

confirmButton.hidden = true
editButton2.hidden = true

const deckArray = []
const savedDeckArray = JSON.parse(localStorage.getItem("savedDecks")) || []

function setSelect(button, element1, element2, element3, element4, element5, element6, element7) {
    button.textContent = "Select"
    element1.hidden = false
    element2.hidden = false
    element3.hidden = false
    element4.hidden = false
    element5.hidden = false
    element6.hidden = false
    element7.hidden = false
}

function setDeselect(button, element1, element2, element3, element4, element5, element6, element7) {
    button.textContent = "Unselect"
    element1.hidden = true
    element2.hidden = true
    element3.hidden = true
    element4.hidden = true
    element5.hidden = true
    element6.hidden = true
    element7.hidden = true
}

function resetSavedDecks() {
    savedDeckElement.replaceChildren()
    editDeleteInterface.replaceChildren()
    for (let m = 0; m < savedDeckArray.length; m++) {
        let savedDeckElements1 = document.createElement("div")
        let savedDeckElements2 = document.createElement("div")
        let option = document.createElement("input")
        let label = document.createElement("label")
        savedDeckElements1.textContent = savedDeckArray[m].name
        option.type = "radio"
        option.name = "selectedDeck"
        option.value = savedDeckArray[m].id
        label.textContent = savedDeckArray[m].name
        savedDeckElement.append(savedDeckElements1)
        savedDeckElements2.append(option)
        savedDeckElements2.append(label)
        editDeleteInterface.append(savedDeckElements2)
    }
    editDeleteInterface.append(confirmButton)
    editDeleteInterface.append(editButton2)
    editDeleteInterface.append(cancelButton)
}

resetSavedDecks()

const savedElements = []

for (let i = 0; i < cardLibrary.length; i++) {
    let cardNames = cardLibrary[i].name
    let cardCosts = cardLibrary[i].cost
    let cardTiers = cardLibrary[i].tier
    let cardEffects = cardLibrary[i].effect
    let cardTimings = cardLibrary[i].timing
    let cardTypes = cardLibrary[i].type
    let cardSimultaneousState = cardLibrary[i].simultaneous
    let cardPermanence = cardLibrary[i].permanence
    let elementNames = document.createElement("div")
    let elementCosts = document.createElement("div")
    let elementTiers = document.createElement("div")
    let elementEffects = document.createElement("div")
    let elementTimings = document.createElement("div")
    let elementTypes = document.createElement("div")
    let elementSimultaneousStates = document.createElement("div")
    let elementPermanence = document.createElement("div")
    let selectButton = document.createElement("button")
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

    savedElements.push({
        button: selectButton,
        name: elementNames,
        cost: elementCosts,
        tiers: elementTiers,
        effects: elementEffects,
        timings: elementTimings,
        type: elementTypes,
        simulstate: elementSimultaneousStates,
        permanent: elementPermanence
    })

    selectButton.textContent = "Select"

    let cardID = cardLibrary[i].id
    deckCount.textContent = "Deck Count: " + deckArray.length + "/20"

    function selectCard() {
        let inDeckArrayCard = deckArray.indexOf(cardID)
        if (inDeckArrayCard < 0) {
            if (deckArray.length < 20) {
                setDeselect(selectButton, elementCosts, elementTiers, elementEffects, elementTimings, elementTypes, elementSimultaneousStates, elementPermanence)
                deckArray.push(cardID)
                deckCount.textContent = "Deck Count: " + deckArray.length + "/20"
                if (deckArray.length === 20) {
                    saveButton.hidden = false
                    deckName.hidden = false
                } else {
                    saveButton.hidden = true
                    deckName.hidden = true
                }
            }
        } else if (inDeckArrayCard >= 0) {
            setSelect(selectButton, elementCosts, elementTiers, elementEffects, elementTimings, elementTypes, elementSimultaneousStates, elementPermanence)
            deckArray.splice(inDeckArrayCard, 1)
            deckCount.textContent = "Deck Count: " + deckArray.length + "/20"
            saveButton.hidden = true
            deckName.hidden = true
        }
    }

    selectButton.addEventListener('click', selectCard)

    deckBuilder.append(elementNames)
    deckBuilder.append(elementCosts)
    deckBuilder.append(elementTiers)
    deckBuilder.append(elementEffects)
    deckBuilder.append(elementTimings)
    deckBuilder.append(elementTypes)
    deckBuilder.append(elementSimultaneousStates)
    deckBuilder.append(elementPermanence)
    deckBuilder.append(selectButton)
}

deckBuilder.hidden = true

deckCount.hidden = true

cardElement.append(createButton)
cardElement.append(editButton)
cardElement.append(deleteButton)
cardElement.append(deckBuilder)
cardElement.append(savedDeckElement)

let editDeckId = null
let deckToEdit = null

function createDeck() {
    savedDeckElement.hidden = true
    deckBuilder.hidden = false
    deckCount.hidden = false
}

function editDeck() {
    editDeleteInterface.showModal()
    editButton2.hidden = false
    confirmButton.hidden = true
}

function deleteDeck() {
    editDeleteInterface.showModal()
    confirmButton.hidden = false
    editButton2.hidden = true
}

function saveDeck() {
    if (editDeckId === null) {
        if (deckArray.length === 20 && deckName.value.trim() !== "") {
            let text = deckName.value
            let savedDeckID = crypto.randomUUID()

            let deck = {
                id: savedDeckID,
                name: text,
                cards: deckArray.slice()
            }

            savedDeckArray.push(deck)
            let saveFile = JSON.stringify(savedDeckArray)
            localStorage.setItem("savedDecks", saveFile)

            deckArray.length = 0
            deckName.value = ""
            saveButton.hidden = true
            deckBuilder.hidden = true
            deckName.hidden = true
            deckCount.hidden = true
            deckCount.textContent = "Deck Count: " + 0 + "/20"
            for (let f = 0; f < cardLibrary.length; f++) {
                setSelect(savedElements[f].button, savedElements[f].cost, savedElements[f].tiers, savedElements[f].effects, savedElements[f].timings, savedElements[f].type, savedElements[f].simulstate, savedElements[f].permanent)
            }
            savedDeckElement.hidden = false
            resetSavedDecks()
        }
    } else {
        let text = deckName.value
        let savedDeckID = editDeckId

        deckToEdit.id = savedDeckID
        deckToEdit.name = text
        deckToEdit.cards = deckArray.slice()

        let saveFile = JSON.stringify(savedDeckArray)
        localStorage.setItem("savedDecks", saveFile)

        deckArray.length = 0
        deckName.value = ""
        saveButton.hidden = true
        deckBuilder.hidden = true
        deckName.hidden = true
        deckCount.hidden = true
        deckCount.textContent = "Deck Count: " + 0 + "/20"
        for (let f = 0; f < cardLibrary.length; f++) {
            setSelect(savedElements[f].button, savedElements[f].cost, savedElements[f].tiers, savedElements[f].effects, savedElements[f].timings, savedElements[f].type, savedElements[f].simulstate, savedElements[f].permanent)
        }
        savedDeckElement.hidden = false
        resetSavedDecks()
        deckToEdit = null
        editDeckId = null
    }
}

function confirmDelete() {
    const selectedRadio = document.querySelector('input[name="selectedDeck"]:checked')
    if (selectedRadio !== null) {
        let arrayPositionDelete = savedDeckArray.findIndex(deck => deck.id === selectedRadio.value)
        if (arrayPositionDelete >= 0) {
            savedDeckArray.splice(arrayPositionDelete, 1)
            let saveFile = JSON.stringify(savedDeckArray)
            localStorage.setItem("savedDecks", saveFile)
            resetSavedDecks()
            editDeleteInterface.close()
        }
    }
    confirmButton.hidden = true
}

function cancelDelete() {
    editDeleteInterface.close()
    confirmButton.hidden = true
    editButton2.hidden = true
}

function editTime() {
    const selectedRadio = document.querySelector('input[name="selectedDeck"]:checked')
    if (selectedRadio !== null) {
        let arrayPositionEdit = savedDeckArray.findIndex(deck => deck.id === selectedRadio.value)
        if (arrayPositionEdit >= 0) {
            editDeckId = selectedRadio.value
            deckToEdit = savedDeckArray[arrayPositionEdit]
            deckName.value = deckToEdit.name
            deckArray.push(...deckToEdit.cards)
            deckCount.textContent = "Deck Count: " + deckArray.length + "/20"
            savedDeckElement.hidden = true
            deckBuilder.hidden = false
            deckCount.hidden = false
            deckName.hidden = false
            saveButton.hidden = false
            for (let f = 0; f < cardLibrary.length; f++) {
                if (deckArray.includes(cardLibrary[f].id)) {
                    setDeselect(savedElements[f].button, savedElements[f].cost, savedElements[f].tiers, savedElements[f].effects, savedElements[f].timings, savedElements[f].type, savedElements[f].simulstate, savedElements[f].permanent)
                } else {
                    setSelect(savedElements[f].button, savedElements[f].cost, savedElements[f].tiers, savedElements[f].effects, savedElements[f].timings, savedElements[f].type, savedElements[f].simulstate, savedElements[f].permanent)
                }
            }
        }
    }
    editDeleteInterface.close()
    confirmButton.hidden = true
    editButton2.hidden = true
}

createButton.addEventListener('click', createDeck)
editButton.addEventListener('click', editDeck)
deleteButton.addEventListener('click', deleteDeck)
saveButton.addEventListener('click', saveDeck)
confirmButton.addEventListener('click', confirmDelete)
cancelButton.addEventListener('click', cancelDelete)
editButton2.addEventListener('click', editTime)