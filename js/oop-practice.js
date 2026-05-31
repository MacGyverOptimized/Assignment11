// STEP 1
// Create two classes: Cat (named declaration) and Dog (anonymous declaration)

class Cat {
    constructor() {}
}

const Dog = class {
    constructor() {}
}

// STEP 2
// Create a new instance of Cat and Dog

// const myCat = new Cat()
// const myDog = new Dog()

// Comment out Step 1 & 2 before moving on


// STEP 3
// Animal class with a method that logs "The Animal has been created"

// class Animal {
//     constructor() {}
//     announce() {
//         console.log("The Animal has been created")
//     }
// }
// const myAnimal = new Animal()
// myAnimal.announce()


// STEP 4
// Animal class where the message is passed in as an argument

// class Animal {
//     constructor(message) {
//         this.message = message
//     }
//     announce() {
//         console.log(this.message)
//     }
// }
// const myAnimal = new Animal("The Animal has been created")
// myAnimal.announce()


// STEP 5
// Animal class with five properties: type, breed, color, height, length

// class Animal {
//     constructor(type, breed, color, height, length) {
//         this.type   = type
//         this.breed  = breed
//         this.color  = color
//         this.height = height
//         this.length = length
//     }
// }
// const myAnimal = new Animal("dog", "Labrador", "black", 24, 40)


// STEP 6
// Loop through and display all properties with a for-in loop

// class Animal {
//     constructor(type, breed, color, height, length) {
//         this.type   = type
//         this.breed  = breed
//         this.color  = color
//         this.height = height
//         this.length = length
//     }
// }
// const myAnimal = new Animal("dog", "Labrador", "black", 24, 40)
// for (let prop in myAnimal) {
//     console.log(`${prop}: ${myAnimal[prop]}`)
// }


// STEP 7
// Add a public speak() method that checks type and returns appropriate sound

// class Animal {
//     constructor(type, breed, color, height, length) {
//         this.type   = type
//         this.breed  = breed
//         this.color  = color
//         this.height = height
//         this.length = length
//     }
//     speak() {
//         if (this.type === "dog") {
//             return `The ${this.color} dog is barking!`
//         } else {
//             return `The ${this.color} cat is meowing!`
//         }
//     }
// }
// const myAnimal = new Animal("dog", "Labrador", "black", 24, 40)
// console.log(myAnimal.speak())


// STEP 8
// Private properties, private checkType() method, and privileged speak() method
// Note: JavaScript uses the # prefix for private class fields

// class Animal {
//     #type
//     #breed
//     #color
//     #height
//     #length
//
//     constructor(type, breed, color, height, length) {
//         this.#type   = type
//         this.#breed  = breed
//         this.#color  = color
//         this.#height = height
//         this.#length = length
//     }
//
//     #checkType() {
//         if (this.#type === "dog") {
//             return "dog"
//         } else {
//             return "cat"
//         }
//     }
//
//     // speak() is the privileged method — public, but accesses private members
//     speak() {
//         return `The ${this.#checkType()} has made a noise!`
//     }
// }
// const myAnimal = new Animal("dog", "Labrador", "black", 24, 40)
// console.log(myAnimal.speak())


// STEP 9
// Custom String prototype method: findWords
// Finds all instances of a specific word in a paragraph and alerts the count

// String.prototype.findWords = function(word) {
//     // Use a case-insensitive global regex to find all matches
//     const regex = new RegExp(`\\b${word}\\b`, 'gi')
//     const matches = this.match(regex)
//     const count = matches ? matches.length : 0
//     alert(`The word "${word}" was found ${count} time(s) in the text.`)
// }

// Example usage:
// const paragraph = "The quick brown fox jumps over the lazy dog. The dog barked at the fox."
// paragraph.findWords("the")
