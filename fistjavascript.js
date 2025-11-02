// class person {
//     talk(){
//         return "Talking";
//     }
// }

// const me= new person();
// const you = new person();
// console.log(me.talk());
// console.log(you.talk());



// // using the object to inherit the properties of anther object 
// function person(){}

// person.prototype.talk = function(){
//     return "Talking";
// }
// // consloe.log(me)
// const me= new person();

// console.log(me.talk())

// function person(){
//     this.age =12;

// }
// const me= new person();

// factory function
// const me={
//     name:'sina',
//     Talk(){
//         return `hello i am  ${this.name}`
//     }
// }

// const ben={
//     name:'ben',
//     Talk(){
//         return 'hello i am '+ this.name
//     }
// }
// console.log(me.Talk())
// console.log(ben.Talk())
function personFactory(name){
    return {
        name,
        talk(){
            return `hello i am ${name}`
        }
    }

}
const me = personFactory('sina')
console.log(me.talk())    


function SuperElement(type ,content){
    this.el =document.createElement(type)
    this.el.innerHTML = content
    document.body.appendChild(this.el)
    this.el.addEventlistener('click',() =>{
        console.log(this.el)
    })
}