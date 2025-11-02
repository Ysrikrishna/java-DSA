function human(n){
    const  name =n
    function sayHi(){
        console.log(`hi i am ${name}`)
    }

    function sayHowYouFell(){
        console.log(` ${name} is feeling good`)
    }
    sayHi()
    sayHowYouFell()
}
console.log(human('sina')) // undefined