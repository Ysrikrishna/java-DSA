// // this is a normal function 
// const sayHello =function(){
//     return 'hello'
// }
// // this is a arrow function
// const sayHelloArrow = () => {
//     return 'hello'
// }
// console.log(sayHelloArrow()) // hello

// // the arrow with a parameter
// const sayHelloWithName = (name) => {
//     return `hello ${name}`
// }

// console.log(sayHelloWithName('John')) // hello John

// //the name less function will create a array of arguments
// const sayhello1 = function() {
//     console.log(arguments)
// }


// // so the arrow function is a shorter way to write a function
// const sayhello = ()=> {
//     console.log(arguments)
// }
// console.log(sayhello1(1,2,3)) // [1,2,3]

// // call back function
// setTimeout(() => {
//     console.log('hello')
// }, 1000);

// // the named functoin
// function  sayHello() {
//     console.log('hello')
// }
// // we can not  use the arrow function to create a named function

// const say = (n) => {
//    this.name = n
// }
// const me=new say('hello')

// console.log(me) // hello


// for objects
// const me1={
//     talk : function(){
//         return this.name
//     }
// }
// me1.name='sina'
// console.log(me1.talk()) // sina

// const you ={
//     talk: () => {
//         return this.name
//     }
// } 

// you.name='sina'
// console.log(you.talk()) // undefined

// this keyword in arrow function
// const me ={
//     name:'sina',
//     talk: function(){
//         return this
//     },
//     arrowTalk: () => {
//         return this
//     }
// }

// console.log(me.talk()) // {name: 'sina', talk: ƒ, arrowTalk: ƒ}
// console.log(me.arrowTalk()) // window object in browser or global object in nodejs

// same usecase in the function in this is different from the arrow function
const me1 = {
    name: 'sina',
    talk() {
        return this
    }
}

console.log(me1.talk())

// useinf await and async
function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(46)
        }, 1000)
    })
}

async function start() {
    const result = await getData()
    console.log(result) // Promise { <pending> }
}
start()

// can use the try and catch
async function start1() {
    try {
        const result = await getData()
        console.log(result) // 46
    } catch (error) {
        console.log(error)
    }
}
start1()