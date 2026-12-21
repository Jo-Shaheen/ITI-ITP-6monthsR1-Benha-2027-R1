var studentName = document.getElementById('studentName');
var studentAge = document.getElementById('studentAge');
var studentDataTable = document.getElementById('studentTableBody');
var nameError = document.getElementById('nameError');
var ageError = document.getElementById('ageError');
var studentID = 1;

function deletionAction(btn) {
    var row = btn.parentNode.parentNode;
    row.parentNode.removeChild(row);
}

function addStudent() {
    var nameValue = studentName.value.trim();
    var age = studentAge.value.trim();
    var ageValue = Number(age);

    var isValid = true;

    if (nameValue.length < 3) {
        nameError.style.display = 'block';
        isValid = false;
    }

    if (!age || ageValue < 18) {
        ageError.style.display = 'block';
        isValid = false;
    }

    if (isValid) {
        var newRow = studentDataTable.insertRow(-1);
        newRow.insertCell(0).textContent = studentID;
        newRow.insertCell(1).textContent = nameValue;
        newRow.insertCell(2).textContent = ageValue;
        newRow.insertCell(3).innerHTML = '<button onclick="deletionAction(this)">Delete</button>';

        studentID++;
        studentName.value = '';
        studentAge.value = '';
    }
     
}

var output = document.getElementById('output');
var tagNameInput = document.getElementById('tagName');
var classNameInput = document.getElementById('countClassName');
var idInput = document.getElementById('countId');
var nameInput = document.getElementById('countName');

function countElement() {
    var tagValue = tagNameInput.value.trim();
    var classValue = classNameInput.value.trim();
    var idValue = idInput.value.trim();
    var nameValue = nameInput.value.trim();

    var countTags = tagValue ? document.querySelectorAll(tagValue).length : 0;
    var countClasses = classValue ? document.querySelectorAll('.' + classValue).length : 0;
    var countIds = idValue ? (document.getElementById(idValue) !== null) : false;
    var countNames = nameValue ? document.querySelectorAll('[name="' + nameValue + '"]').length : 0;

    output.value = 'Count: ' +
        countTags + ' tags, ' +
        countClasses + ' classes, ' +
        countIds + ' id, ' +
        countNames + ' names';
}




var themeToggleButton = document.querySelector('#themeToggleBtn');

function toggleMode() {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeToggleButton.textContent = 'Light Mode';
    } else {
        themeToggleButton.textContent = 'Dark Mode';
    }
}
themeToggleButton.onclick = toggleMode;

var timer = null;

function nextSlide() {
    var currentSlide = document.querySelector('.slides img.active');
    if (currentSlide) {
        currentSlide.classList.remove('active');
        var next = currentSlide.nextElementSibling;
        if (!next) {
            next = document.querySelector('.slides img'); 
        }
        next.classList.add('active');
    }
}

function prevSlide() {
    var currentSlide = document.querySelector('.slides img.active');
    if (currentSlide) {
        currentSlide.classList.remove('active');
        var prev = currentSlide.previousElementSibling;
        if (!prev) {
            var allSlides = document.querySelectorAll('.slides img');
            prev = allSlides[allSlides.length - 1]; 
        }
        prev.classList.add('active');
    }
}

function playSlider() {
    if (timer !== null) {
        return; 
    }
    timer = setInterval(nextSlide, 3000);
}

function stopSlider() {
    clearInterval(timer);
    timer = null;
}

document.getElementById('next').onclick = nextSlide;
document.getElementById('prev').onclick = prevSlide;

function toggleSwitch(){
    var switchImg = document.querySelector('#switchImg');
    if (switchImg) {
        if (switchImg.src.includes('on.png')) {
            switchImg.src = './off.png';
        } else {
            switchImg.src = './on.png';
        }
    }
}