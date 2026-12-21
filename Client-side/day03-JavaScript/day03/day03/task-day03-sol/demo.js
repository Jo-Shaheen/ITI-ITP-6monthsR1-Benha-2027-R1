var a = 2;

function foo() {
    console.log(a);
}

function bar() {
    var a = 3;
    b = 10;
    foo();
}

bar();
console.log(b);