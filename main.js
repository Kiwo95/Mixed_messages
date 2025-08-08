function generateRandomNumber(num) {
    // Gets a random number
    return Math.floor(Math.random() * num)
  }

const wisdomSnippit = {
    beginning: ["You", "Soon you", "Your love life", "Your career", "In the near future you", "Imminently you"],
    direction: ["will grow with", "shall encounter", "needs to address", "will spiral with", "will blossom with", "desperately need", "will change with"],
    description: ["unexpected", "rewarding", "shocking", "unusual", "happy", "upsetting", "repeated", "joyous"],
    outlook: ["challenges", "growth", "changes", "benefits", "pitfalls", "truths"]
}

let output = [];

for (let i in wisdomSnippit){
    output.push(wisdomSnippit[i][generateRandomNumber(wisdomSnippit[i].length)])
}

console.log(output.join(" "))