
// window
// screen 
// location 
// history
// navigator


// var myWindow;

// function openPage(){
//     myWindow =window.open("/about.html","_blank","width=200,height=300")
//     myWindow.focus()
// }


// function closePage(){
//     myWindow.close()
// }


// function moveBy(){
//     myWindow.moveBy(200,300)
// }
// function moveTo(){
//     myWindow.moveTo(200,300)
// }

// function resizeBy(){
//     myWindow.resizeBy(200,300)
// }

// function resizeTo(){
//     myWindow.resizeTo(200,300)
// }


// window.alert


// ---------------------------------------------------------

// document.writeln(`${screen.width}`)
// document.writeln(`${screen.availWidth}`)
// document.writeln(`${screen.height}`)
// document.writeln(`${screen.availHeight}`)


// -------------------------------------------------

// document.writeln(`${location.href}`)

// console.log(location)
// document.writeln(` port = ${location.port}`)
// document.writeln(`${location.protocol}`)

// location.href = 


// function assign(){
//     location.assign("/about.html")
// }


// function replace(){
//     location.replace("/about.html")
// }

// -----------------------------------------

// history.back()
// history.forward()
// history.go(-2)

// ------------------------

// navigator.userAgent
// navigator.appName
// navigator.cookieEnabled
// navigator.onLine

// ----------------------------------------------

// var btn =  document.getElementById("btn")


// btn.addEventListener("click", function(){
// console.log("one")
// })


// btn.addEventListener("click", function(){
//     console.log("test")
// })


// btn.onclick = function (){
//     console.log("one")
// }

// btn.onclick = function (){
//     console.log("two")
// }

var input = document.getElementById("username")
var p = document.getElementById("result")

// input.addEventListener("input",function(){
//     p.innerHTML = input.value
// })


// var form = document.getElementById("form")

// form.addEventListener("submit",function(e){
//     console.log(e)
//     e.preventDefault()
//     p.innerHTML = input.value
// })


// var btn =  document.getElementById("btn")
// var parent = document.getElementById("parent")


// parent.addEventListener("click",function(){
//     console.log("parent")
// })

// var show = function(e){
//     e.stopPropagation()
//     console.log("child")
// }

// btn.addEventListener("click",function(e){
//     e.stopPropagation()
//     console.log("child")
// })


// removeEventListener("click",function(e){
//     e.stopPropagation()
//     console.log("child")
// })

// btn.onClick = null


// --------------------------------------------------------------------


// localStorage.setItem("username" , "ali")

// console.log(localStorage.getItem("username"))

// localStorage.removeItem("username")

// localStorage.clear()


// sessionStorage.setItem("username" , "ahmed")


// ------------------------------------

// cookies



// document.cookie = "username=ali;max-age=3600;expires =" 
// // document.cookie = "age=22"


// // console.log(document.cookie)


// function getCookie(name){
//     var cookies = document.cookie.split(";")
//     console.log(cookies)

//     for(var i=0;i<cookies.length;i++){
//         var cookie = cookies[i].trim().split("=")

//         var key = cookie[0]
//         var value = cookie[1]
        
//         if(key == name){
//             return value
//         }

//     }

//     return null



// }


// console.log(getCookie("username"))


// var obj = {
//     name: "ali",
//     age: 22
// }

// localStorage.setItem("obj",JSON.stringify(obj))

// console.log(JSON.parse(localStorage.getItem("obj")))



// var xhr = new XMLHttpRequest()

// xhr.open("get" , "https://jsonplaceholder.typicode.com/users")
// // xhr.setRequestHeader("content-type" ,'application/jon')
// xhr.send()

// xhr.onreadystatechange = function (){
//     if(xhr.readyState == 4 && xhr.status == 200){
//         // console.log(xhr.responseText)
//         var users = JSON.parse(xhr.responseText)
//         console.log(users)
//     }
// }


// var tbody = document.getElementById("tbody")

// function getData(){
//     xhr.open("get" , "https://jsonplaceholder.typicode.com/users")

//     // xhr.setRequestHeader("content-type" ,'application/jon')
// //   var user ={
// //             id:20,
// //             name:"ali"
// //         }
// //         user = JSON.stringify(user)
//     xhr.send(user)

// xhr.onreadystatechange = function (){
//     if(xhr.readyState == 4 && xhr.status == 200){
//         // console.log(xhr.responseText)
      
//         var users = JSON.parse(xhr.responseText)
//         console.log(users)

        
//         for(var i=0;i<users.length;i++){
//             // tbody.children.length

//             tbody.innerHTML += `
//                 <tr> <td> ${users[i].id}</td>
//                 <td> ${users[i].name}</td>
//                 <td> ${users[i].email}</td>
//                 <td><button onclick="deleteRow(this)">delete</button></td>
//                 </tr>
                
//             `
//         }
//     }
// }

// }
// // getData()



// function deleteRow(btn){
//     btn.parentElement.parentElement.remove()
// }

// try {
//         throw new Error("error")
// } catch (error) {
//     console.log(error)
// }finally{
//     console.log("finally")
// }


// function sum(a,b){
//     if(arguments.length<2){
//         throw new Error("error")
//     }

// }


// sum(1,2)