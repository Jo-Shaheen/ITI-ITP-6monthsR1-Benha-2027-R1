// DOM   // document object model 

// var paragraph = document.getElementById("paragraph")

// console.log(paragraph) // element or null

// var divs = document.getElementsByClassName("div")

// console.log(divs[0]) // collection

// var sapns = document.getElementsByTagName("span")

// console.log(sapns) // collection 

// var input = document.getElementsByName("username")

// console.log(input) // node list

// var firstDiv = document.querySelector(".div")

// console.log(firstDiv)


// var allDivs = document.querySelectorAll(".div")

// console.log(allDivs) // node list 


// console.log(document.body)
// console.log(document.images)
// console.log(document.links)

// var paragraph = document.getElementById("result")

// console.log(paragraph.innerText)

// paragraph.innerText = "hello"
// paragraph.innerText = "hello <h1> welcome </h1>"
// paragraph.innerHTML = "hello <h1> welcome </h1>"
// paragraph.textContent =  "hello <h1> welcome </h1>"

// var divv = document.getElementById("divv")

// console.log(divv.textContent)

// var div = document.getElementById("parent")

// console.log(div.firstChild)
// console.log(div.firstElementChild)

// console.log(div.lastChild)
// console.log(div.lastElementChild)


// ----------------------------------------
// var paragraph = document.getElementById("result")
// var username = document.getElementById("username")
// console.log(username.value)

// function display(){
//     paragraph.innerHTML = username.value
// }


// var choose = document.getElementsByName("choose")

// console.log(choose)
// // [input1.male , input, female]

// function showResult(){
//     for(var i=0; i<choose.length;i++){
//         if(choose[i].checked){
//             console.log(choose[i].value)
//         }
//     }
// }



// setTimeout(function (){
//     console.log("hello")
// },1000)

// var interval = setInterval(function () {
//     console.log("welcome")
// }, 2000);

// clearInterval(interval)

// var counter = document.getElementById("counter")
// var interval
// function start(){
//    interval = setInterval(function(){
//         counter.innerHTML++
//     },1000)
// }


// function stop(){
//     clearInterval(interval)
// }


// ----------------------------------------------------------

// var img = document.getElementById("img")

// console.log(img.hasAttribute("src"))
// console.log(img.getAttribute("src"))
// img.setAttribute("src","./assets/2.jpg")

// if(img.hasAttribute("src")){
//     console.log(img.getAttribute("src"))
// }else{
//     img.setAttribute("src","./assets/2.jpg")
// }

// img.toggleAttribute()


// function toggle(){
//     img.toggleAttribute("hidden")
// }



// -----------------------------------------------
// how to change style 


var p = document.getElementById("pargraph")


// p.style.color= "red"

// p.style.cssText = "background-color:green;padding:20px"


function changeStyle(){
    // console.log(p.className)

    // p.className += " jsClass"

    // console.log(p.classList)

    // p.classList.add("jsClass")
    // p.classList.remove("jsClass")
    p.classList.toggle("jsClass")
}



// var ul = document.getElementById("ul")

// var li = document.getElementById("li")

// var li3 = document.createElement("li")

// console.log(li)


// li3.innerHTML = "link 3"
// console.log(li)


// ul.append("ahmed")
// ul.appendChild(li3)

// ul.removeChild(li)

// li.remove()

