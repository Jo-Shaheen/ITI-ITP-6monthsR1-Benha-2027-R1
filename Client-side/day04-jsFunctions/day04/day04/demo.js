// 1 functions ( function declration ( statement function ))

// function greet(){
//     console.log("hello")
// }

// greet()


// sum(2,3)

// function sum(x , y ){
//     console.log("x " , x)
//     console.log("y " , y)
//     console.log( x + y)
//     // return 
// }

// sum(2,3)

// sum(2,4,3,4)
// sum()  // -> 
// x -> undefined 
// y -> undefined
// undefined + undefined = NaN

// console.log(sum)  //-> 
// console.log(sum())  //-> 



// function sum(x,y){
//     var result = x + y 
//     console.log("test")
//     // return result
// }

// function sum(x,y,z){
//     var result = x+y+z
//     console.log("2")
// }

// sum(2,3)

// // var result = sum(2,3)  ( test , undefined)

// // console.log(result)

// // console.log(sum(2,4))
// // console.log(sum("ali" ,"ahmed"))
// console.log(sum(true , true))

// ------------------------------------------------------------
// function expression 

// var greet = function (){
//     console.log("hello")
// }

// greet()


// // var sum = function (x,y){
// //     console.log(x+y)
// // }

// // sum(2,4)


// sum(1,2)-- error typeeror

// var sum = function (x,y){
//     // return x + y
//     console.log("test")
// }

// var result = sum(2,4)

// console.log(result)  
// console.log(sum(2,4))  


// var sum = function add (x,y){
//     // return x + y
//     console.log("test")
// }


// sum(1,2)
// add(1,2)  - refreance error

// ------------------------------------------------------------

// callback -> arguament function 

// function operatorHandling(callback){
//     callback() 
// }


// function test(){
//     console.log("inside test")
// }

// operatorHandling(test)
// operatorHandling(function(){
//     console.log("inside test")
// })

// function dotnet(superName){
//     console.log(superName)
// }

// function greet(myFunc, name){
//     myFunc(name)
// }


// greet(dotnet , "mohamed")

// greet( function (superName){
//     console.log(superName)
// },"ahmed" )


// function greet(myFunc , secondCallback){
//     myFunc(secondCallback)
// }


// greet( function (data){
//     data() // second call back 
//     console.log("hello") // 2
// }, function(){
//     console.log("second call back")
// })




// greet(function (){
//     data()
//     console.log("hello") // 2
// },
//  )

// data = function ( )=======


// -----------------------------------------


// var test = function(){
//     console.log("test")
// }
// console.log(typeof test)
// function handle(x){
//     console.log(x) // fun body 

//     if (typeof x === "function")
//         {
//     x() // call function 
//   }
// }



// handle("ali")

// ---------------------------------------------------------

// immediatly invoke function  iife

// (function (params) {
//     console.log("test")
// })();

// (function (fname) {
//     console.log("hello " , fname)
// })("ali")

// Promise(resolve , reject )

// -----------------------------------------------------------------------

// String 

var str = "hello at iti"

// str[0] = "a"

// console.log(str)

// console.log(str.length)

// console.log(str.charAt(2))

// console.log(str.indexOf("i"))
// console.log(str.lastIndexOf("i"))

// console.log(str.concat(" dotnet"))
// // var str2 = str.concat(" dotnet")
// console.log(str)

// console.log(str.endsWith("hello"))  // true , false  ( startswith)

// console.log(str.includes("ITI"))  
// console.log(str.toUpperCase())
// console.log(str.toLowerCase())

// var username = "         ahmed         "

// console.log(username.trim())
// console.log(username.trimEnd())
// console.log(username.trimStart())

// var str = "hello"
// slice(start , end)

// console.log(str.slice(2))

// console.log(str.slice(2,4))

// console.log(str.slice(-2))

// // minus -> zero 

// console.log(str.substring(-2))


// var str = "hello"

// console.log(str.slice(4,1)) // 

// console.log(str.substring(4,1))


// ------------------------------------------

// array 

var arr = [10 , 3 , 4 , 60 ]

// console.log(arr.length)


// console.log(arr[0])


// arr.push(50)

// console.log(arr)


// arr.unshift(5)

// console.log(arr)


// var lastElement = arr.pop()
// console.log(lastElement)
// console.log(arr)

// var firstElement = arr.shift()
// console.log(firstElement)

// add , delete , replace 

// splice  ( start , deleted count , newelement )

var arr = [10 , 20 , 30 ,40]

// arr.splice(1,2)

// arr.splice(1,0,100,200)

// arr.splice(1,2,100,200)

// console.log(arr)

// var result = arr.slice(1,4)

// console.log(arr)  // [10 , 20 , 30 ,40]
// console.log(result)  // [ 20 , 30 ,40]

// arr.reverse()
// console.log(arr)


// var arr1 = [ "one" , "two"]
// var arr2 = [ "three" , "four"]

// var result = arr1.concat(arr2)
// console.log(arr1.concat(arr2))
// console.log(arr1)


// var arr = ["ahmed" , "ali" , "mona"]

// var result = arr.join(" ")

// console.log(result)


// var str = "ahmed;mohamed;ali"

// var result = str.split("")

// console.log(result)

// var arr = [ 100 , 5 , 20 , 3 ,40 , 1]

// var numbers = arr.sort(
//     function(a,b){
//         return b-a
//     }
// )
// // positive a after b
// // negative a before b
// // zero -- no swap
// console.log(numbers)


// function countVowels( str ){
//     var vowels = "aeiou"
//     var count = 0
//     str = str.toLowerCase();

//     for(var i=0 ; i<str.length;i++){
//         if(vowels.includes(str.charAt(i))){
//             count++;
//         }
//     }
//     return count;
// }

// level


// function isPalindrome(word){
//     word = word.toLowerCase();
//     var reversed = word.split("").reverse().join("");
//     return word == reversed
// }


function checkPassword(pw){
    // @ , # length >= 8 (strong)
    // < 6 weak 
    // meduim

    var isSymbol = pw.includes("@") || pw.includes("#")
    
    if(pw.length < 6){
        return "weak"
    }
    else if(pw.length >=8 && isSymbol){
        return "strong"
    }
    return "meduim"
   
}