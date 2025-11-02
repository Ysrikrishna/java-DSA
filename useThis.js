// if(true){
//     console.log('this')
// }

// function talk(){
//    return this
// }

// const me ={
//     name:'sina',
//     talk
// }
// console.log(me.talk()) 

// function talk(){
//     return `I am ${this.name}`
// }

// const me1 = {
//     name:'sina',
//     talk
// }
// console.log(me1.talk())

// function talk1(){
//     return `I am ${this.name}`
// }

// const me2 = {
//     name:'sina'
// }
// talk1.bind(me2) 
// console.log(talk1.bind(me2)())

// function talk(lang){
//     if(lang === 'en'){
//         return `I am ${this.name}`
//     } else if(lang === 'fa'){
//         return `Io sono ${this.name}`
//     }
// }
// const me = {
//     name:'sina',
// }

// console.log(talk.call(me,'en'))

// console.log(talk.call(me,'fa'))


function Person(n){
    this.name=n
    this.talk =function(){
        console.log(this)
    }
}

const me= new Person('sina')

console.log(me.talk())
