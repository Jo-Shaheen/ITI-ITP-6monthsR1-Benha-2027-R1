var text = "lorem ipsum dolor sit amet, consectetur adipiscing elit.";
var button = document.querySelector("#typingWindowButton");

button.addEventListener("click", function () {
  var win = window.open("", "_blank", "width=600,height=400");
  win.document.write("<p id='out'></p>");
  win.focus();

  var out = win.document.getElementById("out");
  var index = 0;

  var timer = setInterval(function () {
    out.textContent += text[index];
    index++;

    if (index === text.length) {
      clearInterval(timer);
      win.close()
    }
  }, 50);
});

var ready = document.querySelector("#Ready");
var start = document.querySelector("#Go");
var stop = document.querySelector("#Stop");
var circle1 = document.querySelector(".circle1");
var circle2 = document.querySelector(".circle2");
var circle3 = document.querySelector(".circle3");
var loopTimer = null;
var isRunning = false;

function setLights(redOpacity, yellowOpacity, greenOpacity) {
  circle1.style.opacity = redOpacity;
  circle2.style.opacity = yellowOpacity;
  circle3.style.opacity = greenOpacity;
}

function showGreen() {
  if (!isRunning) {
    return;
  }
  setLights("0.25", "0.25", "1");
  loopTimer = setTimeout(showYellow, 1000);
}

function showYellow() {
  if (!isRunning) {
    return;
  }
  setLights("0.25", "1", "0.25");
  loopTimer = setTimeout(showRed, 1000);
}

function showRed() {
  if (!isRunning) {
    return;
  }
  setLights("1", "0.25", "0.25");
  loopTimer = setTimeout(showGreen, 1000);
}

setLights("1", "0.25", "0.25");

start.addEventListener("click", function () {
  if (isRunning) {
    return;
  }
  isRunning = true;
  showGreen();
});

ready.addEventListener("click", function () {
  setLights("0.25", "1", "0.25");
});

stop.addEventListener("click", function () {
  isRunning = false;
  clearTimeout(loopTimer);
  loopTimer = null;
});



document.addEventListener("keydown", function (event) {
  if (event.key === "Alt" || event.key === "Control") {
    alert("Pressed: " + event.key);
  }
});
document.addEventListener("contextmenu", (event) => {
  event.preventDefault();
});

var flyingWindowButton = document.querySelector("#flyingWindowButton");

flyingWindowButton.addEventListener("click", function () {
  var winWidth = 400;
  var winHeight = 300;
  var flyingWin = window.open("", "_blank", "width=" + winWidth + ",height=" + winHeight);

  var centerX = (screen.availWidth - winWidth) / 2;
  var centerY = (screen.availHeight - winHeight) / 2;

  var downLeftX = 50;
  var downLeftY = screen.availHeight - winHeight - 50;

  var goingToDownLeft = true;

  flyingWin.focus();
  flyingWin.moveTo(centerX, centerY);

  var timer = setInterval(function () {
    if (flyingWin.closed) {
      clearInterval(timer);
      return;
    }

    if (goingToDownLeft) {
      flyingWin.moveTo(downLeftX, downLeftY);
      goingToDownLeft = false;
    } else {
      flyingWin.moveTo(centerX, centerY);
      goingToDownLeft = true;
    }
    
    
    
  }, 3000);
});



