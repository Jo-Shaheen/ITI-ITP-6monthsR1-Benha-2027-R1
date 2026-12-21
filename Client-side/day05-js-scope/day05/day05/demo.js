
// 'use strict'
// var test = "ali"

// var result = function (){
//     console.log(test)
//     console.log("hello")
//     return true
// }

// result()



// var name = "ahmed"

// var result = function (){
//    name = "mohamed" // shadowing 
//     console.log(name)
// }

// result()
// console.log(name)

// let name = "ali"

// var result = function (){
//     // console.log(name)
//     let name = "mohamed" // shadowing 
//     console.log(name)
// }

// // ali mohamed ali 
// // undefined mohamed ali 

// result()
// console.log(name)


// function  test(){
//     b = 2
// }

// test()
// console.log(b)

// -------------------------------------------

// var fullName = "ali"
// var obj={
//     fullName: "ahmed",
//     age : 20,

//     address:{
//         city:"cairo",
//         street: "main street"
//     },

//     display: function(){
//         console.log(this.fullName)
//     }

// }

// console.log(obj.name)
// console.log(obj['name'])

// obj.skills = "Html"

// console.log(obj)
// obj.display()

// for(key in obj){
//     console.log(key)
//     console.log(obj[key])
// }

// console.log(Math.PI)
// console.log(Math.sqrt(25))

// console.log(Math.sign(20))
// console.log(Math.sign(-20))
// console.log(Math.sign(0))

// console.log(Math.floor((Math.random() * 10)))

// console.log(Math.floor(2.5))
// console.log(Math.ceil(2.5))
// console.log(Math.round(2.5))


// var x = 1
// var x 
// console.log(x)

// function f() {
// return typeof g;

// var g = 1;
// function g() {}
// }
// console.log(f());


var arr = ["x", "y", "z"];
function f(a) {
    a.push("w");
    a = [];
    a.push("q");
return a;
}
console.log(f(arr), arr);