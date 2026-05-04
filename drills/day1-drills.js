sayHello();
function sayHello() {
    console.log("Hello! The Function was hoised");
}

console.log(myName);//the result shows undefined because the variable is not yet declared

var myName = "Faza";
console.log(myName);// this one shows faza because i declared beforehand





// this uses var, so its a single shared box so it doesnt renew when theres a new variable
for (var i = 0; i < 3; i++) {
    setTimeout(function () {
      console.log("var loop:", i);
    }, 100);
  }

  // uses let. creates a new variable or box for every iteration
  for (let j = 0; j < 3; j++) {
    setTimeout(function () {
      console.log("let loop:", j);
    }, 100);
  }

  