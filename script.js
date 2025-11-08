const friends = ["Mango", "Poly", "Kiwi", "Ajax"];
let string = ""

for (let i = 0; i < friends.length; i++) {
    string += friends[i] + " "
    
}

console.log(string);

const friends2 = ["Mango", "Poly", "Kiwi", "Ajax"];
let string2 = friends.join(" ")
console.log(string2);

//

const cards = [
    "card1",
    "card2",
    "card3",
    "card4",
    "card5",
]

cards.splice(cards.indexOf("card3"), 1)

cards.splice(4, 0, "card6")
cards.splice(3, 1, "cardUpdate")

console.log(cards);

