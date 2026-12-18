import React from 'react'

function Variables() {
    // A variable is a container used to store data.
    let name = "Abhishek";
    let age = 25;
    age = 26; // Reassigning the value of age variable

    // Here:
    // - let declares a variable.
    // - name and age are variable names.
    // - "Abhishek" and 25 are their values.

    console.log(name);
    console.log(age);

    // Understanding var
    // var is the older way of declaring variables in JavaScript.
    var name2 = "Rohit";

    console.log(name2);

    // You can reassign and redeclare a var variable.
    var name2 = "Rohit Sharma"; // Redeclaring the variable
    name2 = "Rohit Sharma"; // Reassigning the variable

    console.log(name2);

    // Because var is function-scoped, not block-scoped.
    // That means declaring var inside an if block does not create a separate variable limited to that block.
    // This can cause unexpected bugs.

    // Understanding let
    // let was introduced in ES6 (2015).
    // It solves some of the problems associated with var.
    let myAge = 25;

    myAge = 30;

    console.log(myAge);

    // You can change the value of a let variable.
    // However, you cannot declare the same variable again in the same scope.

    // let myAge = 25;

    // let myAge = 30; // Error

    // Important: let is block-scoped

    // let age = 25;

    // if (true) {
    //     let age = 30;
    //     console.log(age);
    // }

    // console.log(age);
    // Why?
    // Because the let inside the if block creates a separate variable.
    // The outer age remains unchanged.


    // Understanding const
    // const is also introduced in ES6.

    // It is used when you don't want to reassign a variable.
    // const name = "Abhishek";

    // console.log(name);
    // You cannot reassign its value:
    // const name = "Abhishek";

    // name = "Rahul"; // Error
    // You also cannot redeclare it in the same scope.
    // const age = 25;

    // const age = 30; // Error
    // Important: const is block-scoped
    // Just like let:
    // const age = 25;

    // if (true) {
    //     const age = 30;
    //     console.log(age);
    // }

    // console.log(age);

    // Difference between var, let and const
    // This is the most important comparison.
    // Feature	        var	     let	const
    // Reassignment	    Yes	     Yes	No
    // Redeclaration 
    // in same  scope	Yes	      No	No
    // Block-scoped	     No	      Yes	Yes
    // Function-scoped	 Yes	  No	No
    // Must initialize 
    // when declaring	 No	      No	Yes


    // One important concept: const with objects
    // This is something you will frequently use in React.
    // const user = {
    //     name: "Abhishek",
    //     age: 25
    // };
    // Can you change the object's properties?

    // Yes!
    // const user = {
    //     name: "Abhishek",
    //     age: 25
    // };

    // user.age = 26;

    // console.log(user.age);
    // But can you assign a completely new object?
    // No. This will throw an error.

    // Why?

    // Because const prevents reassignment of the variable, but it does not make the object itself immutable.

    // The same concept applies to arrays:
    // const fruits = ["Apple", "Banana"];

    // fruits.push("Mango");

    // console.log(fruits);
    // Which one should you use?
    // My recommendation:
    // - const: Use by default when you don't need to reassign a variable.
    // - let: Use when you know the variable's value will change.
    // - var: Avoid using it in modern JavaScript.
    // In React, you will mostly work with const and let.

    return (
        <div>
            <h1>Variables var, let and const in JavaScript</h1>
        </div>
    )
}

export default Variables
