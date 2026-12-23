const resonanceGood = "Harmonic"
const resonanceBad = "Dissonance"
const resonanceMid = "Neutral"
const beforeRoll = "Before a dice roll"
const beforeSkillRoll = "Before a Skill dice roll"
const endTurn = "At the end of any turn in combat"
const startTurn = "At the start of any turn in combat"
const afterOneCard = "After the simultaneous card is played."
const anytime = "At any time."

const cardLibrary = []
function cardCreator(id, cost, name, tier, effect, timing, resonanceType, simultaneous, permanence) {
    const cardObj = {
        id: id,
        name: name,
        cost: cost,
        tier: tier,
        effect: effect,
        timing: timing,
        type: resonanceType,
        simultaneous: simultaneous,
        permanence: permanence
    }

    cardLibrary.push(cardObj)
    return cardObj
}

const cardIdObjMap = new Map()

const objCard1 = cardCreator("tier1Card1", 
    "X", 
    "All-Around Reinforcements", 
    "Tier I", 
    "Spend X Resonance, to increase the amount of a given all-around creature by X multiplied by Rank. This cannot reinforce Boss or Mid-Boss enemies. Minion = 2, Normal = 1, Elite = 0.5",
    endTurn, resonanceBad, [], false)

const objCard2 = cardCreator("tier1Card2",
    1,
    "Faster Reinforcements",
    "Tier I",
    "Spend 1 Resonance to upgrade the reaction by +1 of all the creatures summoned.",
    afterOneCard, resonanceBad, ["tier1Card1"], false)

const objCard3 = cardCreator("tier1Card3",
    1,
    "Health Increase",
    "Tier I",
    "Target gains Xd6 health, where X is the tier of the target. This increases the max health, and the current health of the creature. This improvement only lasts for the current encounter.",
    startTurn, resonanceBad, [], false)

const objCard4 = cardCreator("tier1Card4",
    1,
    "Health Decrease",
    "Tier I",
    "Target health reduces by Xd6, where X is the tier of the target. This decreases the max health, and the current health of the creature. This change only lasts for the current encounter and cannot be decreased below 1.",
    startTurn, resonanceGood, [], false)

const objCard5 = cardCreator("tier1Card5",
    3,
    "Speed up (Enemies)",
    "Tier I",
    "Grant Target an additional turn, specifically done right after this card has been played, regardless of the next creature in initiative order. This does not affect their original order in initiative.",
    startTurn, resonanceBad, [], false)

const objCard6 = cardCreator("tier1Card6",
    3,
    "Speed up (Players)",
    "Tier I",
    "Grant Target an additional turn, specifically done right after this card has been played, regardless of the next creature in initiative order. This does not affect their original order in initiative.",
    startTurn, resonanceGood, [], false)

const objCard7 = cardCreator("tier1Card7",
    2,
    "Lotrah's Temporary Blessing - Ability",
    "Tier I",
    "Player is given an ability of the GM's choice by Lotrah himself. This ability can only be used  within 30 minutes of real life time after the card has been played.",
    anytime, resonanceGood, [], false)

const objCard8 = cardCreator("tier1Card8",
    3,
    "Lotrah's Temporary Blessing - Equipment Improvement",
    "Tier I",
    "Player is given an equipment improvement by Lotrah himself. This improvement can only be used  within 30 minutes of real life time after the card has been played.",
    anytime, resonanceGood, [], false)

const objCard9 = cardCreator("tier1Card9",
    3,
    "Lotrah's Temporary Blessing - Increase Stats",
    "Tier I",
    "Player is given an increase in a stat of the GM's choosing by Lotrah himself. This stat increase is only available for 30 minutes of real life time after the card has been played.",
    anytime, resonanceGood, [], false)

const objCard10 = cardCreator("tier1Card10",
    1,
    "Lotrah's Temporary Blessing - Extra Rerolls",
    "Tier I",
    "Player is given an extra reroll by Lotrah himself. This reroll must be used within 30 minutes of real life time after the card has been played.",
    anytime, resonanceGood, [], false)

const objCard11 = cardCreator("tier1Card11",
    1,
    "Skill Roll Modification - Helpful - Strength",
    "Tier I",
    "Player is given a +1 to one of their dice rolled, picked by the GM. This can be played alongside any other skill roll cards if they are applicable. If an enhanced card is played, increase the dice bonus by the enhancement value.",
    beforeSkillRoll, resonanceGood, [], false)

const objCard12 = cardCreator("tier1Card12",
    1,
    "Skill Roll Modification - Harmful - Strength",
    "Tier I",
    "Player is given a -1 to one of their dice rolled, picked by the GM. This can be played alongside any other skill roll cards if they are applicable. If an enhanced card is played, increase the dice decrease by the enhancement value.",
    beforeSkillRoll, resonanceBad, [], false)

const objCard13 = cardCreator("tier1Card13",
    1,
    "Skill Roll Modification - Helpful - Wisdom",
    "Tier I",
    "Player is given a +1 to one of their dice rolled, picked by the GM. This can be played alongside any other skill roll cards if they are applicable. If an enhanced card is played, increase the dice bonus by the enhancement value.",
    beforeSkillRoll, resonanceGood, [], false)

const objCard14 = cardCreator("tier1Card14",
    1,
    "Skill Roll Modification - Harmful - Wisdom",
    "Tier I",
    "Player is given a -1 to one of their dice rolled, picked by the GM. This can be played alongside any other skill roll cards if they are applicable. If an enhanced card is played, increase the dice decrease by the enhancement value.",
    beforeSkillRoll, resonanceBad, [], false)

const objCard15 = cardCreator("tier1Card15",
    1,
    "Skill Roll Modification - Helpful - Charisma",
    "Tier I",
    "Player is given a +1 to one of their dice rolled, picked by the GM. This can be played alongside any other skill roll cards if they are applicable. If an enhanced card is played, increase the dice bonus by the enhancement value.",
    beforeSkillRoll, resonanceGood, [], false)

const objCard16 = cardCreator("tier1Card16",
    1,
    "Skill Roll Modification - Harmful - Charisma",
    "Tier I",
    "Player is given a -1 to one of their dice rolled, picked by the GM. This can be played alongside any other skill roll cards if they are applicable. If an enhanced card is played, increase the dice decrease by the enhancement value.",
    beforeSkillRoll, resonanceBad, [], false)

const objCard17 = cardCreator("tier1Card17",
    1,
    "Shaking Earthquake",
    "Tier I",
    "In a radius of 3 spaces, any creature inside is shaken violently and must pass a DC2 + player tier/enemy tier or be knocked prone on the ground.",
    anytime, resonanceBad, [], false)

const objCard18 = cardCreator("tier1Card18",
    1,
    "Lightning Strike",
    "Tier I",
    "Lightning strikes a given target, dealing 1d6 damage. If this strikes water, this damage is dealt to any creature touching the water as well.",
    anytime, resonanceBad, [], false)

const objCard19 = cardCreator("tier1Card19",
    1,
    "Sweeping Flood",
    "Tier I",
    "In a radius of 3 spaces, water fills up the entire area. If there is no ground or anything else to contain this water in the area, it held in place magically. This lasts for 6 rounds or 1 minute.",
    anytime, resonanceBad, [], false)

const objCard20 = cardCreator("tier1Card20",
    2,
    "Healing Breeze",
    "Tier I",
    "A 10 space or 100-feet straight line, depending on if you are in combat or not, goes out from a given point. If there are any creatures in that line, they are healed by 1d10.",
    anytime, resonanceGood, [], false)

const objCard21 = cardCreator("tier1Card21",
    2,
    "Influence Infusion",
    "Tier I",
    "Infuse a players Influence reserves and give 4 Influence of any kind. This can be 1 Influence for all 4 types, or 4 Influence to one type. This can exceed their normal Influence maximums, but is removed by the end of the session.",
    anytime, resonanceGood, [], false)

const objCard22 = cardCreator("tier1Card22",
    2,
    "Influence Deflation",
    "Tier I",
    "Deplete a players Influence reserves and remove 4 Influence of any kind. This can be 1 Influence for all 4 types, or 4 Influence to one type.",
    startTurn, resonanceBad, [], false)

const objCard23 = cardCreator("tier1Card23",
    1,
    "Free Movement - Player",
    "Tier I",
    "Target player gets their full movement back to use for a second time.",
    startTurn, resonanceGood, [], false)

const objCard24 = cardCreator("tier1Card24",
    1,
    "Free Movement - Enemies",
    "Tier I",
    "Target creature gets their full movement back to use for a second time.",
    startTurn, resonanceBad, [], false)

const objCard25 = cardCreator("tier1Card25",
    4,
    "Teleportation",
    "Tier I",
    "Move the target to anwhere in the combat map.",
    anytime, resonanceGood, [], false)

const objCard26 = cardCreator("tier1Card26",
    2,
    "Card Holding",
    "Tier I",
    "For Resonance, have a card held for use later on. This card being held does not count toward your total hand and you may draw a card to replace it. You can EMPOWER this card and hold extra cards for an extra resonance per card, with a max card held limit at 3.",
    anytime, resonanceMid, [], false)

const objCard27 = cardCreator("tier1Card27",
    1,
    "Card Swap",
    "Tier I",
    "Discard up to 5 cards and then draw up to a full hand.",
    anytime, resonanceMid, [], false)

const objCard28 = cardCreator("tier1Card28",
    3,
    "Skill Modifier Enhancement",
    "Tier I",
    "GM's Skill Modifier cards have their abilities increased by 1, making a +1 be +2, and -1 be -2. This card is active for the entire session it was used in, and stacks with any other enhancement card.",
    anytime, resonanceMid, [], true)

const objCard29 = cardCreator("tier1Card29",
    3,
    "Reinforcement Enhancement",
    "Tier I",
    "GM's Reinforcement upgrade cards have their effects increased by +1. This card is active for the entire session it was used in, and stacks with any other enhancement card.",
    anytime, resonanceMid, [], true)

const objCard30 = cardCreator("tier1Card30",
    3,
    "Health Modification Enhancement",
    "Tier I",
    "GM's Health Modification cards have their health modification increased by 1d6. This applies to both health increase and decrease. This card is active for the entire session it was used in, and stacks with any other enhancement card.",
    anytime, resonanceMid, [], true)

    for (let l = 0; l < cardLibrary.length; l++) {
    cardIdObjMap.set(cardLibrary[l].id, cardLibrary[l])
} 