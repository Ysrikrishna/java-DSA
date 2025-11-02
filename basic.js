
// // // // var name ="sina"
// // // // console.log(name)
// // // // name=21
// // // // console.log(name)

// // // // const name1='ben'
// // // // console.log(name1)
// // // // name1=22
// // // // console.log(name1)

// // // // let name2='john'
// // // // console.log(name2)
// // // // name2=23
// // // // console.log(name2)


// // // const name = 'logo'
// // // var name2 = 'input'
// // // function sayHello() {
// // //     let name = 0


// // //     console.log(name2)
// // //     name++
// // //     console.log(name)
// // // }
// // // function sayHello2() {
// // //     console.log(name)
// // //     console.log(name2)
// // // }

// // // console.log(sayHello())
// // // console.log(sayHello2())

// // //use object to inherit the properties of anther object
// // let me ={
// //     name: 'sina',
// //     age: 12,
// //     talk (){
// //         console.log(`hello i am ${this.name}`)  
// //     }
   
// // }
// // console.log(me.talk())

// // me.Prototype.talk1=function(){
// //     console.log('hello')
// // }

// // // anonymous function and named function
// // const sayHello = function() {
// //     console.log('hello')
// // }
// // // callback function
// // function sayhi(call){
// //     console.log('hi')
// //     call(){
// //         console.log('hello')
// //     }
// // }


// function orderpizza(callback){

//     setTimeout(() => {
//       const   pizza = 'sina'
//         callback(pizza)
//     }, 2000)
// }
// function pizzaReady(pizza){
//     console.log(`pizza is ready ${pizza}`)
// }
// function pizzanotReady(pizza){
//     console.log(`pizza is not ready ${pizza}`)
// }
// orderpizza(pizzanotReady) // pizza is ready sina

// // object function 
// const me={
//     name:'sina',
//     age: 12,
//     talk (){
//         console.log(`hello i am ${this.name}`)  
//     }
// }

// arrow function

const me1 = (name)=>console.log(`hello i am ${name}`)

console.log(me1('sina'))

console.log(function(){

    console.log('hello')
})