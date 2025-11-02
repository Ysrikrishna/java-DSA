// // an asynchronous function 
// let name
// function sayHi(){
//     console.log('hello')

//     setTimeout(() => {
//         name = 'sina'
//         console.log(`hi i am ${name}`)
//     }, 2000)
//     console.log(' i am')
// }
// sayHi()
// console.log(name) 

// //asynchronous function with callback   

function orderpizza(callback){

    setTimeout(() => {
      const   pizza = 'sina'
        callback(pizza)
    }, 2000)
}
function pizzaReady(pizza){
    console.log(`pizza is ready ${pizza}`)
}
orderpizza(pizzaReady) // pizza is ready sina
console.log('order pizza') // order pizza

// asynchronous function with promise
// function getweather() {
//     return new Promise((resolve, reject) => {
//         resolve('reaa')
//         // reject('rainy')
//     })
// }


// function getweatherIcon(weather) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             switch(weather){
//                 case 'sunny':
//                     resolve('sunny')
//                     break
//                 case 'cloudy':
//                     resolve('cloudy')
//                     break
//                 case 'rainy':
//                     resolve('rainy')
//                     break
//                 default:
//                     reject('unknown weather')
//             }
//         },100)
//     })
// }


// function onSuccess(data) {
//     console.log(`Success ${data}`)
// }

// function onError(error) {
//     console.log(`Error  ${error}`)
// }

// console.log(getweather().then(getweatherIcon).then(onSuccess,onError))// Promise { <pending> }